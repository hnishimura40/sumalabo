#!/usr/bin/env node
// 並走（shadow）: 夜間に公開された記事と同じ題材で、新しい型（速報／ガイド）の記事を作って保存する。
// 公開・コミット・push はしない。夜間本番のスクリプトとは独立した入口（docs/sumalabo-editorial-identity.md「並走」）。
//
//   npm run shadow:run                 設定どおり実行（タスクスケジューラから毎日 9:30）
//   npm run shadow:run -- --slug <s>   題材を指定して実行（手動の試験用。時間帯の制限は同じ）
//   npm run shadow:run -- --dry-run    題材の選択と入力の準備だけ行い、Codex を呼ばない
//
// 止め方: config/shadow-templates.json の enabled を false にする。
// 失敗しても終了コードは 0（記録だけ残す）。夜間本番には何も返さない。
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { REPO, loadConfig, git, recentArticleMerges, showFile, runsDir, listRuns, jstStamp } from "./shadow-lib.mjs";
import { checkArticle } from "../qa/article-template-check.mjs";
import { buildReportAsync } from "./shadow-report.mjs";

const args = { slug: null, dryRun: false, config: null };
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a === "--slug") args.slug = process.argv[++i];
  else if (a === "--dry-run") args.dryRun = true;
  else if (a === "--config") args.config = process.argv[++i];
}

const cfg = loadConfig(args.config || undefined);
const log = (...m) => console.log(`[shadow ${jstStamp()}]`, ...m);

function exitQuiet(reason) {
  log(reason);
  process.exit(0);
}

function nightExecutable() {
  try {
    return JSON.parse(fs.readFileSync(path.join(REPO, "config/night-environment.json"), "utf8")).codex.executable;
  } catch {
    return "codex";
  }
}

function extractSpec() {
  const doc = fs.readFileSync(path.join(REPO, "docs/sumalabo-editorial-identity.md"), "utf8");
  const m = /<!-- article-templates:start -->([\s\S]*?)<!-- article-templates:end -->/.exec(doc);
  if (!m) throw new Error("template_spec_missing_in_editorial_doc");
  return m[1].trim();
}

function imagesOf(mdx) {
  const out = [];
  for (const m of mdx.matchAll(/<img\b[^>]*?src="(\/images\/[^"]+)"[^>]*>/g)) {
    out.push({ src: m[1], alt: /alt="([^"]*)"/.exec(m[0])?.[1] || "", width: /width="(\d+)"/.exec(m[0])?.[1], height: /height="(\d+)"/.exec(m[0])?.[1] });
  }
  return out;
}

function buildPrompt({ slug, mdx, notes, spec, newsSample, guideSample, feedback }) {
  const images = imagesOf(mdx);
  return `あなたは「すまラボ」の編集者です。下の資料だけを使い、新しい記事の型に沿ったMDXを1本書いてください。
これは公開しない比較用の原稿です。ファイルを作ったりコマンドを実行したりせず、最後の返答だけで納品してください。

# 守ること
- 事実・数字・日付・出典URLは、[現行の記事] と [調査メモ] にあるものだけを使う。新しい事実を足さない。調べ直さない。
- 試していないことを体験として書かない（「使ってみた」「試してみた」などを使わない）。
- 型は [記事の型] の「型の選び方」で決め、理由を1〜2文で書く。
- 部品は src/components/article/kit/ のものを使い、import 文を書く（パスは "../../src/components/article/kit/<名前>.astro"）。会話は CharacterBubble（"../../src/components/article/CharacterBubble.astro"、speaker="himari"|"labo"、mood="curious"|"worried"|"point"）。
- 図は新しく作らない。使えるのは [使える画像] だけ。使う図には必ず ExplainedFigure で説明文（caption）を付ける。サムネイルは現行と同じパスを使う。
- frontmatter は現行記事の title・slug・category・tags・pubDate・updated・thumbnail を元にし、type は速報なら "news"、ガイドなら "foundation"、articleTemplate に "news" か "guide" を書く。thumbnailAlt は70字以内。status は "draft"。
- 末尾に「YYYY年M月D日に確認した公表資料を基に作成。」の形で確認日を書く（現行記事の確認日を使う）。
${feedback ? `\n# 前回の原稿で検品に落ちた点（必ず直す）\n${feedback}\n` : ""}
# 納品の形式（この順に、これ以外は書かない）
<decision>{"template":"news または guide","reason":"型を選んだ理由"}</decision>
\`\`\`mdx
（MDX全文）
\`\`\`

# 記事の型
${spec}

# 速報の型の見本（構造だけ参考にする）
\`\`\`mdx
${newsSample}
\`\`\`

# ガイドの型の見本（構造だけ参考にする。長いので要所だけ）
\`\`\`mdx
${guideSample}
\`\`\`

# 使える画像
${images.length ? images.map((i) => `- ${i.src}（${i.width || "?"}x${i.height || "?"}）現行の代替テキスト: ${i.alt}`).join("\n") : "（なし）"}

# 現行の記事（${slug}）
\`\`\`mdx
${mdx}
\`\`\`

# 調査メモ
${notes}
`;
}

function parseDelivery(text) {
  const decision = /<decision>([\s\S]*?)<\/decision>/.exec(text)?.[1];
  const mdx = /```mdx\s*\n([\s\S]*?)\n```\s*$/.exec(text.trim())?.[1] || /```mdx\s*\n([\s\S]*?)\n```/.exec(text)?.[1];
  let parsed = null;
  try { parsed = decision ? JSON.parse(decision) : null; } catch { parsed = null; }
  return { decision: parsed, mdx: mdx || null };
}

function callCodex(prompt, runDir, attempt) {
  const last = path.join(runDir, `codex-attempt${attempt}.last.md`);
  const events = path.join(runDir, `codex-attempt${attempt}.jsonl`);
  const work = path.join(runDir, "codex-cwd");
  fs.mkdirSync(work, { recursive: true });
  const r = spawnSync(nightExecutable(), [
    "--ask-for-approval", "never", "exec", "--ephemeral", "--json", "--sandbox", "read-only",
    "--skip-git-repo-check", "--color", "never", "--model", cfg.codex.model,
    "-c", `model_reasoning_effort="${cfg.codex.reasoningEffort}"`, "-C", work, "--output-last-message", last, "-",
  ], { input: prompt, encoding: "utf8", timeout: cfg.codex.timeoutMs, maxBuffer: 32 * 1024 * 1024, windowsHide: true });
  fs.writeFileSync(events, r.stdout || "", "utf8");
  if (r.error || r.status !== 0) throw new Error(`codex_failed:${r.error?.code || r.status}:${(r.stderr || "").slice(-300)}`);
  return fs.existsSync(last) ? fs.readFileSync(last, "utf8") : "";
}

function pickArticle() {
  git(cfg.sourceRepoPath, ["fetch", "-q", "origin", "main"], { allowFail: true });
  const merges = recentArticleMerges(cfg.sourceRepoPath, 8);
  if (args.slug) return merges.find((m) => m.slug === args.slug) || { slug: args.slug, at: null, sha: null };
  const fresh = merges.filter((m) => Date.now() - Date.parse(m.at) < cfg.maxArticleAgeHours * 3600 * 1000);
  return fresh[0] || null;
}

function acquireLock() {
  fs.mkdirSync(cfg.outputRoot, { recursive: true });
  const lock = path.join(cfg.outputRoot, "shadow.lock");
  if (fs.existsSync(lock)) {
    const age = Date.now() - fs.statSync(lock).mtimeMs;
    if (age < 3 * 3600 * 1000) return null;
    fs.rmSync(lock);
  }
  fs.writeFileSync(lock, `${process.pid} ${new Date().toISOString()}\n`, { flag: "wx" });
  return lock;
}

async function main() {
  if (!cfg.enabled) return exitQuiet("停止中（config/shadow-templates.json の enabled が false）");
  const hour = new Date().getHours();
  if (hour >= cfg.blockedHours.from && hour < cfg.blockedHours.to) return exitQuiet(`夜間本番の時間帯（${cfg.blockedHours.from}:00〜${cfg.blockedHours.to - 1}:59）のため起動しない`);
  if (fs.existsSync(cfg.nightRunnerLocksPath) && fs.readdirSync(cfg.nightRunnerLocksPath).some((f) => !f.startsWith("."))) return exitQuiet("夜間runnerのロックがあるため起動しない");

  const done = listRuns(cfg).filter((r) => r.status === "completed");
  if (done.length >= cfg.targetNights && !args.slug) {
    const report = path.join(cfg.outputRoot, "report", "index.html");
    if (!fs.existsSync(report)) await buildReportAsync(cfg);
    return exitQuiet(`${done.length} 晩分そろったため新しい記事は作らない（比較ページ: ${report}）`);
  }

  try { os.setPriority(os.constants.priority.PRIORITY_BELOW_NORMAL); } catch { /* 優先度を下げられなくても続行 */ }
  const lock = acquireLock();
  if (!lock) return exitQuiet("別の並走が実行中");
  let runDir = null;
  const run = { startedAt: new Date().toISOString(), status: "started" };
  try {
    const pick = pickArticle();
    if (!pick) { Object.assign(run, { status: "skipped", reason: `直近 ${cfg.maxArticleAgeHours} 時間に公開された記事がない` }); return; }
    const date = new Date((pick.at ? Date.parse(pick.at) : Date.now()) + 9 * 3600 * 1000).toISOString().slice(0, 10).replace(/-/g, ""); // 日本時間の日付
    runDir = path.join(runsDir(cfg), `${date}-${pick.slug}`);
    if (fs.existsSync(path.join(runDir, "run.json")) && JSON.parse(fs.readFileSync(path.join(runDir, "run.json"), "utf8")).status === "completed") {
      Object.assign(run, { status: "skipped", reason: `作成済み: ${runDir}` });
      runDir = null;
      return;
    }
    fs.mkdirSync(path.join(runDir, "inputs"), { recursive: true });
    Object.assign(run, { slug: pick.slug, mergeSha: pick.sha, mergedAt: pick.at, productionUrl: `${cfg.productionBaseUrl}/articles/${pick.slug}/` });

    const ref = pick.sha || "origin/main";
    const mdx = showFile(cfg.sourceRepoPath, ref, `content/articles/${pick.slug}.mdx`);
    if (!mdx) throw new Error(`article_not_found:${pick.slug}`);
    fs.writeFileSync(path.join(runDir, "inputs", "current.mdx"), mdx, "utf8");
    const noteFiles = ["research_report.md", "editorial_selection.md", "review_report.md"];
    let notes = "";
    for (const f of noteFiles) {
      const body = showFile(cfg.sourceRepoPath, ref, `drafts/refinement/${pick.slug}/${f}`);
      if (body) { fs.writeFileSync(path.join(runDir, "inputs", f), body, "utf8"); notes += `\n## ${f}\n${body.slice(0, 30000)}\n`; }
    }
    if (!notes) notes = "（調査メモなし。現行の記事の事実と出典だけを使う）";

    const spec = extractSpec();
    const newsSample = fs.readFileSync(path.join(REPO, "tests/qa/fixtures/news-template-sample.mdx"), "utf8");
    const guideSample = fs.readFileSync(path.join(REPO, "content/articles/202611-personal-data-leak-protection.mdx"), "utf8").slice(0, 14000);
    const currentCheck = checkArticle(mdx, { template: "news", publicDir: null });
    fs.writeFileSync(path.join(runDir, "current-check.json"), JSON.stringify(currentCheck, null, 2));

    if (args.dryRun) {
      fs.writeFileSync(path.join(runDir, "prompt.md"), buildPrompt({ slug: pick.slug, mdx, notes, spec, newsSample, guideSample }), "utf8");
      run.status = "dry_run";
      return;
    }

    let feedback = null;
    let best = null;
    for (let attempt = 1; attempt <= cfg.codex.maxAttempts; attempt++) {
      const prompt = buildPrompt({ slug: pick.slug, mdx, notes, spec, newsSample, guideSample, feedback });
      fs.writeFileSync(path.join(runDir, `prompt-attempt${attempt}.md`), prompt, "utf8");
      const t0 = Date.now();
      const text = callCodex(prompt, runDir, attempt);
      const { decision, mdx: newMdx } = parseDelivery(text);
      if (!newMdx) { feedback = "納品の形式が守られていない（```mdx のブロックがない）"; continue; }
      const check = checkArticle(newMdx, { publicDir: null });
      best = { attempt, decision, mdx: newMdx, check, seconds: Math.round((Date.now() - t0) / 1000) };
      if (!check.blocking.length) break;
      feedback = check.blocking.map((b) => `- ${b.code}: ${b.detail}`).join("\n");
    }
    if (!best) throw new Error("no_valid_delivery");
    fs.writeFileSync(path.join(runDir, "article.mdx"), best.mdx, "utf8");
    fs.writeFileSync(path.join(runDir, "decision.json"), JSON.stringify(best.decision, null, 2));
    fs.writeFileSync(path.join(runDir, "check.json"), JSON.stringify(best.check, null, 2));
    Object.assign(run, { status: "completed", template: best.check.template, decision: best.decision, attempts: best.attempt, blocking: best.check.blocking.length, warnings: best.check.warnings.length });
  } catch (err) {
    Object.assign(run, { status: "failed", error: String(err.message || err).slice(0, 500) });
  } finally {
    run.finishedAt = new Date().toISOString();
    if (runDir) fs.writeFileSync(path.join(runDir, "run.json"), JSON.stringify(run, null, 2));
    fs.rmSync(lock, { force: true });
    log(`${run.slug || "-"}: ${run.status}${run.reason ? ` (${run.reason})` : ""}${run.error ? ` (${run.error})` : ""}${runDir ? ` → ${runDir}` : ""}`);
  }
  if (listRuns(cfg).filter((r) => r.status === "completed").length >= cfg.targetNights) {
    const out = await buildReportAsync(cfg);
    log(`比較ページを作成: ${out}`);
  }
}

main().catch((err) => { log(`想定外のエラー: ${err?.message || err}`); }).finally(() => process.exit(0));
