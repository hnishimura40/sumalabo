import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import {
  analyzeResponse,
  buildStructuredRetryPrompt,
  extractCodexTurn,
  extractLatestAssistant,
  runHealthCheck,
} from "../../scripts/automation/chatgpt-response-health.mjs";

const execFileAsync = promisify(execFile);
const SCRIPT = join(process.cwd(), "scripts", "automation", "chatgpt-response-health.mjs");

test("Codex output must come from the completed turn and preserve its provenance", () => {
  const events = [
    { type: "thread.started", thread_id: "thread-fixture" },
    { type: "turn.started" },
    { type: "item.completed", item: { id: "progress", type: "agent_message", text: "作業を開始します。" } },
    { type: "item.completed", item: { id: "final", type: "agent_message", text: `${completeReport}\n${completeReport}\n${completeReport}` } },
    { type: "turn.completed", usage: { output_tokens: 450 } },
  ];
  const encode = (list) => list.map((event) => JSON.stringify(event)).join("\n");
  const turn = extractCodexTurn(encode(events));
  assert.equal(turn.source, "codex_exec_jsonl");
  assert.equal(turn.threadId, "thread-fixture");
  assert.equal(turn.messageId, "final");
  const { metrics } = runHealthCheck({ raw: turn.usage, step: "chatgpt_turn1_research", codexTurn: turn });
  assert.equal(metrics.healthy, true, metrics.reasons.join(","));
  assert.equal(metrics.outputTokensActual, 450);
  assert.throws(() => extractCodexTurn(encode(events.slice(0, -1))), /codex_completed_response_missing/);
  assert.throws(() => extractCodexTurn(encode([...events.slice(0, -1), { type: "turn.failed" }])), /codex_completed_response_missing/);
});

test("night final copy with missing reader guidance is returned for a targeted retry", () => {
  const codexTurn = { text: completeReport.repeat(5), source: "codex_exec_jsonl" };
  const readerPlan = "## 読者翻訳設計\n\n- 本登録 → 本人確認を済ませた登録";
  const { metrics, retryPrompt } = runHealthCheck({
    step: "chatgpt_turn5_final", codexTurn, readerPlan, originalPrompt: "調査の根拠を保持する",
  });
  assert.equal(metrics.healthy, false);
  assert.match(retryPrompt, /調査の根拠を保持する/);
  assert.match(retryPrompt, /関係がある人/);
  assert.match(retryPrompt, /専門用語「本登録」/);
});

test("夜間本文の用語修正は対象行だけを置き換え、本文全体を再検査する", () => {
  const terms = "## 読者翻訳設計\n- 限定プレビュー → 正式発表前に選ばれた利用者が試す段階";
  const lead = [
    "# 新サービスの提供条件",
    "資料から文字を読み取るサービス「文書読み取り」が発表されました。",
    "",
    '<p data-reader-scope="relevant">仕事で資料を読む人は利用条件を確認してください。</p>',
    '<p data-reader-scope="unaffected">今の仕事で資料を扱わない人は、対応を急ぐ必要はありません。</p>',
    "",
    "<Summary30>",
    '<li data-summary-point="subject">資料の文字を読み取ります。</li>',
    '<li data-summary-point="context">提供は限定プレビューです。日本から参加できるかは未確認です。</li>',
    '<li data-summary-point="audience">仕事で資料を読む人に関係します。</li>',
    '<li data-summary-point="answer">申込みの条件を確認します。</li>',
    "</Summary30>",
  ].join("\r\n");
  const text = lead + "\r\n\r\n" + completeReport.repeat(5);
  const priorCodexTurn = { text, source: "codex_exec_jsonl" };
  const options = { step: "chatgpt_turn5_final", readerPlan: terms };
  const first = runHealthCheck({ ...options, codexTurn: priorCodexTurn });
  assert.deepEqual(first.failureCodes, ["jargon_first_use_unexplained"]);
  assert.match(first.retryPrompt, /対象行/);
  assert.ok(first.retryPrompt.includes(JSON.stringify(text)));

  const checkRetry = (edits) => runHealthCheck({
    ...options, attempt: 2, priorCodexTurn,
    codexTurn: { text: JSON.stringify({ edits }), source: "codex_exec_jsonl" },
  });
  const original = "提供は限定プレビューです。日本から参加できるかは未確認です。";
  const corrected = "提供は限定プレビュー（正式提供前に審査を通った利用者が試せる段階）です。日本から参加できるかは未確認です。";
  const edit = { line: 9, text: corrected };
  const second = checkRetry([edit]);
  assert.equal(second.metrics.healthy, true, second.metrics.reasons.join(", "));
  assert.equal(second.extracted.text, text.replace(original, corrected));
  assert.ok(checkRetry([{ ...edit, text: original }]).failureCodes.includes("jargon_first_use_unexplained"));
  for (const edits of [
    [edit, { line: 2, text: "別の冒頭にします。" }],
    [{ ...edit, line: 2 }],
    [{ ...edit, text: "提供は<em>限定プレビュー</em>です。" }],
    [{ ...edit, text: "提供は見送られました。" }],
  ]) {
    const rejected = checkRetry(edits);
    assert.equal(rejected.metrics.healthy, false);
    assert.ok(rejected.failureCodes.includes("night_term_repair_invalid"));
    assert.equal(rejected.extracted.text, text);
  }
});

function message(id, role, text, createTime) {
  return {
    id,
    message: {
      id,
      author: { role },
      create_time: createTime,
      content: { parts: [text] },
    },
  };
}

const completeReport = `# 調査報告

## 確定事項

公式発表で確認できた事実を、日付、対象地域、提供条件とともに整理した本文です。読者が誤解しないよう、現在の条件と過去の条件を分けて説明します。

## 主張と根拠

複数の一次情報を突き合わせ、発表主体の主張と第三者が確認した内容を区別します。数字には時点を付け、比較条件も本文中に残します。

## 未確定事項

公式に示されていない将来予定は未確定として扱い、推測で空白を埋めません。追加発表があった場合に更新すべき点も明示します。

## 読者への意味

普通の利用者が今すぐ対応すべきことと、待ってよいことを分けます。判断材料は残しつつ、不安や期待を過度に煽らない結論にします。
`;

test("current_node の正規ブランチを使い、挿入順末尾の引用メタデータを選ばない", () => {
  const junk = "# Sources\n\nciteturn0search0";
  const raw = {
    current_node: "tail",
    mapping: {
      root: { id: "root", parent: null, ...message("root-message", "user", "依頼", 1) },
      answer: { ...message("answer", "assistant", completeReport, 2), parent: "root" },
      tail: { id: "tail", parent: "answer", message: null },
      appended_junk: { ...message("junk", "assistant", junk, 99), parent: "root" },
    },
  };
  const extracted = extractLatestAssistant(raw);
  assert.equal(extracted.source, "current_node_parent_chain");
  assert.equal(extracted.messageId, "answer");
  assert.match(extracted.text, /読者への意味/);
});

test("本文のある調査出力は引用数が多くても healthy", () => {
  const expanded = `${completeReport}\n${completeReport}\n${completeReport}`;
  const text = `${expanded}\n${Array.from({ length: 29 }, (_, i) => `citeturn${i}search0`).join(" ")}`;
  const result = analyzeResponse(text, { step: "chatgpt_turn1_research" });
  assert.equal(result.healthy, true, result.reasons.join(","));
  assert.equal(result.citations, 29);
  assert.ok(result.proseChars >= 600);
});

test("構造復元済みDOM Markdownをプレーン本文より優先する", () => {
  const extracted = extractLatestAssistant({ output: "見出しなし", outputMarkdown: completeReport, metrics: { h1: 1, h2: 4 } });
  assert.equal(extracted.source, "rendered_markdown_capture");
  assert.match(extracted.text, /## 確定事項/);
});

test("DOM救済は画面側の見出し数を使い、Markdown記号消失を空本文と誤判定しない", () => {
  const rendered = completeReport.replace(/^#{1,6}\s+/gm, "");
  const raw = { output: `${rendered}\n${rendered}\n${rendered}`, metrics: { h1: 1, h2: 7, paragraphs: 12 } };
  const result = runHealthCheck({ raw, step: "chatgpt_turn1_research", attempt: 1 });
  assert.equal(result.metrics.healthy, true, result.metrics.reasons.join(","));
  assert.equal(result.metrics.headings, 8);
});

test("H1 と引用チップだけは不健全と判定し、情報を削らない1回限りの構造化リトライを作る", () => {
  const raw = { output: `# 調査報告\n\n${Array.from({ length: 29 }, () => "citeturn0search0").join(" ")}` };
  const original = "# Research Pass\n\n## 必須構成\n- 公式一次情報をすべて使う\n- 画像は9枚\n";
  const first = runHealthCheck({ raw, step: "chatgpt_turn1_research", attempt: 1, originalPrompt: original });
  assert.equal(first.metrics.healthy, false);
  assert.ok(first.retryPrompt);
  assert.match(first.retryPrompt, /調査量・参照サイト・引用は減らさず/);
  assert.match(first.retryPrompt, /画像は再生成しません/);
  assert.match(first.retryPrompt, /公式一次情報をすべて使う/);

  const second = runHealthCheck({ raw, step: "chatgpt_turn1_research", attempt: 2, originalPrompt: original });
  assert.equal(second.metrics.healthy, false);
  assert.equal(second.retryPrompt, null);
});

test("CLI は1回目の空本文を exit 12、2回目を exit 20 で停止する", async () => {
  const dir = mkdtempSync(join(tmpdir(), "sumalabo-response-health-"));
  try {
    const input = join(dir, "raw.json");
    const prompt = join(dir, "prompt.md");
    writeFileSync(input, JSON.stringify({ output: "# 調査報告\n\nciteturn0search0" }), "utf8");
    writeFileSync(prompt, "# Research Pass\n\n- 全調査を維持", "utf8");

    for (const [attempt, expected] of [["1", 12], ["2", 20]]) {
      const output = join(dir, `out-${attempt}.md`);
      const report = join(dir, `report-${attempt}.json`);
      let status = 0;
      try {
        await execFileAsync(process.execPath, [SCRIPT, "--input", input, "--output", output, "--report", report, "--step", "chatgpt_turn1_research", "--attempt", attempt, "--original-prompt", prompt]);
      } catch (error) {
        status = error.code;
      }
      assert.equal(status, expected);
      const parsed = JSON.parse(readFileSync(report, "utf8"));
      assert.equal(parsed.healthy, false);
      assert.equal(Boolean(parsed.retryPromptPath), attempt === "1");
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("実出力トークン値が raw JSON にあれば推定値と分けて保存する", () => {
  const result = analyzeResponse(completeReport, {
    step: "chatgpt_turn1_research",
    raw: { usage: { output_tokens: 987 } },
  });
  assert.equal(result.outputTokensActual, 987);
  assert.ok(result.outputTokensEstimated > 0);
});
