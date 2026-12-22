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
import { refinementTimeoutMs } from "../../scripts/automation/codex-refinement-step.mjs";
import { normalizeForbiddenWords, scanForbiddenWords } from "../../scripts/sumahon/forbidden-words.mjs";

const execFileAsync = promisify(execFile);

test("only the fact-checking review gets the longer search budget", () => {
  assert.equal(refinementTimeoutMs("chatgpt_turn4_review"), 600000);
  assert.equal(refinementTimeoutMs("chatgpt_turn1_research"), 480000);
  assert.equal(refinementTimeoutMs("chatgpt_turn6_slideplan"), 480000);
  for (const name of ["chatgpt_turn2_selection", "chatgpt_turn3_draft", "chatgpt_turn5_final"]) {
    assert.equal(refinementTimeoutMs(name), 300000);
  }
  assert.equal(refinementTimeoutMs("chatgpt_turn4_review", { refinementTimeoutMs: 42 }), 42);
});

test("shared wording checks keep the gate's scopes, negations and warnings", () => {
  const rules = normalizeForbiddenWords(JSON.parse(readFileSync("data/qa/forbidden-words.json", "utf8")));
  const sample = "誰でも使えるとは限りません。\n| 日本にいれば誰でも使える | 条件あり |\n絶対にお得\n元記事";
  const draft = scanForbiddenWords(sample, "draft", rules);
  assert.deepEqual(draft.map(x => [x.line, x.severity]), [[2, "violation"], [3, "warning"]]);
  assert.ok(scanForbiddenWords(sample, "mdx", rules).some(x => x.line === 4));
  assert.equal(scanForbiddenWords("x", "draft", normalizeForbiddenWords({ patterns: [{ kind: "regex", pattern: "[" }] }))[0].code, "config");
});

test("only a wording-only failure can revise a second slide plan, preserving all other lines", () => {
  const plan = [
    "## 演出ブロック", "- 衣装: ジャケット", "- 手・小道具: 自然な構図、開いた手",
    "- ポーズ・表情・背景・演出根拠: 駅で時刻を確認する", "- 日付型判定: 非該当",
    "- 主要モチーフ: 駅", "- 直近10記事類型チェック: 類似なし",
    ...["thumbnail", ...Array.from({ length: 8 }, (_, i) => "slide0" + (i + 1))].map(id =>
      "## " + id + "\n\n" + "読者の例では、旅行先で電車の発車時刻を確かめてから移動にかかる時間を逆算する。".repeat(4)),
    "| 日本にいれば誰でも使える | 契約条件も関係する |",
  ].join("\n\n");
  const opts = { step: "chatgpt_turn6_slideplan", raw: {}, attempt: 2, codexTurn: { text: plan } };
  const second = runHealthCheck(opts);
  assert.deepEqual(second.failureCodes, ["night_draft_forbidden_word"]);
  assert.match(second.retryPrompt, /最後の修正/);
  const third = text => runHealthCheck({ ...opts, attempt: 3, priorCodexTurn: opts.codexTurn, codexTurn: { text } });
  const fixed = plan.replace("日本にいれば誰でも使える", "日本国内にいるだけで使えるか");
  assert.equal(third(fixed).metrics.healthy, true);
  assert.ok(third(fixed.replace("ジャケット", "帽子")).failureCodes.includes("night_slide_plan_unrelated_edit"));
  assert.equal(third(plan).retryPrompt, null);
  assert.equal(third(plan).metrics.healthy, false);
});

test("an incomplete plan, non-Codex response or finished article cannot request a third attempt", () => {
  const text = "## thumbnail\n日本にいれば誰でも使える";
  for (const step of ["chatgpt_turn6_slideplan", "chatgpt_turn5_final"]) {
    const opts = { step, attempt: 2, raw: text };
    const result = runHealthCheck({ ...opts, codexTurn: { text, source: "codex_exec_jsonl" } });
    assert.ok(result.failureCodes.includes("night_draft_forbidden_word"));
    assert.equal(result.retryPrompt, null);
    assert.equal(runHealthCheck(opts).retryPrompt, null);
  }
});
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
