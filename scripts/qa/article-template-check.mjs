#!/usr/bin/env node
// 記事の型（速報 news / ガイド guide）の検品（2026-11-30）。
// 条件は data/qa/article-template-rules.json、説明は docs/sumalabo-editorial-identity.md「記事の型と検品」。
//
//   npm run article:template-check -- --slug <slug>
//   npm run article:template-check -- --file <path.mdx> [--template news|guide] [--json out.json]
//
// 型は frontmatter の articleTemplate を使い、--template で上書きできる。型の無い記事は検品対象外（exit 0）。
// exit 0 = blocking なし / 1 = blocking あり / 2 = 引数・読み込みエラー。
// 夜間パイプラインからは呼ばれない（並走 scripts/shadow/ と手動実行で使う）。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, "data/qa/article-template-rules.json"), "utf8"));

function frontmatter(src) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(src);
  if (!m) throw new Error("frontmatter_missing");
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z][\w]*):\s*(.*)$/.exec(line);
    if (kv) fm[kv[1]] = kv[2].replace(/^"(.*)"$/, "$1").trim();
  }
  return { fm, body: m[2] };
}

function fmRaw(src) {
  return /^---\r?\n([\s\S]*?)\r?\n---/.exec(src)?.[1] || "";
}

function hostOf(u) {
  try { return new URL(u).hostname.toLowerCase(); } catch { return null; }
}

/** 本文から、文の長さを測るための地の文だけを取り出す */
function proseOf(body) {
  return body
    .replace(/^import .*$/gm, "")
    .replace(/<SummaryPoints[\s\S]*?\/>/g, (m) => [...m.matchAll(/="([^"]*)"/g)].map((x) => x[1]).join("\n"))
    .replace(/<ExplainedFigure[\s\S]*?\/>/g, "")
    .replace(/<[^>]+>/g, "\n")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*#>`|]/g, "")
    .split(/\n/).map((l) => l.replace(/^\s*[-\d.]+\s+/, "").trim()).filter((l) => l.length > 15).join("");
}

export function checkArticle(src, { template: forced, publicDir = path.join(ROOT, "public") } = {}) {
  const { fm, body } = frontmatter(src);
  const template = forced || fm.articleTemplate || null;
  const result = { slug: fm.slug || null, template, blocking: [], warnings: [], metrics: {} };
  if (!template) { result.skipped = "no_template"; return result; }
  const rule = RULES.templates[template];
  if (!rule) throw new Error(`unknown_template:${template}`);
  const block = (code, detail) => result.blocking.push({ code, detail });
  const warn = (code, detail) => result.warnings.push({ code, detail });

  const text = body.replace(/^import .*$/gm, "");
  const h2 = [...text.matchAll(/^## (.+)$/gm)].map((m) => ({ text: m[1].replace(/\*\*/g, "").trim(), index: m.index }));
  const prose = proseOf(body);
  const sentences = prose.split(/(?<=[。！？])/).map((s) => s.trim()).filter((s) => s.length > 4);
  const avg = sentences.reduce((n, s) => n + s.length, 0) / Math.max(1, sentences.length);
  const longRate = (100 * sentences.filter((s) => s.length > RULES.sentence.longChars).length) / Math.max(1, sentences.length);
  Object.assign(result.metrics, { chars: prose.length, sentences: sentences.length, avgSentence: Math.round(avg), longSentenceRate: Math.round(longRate), h2: h2.map((h) => h.text) });

  // 1. 冒頭の要点（4つの問い）が、最初の本題の章より前にある
  // ガイドの型は、見出し直下に出る「この記事の要点」（featureArticle.takeaway）でもよい
  const takeaway = /^\s+takeaway:\s*"([^"]{20,})"/m.exec(fmRaw(src))?.[1];
  const summaryIdx = (() => {
    if (template === "guide" && takeaway) return 0;
    const kit = text.search(/<SummaryPoints\b/);
    if (kit >= 0) return kit;
    const labels = ["これは何？", "何があった？", "誰に関係ある？", "結局どうなの？"];
    return labels.every((l) => text.includes(l)) ? text.indexOf("これは何？") : -1;
  })();
  if (summaryIdx < 0) block("summary_points", template === "guide" ? "冒頭の要点（SummaryPoints か featureArticle.takeaway）がない" : "冒頭の要点（これは何？／何があった？／誰に関係ある？／結局どうなの？）がない");
  else {
    const firstTopic = h2.find((h) => !/30秒|サマリー|要点|いま被害|ここから/.test(h.text));
    if (firstTopic && summaryIdx > firstTopic.index) block("summary_not_first", `要点が本題「${firstTopic.text}」より後ろにある`);
  }
  if (/<SummaryPoints\b/.test(text)) {
    const sp = /<SummaryPoints\b[\s\S]*?\/>/.exec(text)[0];
    for (const k of ["what", "happened", "who", "verdict"]) {
      const v = new RegExp(`${k}="([^"]*)"`).exec(sp)?.[1] || "";
      if (v.trim().length < 10) block("summary_point_empty", `SummaryPoints の ${k} が短すぎる`);
    }
  }

  // 2. 図には説明文（figcaption / caption）と代替テキスト
  const kitFigures = [...text.matchAll(/<ExplainedFigure\b([\s\S]*?)\/>/g)].map((m) => m[1]);
  const rawFigures = [...text.matchAll(/<figure\b[\s\S]*?<\/figure>/g)].map((m) => m[0]);
  let figures = 0;
  for (const f of kitFigures) {
    figures++;
    if (!/caption="[^"]{4,}"/.test(f)) block("figure_caption", `図に説明文がない: ${/src="([^"]+)"/.exec(f)?.[1]}`);
    if (!/alt="[^"]{4,}"/.test(f)) block("figure_alt", `図に代替テキストがない: ${/src="([^"]+)"/.exec(f)?.[1]}`);
  }
  for (const f of rawFigures) {
    if (!/<img\b/.test(f)) continue;
    figures++;
    if (!/<figcaption>[^<]{4,}<\/figcaption>/.test(f)) block("figure_caption", `図に説明文がない: ${/src="([^"]+)"/.exec(f)?.[1]}`);
    if (!/alt="[^"]{4,}"/.test(f)) block("figure_alt", `図に代替テキストがない: ${/src="([^"]+)"/.exec(f)?.[1]}`);
  }
  for (const f of [...kitFigures, ...rawFigures]) {
    const src = /src="(\/[^"]+)"/.exec(f)?.[1];
    if (src && publicDir && !fs.existsSync(path.join(publicDir, src))) warn("figure_missing_file", src);
  }
  result.metrics.figures = figures;
  if (figures < (rule.minFigures || 0)) block("figures_missing", `図が ${figures} 枚（${rule.minFigures} 枚以上必要）`);
  else if (rule.minFiguresWarning && figures < rule.minFiguresWarning) warn("figures_few", `図が ${figures} 枚`);

  // 3. 出典は公的機関か公式。報道・SNSは補足扱い
  const links = [...text.matchAll(/\]\((https?:\/\/[^)\s]+)\)|href="(https?:\/\/[^"]+)"/g)].map((m) => m[1] || m[2]);
  const hosts = [...new Set(links.map(hostOf).filter(Boolean))];
  const isMedia = (h) => RULES.mediaHostPatterns.some((p) => new RegExp(p).test(h));
  const isPublic = (h) => RULES.publicHostPatterns.some((p) => new RegExp(p).test(h));
  const official = hosts.filter((h) => !isMedia(h));
  const media = hosts.filter(isMedia);
  Object.assign(result.metrics, { sourceHosts: hosts.length, officialHosts: official.length, publicHosts: hosts.filter(isPublic).length, mediaHosts: media });
  if (official.length < rule.minOfficialSources) block("official_sources", `公的機関・公式の出典が ${official.length} 件（${rule.minOfficialSources} 件以上必要）`);
  if (media.length) warn("media_sources", `報道・SNSの出典: ${media.join(", ")}（公式の出典で確かめた事実だけを書く）`);
  if (/^## (参考情報|出典)\s*$/m.test(text) && links.length && !/\]\(https?:[^)]+\)[^\n]*。|。[^\n]*\]\(https?:/.test(text.split(/^## (参考情報|出典)/m)[0])) {
    warn("sources_only_at_end", "出典が末尾の一覧だけにある。事実の近くに公式発表へのリンクを置く");
  }

  // 4. 確認日
  if (!/(\d{4}年\d{1,2}月\d{1,2}日|\d{4}-\d{2}-\d{2})(に|時点|現在|の)?[^\n。]{0,20}(確認|時点|現在)|(確認日|確認した日)[：:]?\s*\d{4}年/.test(text)) {
    block("checked_date", "公表資料の確認日（例：2026年11月29日に確認した公表資料を基に作成）がない");
  }

  // 5. 試していないことを体験として書かない
  const exp = RULES.experiencePhrases.filter((p) => prose.includes(p));
  if (exp.length && !fm.handsOnEvidence) block("untested_experience", `体験の表現「${exp.join("」「")}」があるが handsOnEvidence（試した記録）がない`);

  // 6. 型ごとの必須部品
  if (template === "news") {
    for (const [code, re] of Object.entries(rule.requiredHeadings)) {
      if (!h2.some((h) => new RegExp(re).test(h.text))) block(code, code === "section_what_happened" ? "「何が起きた」の章がない" : "「自分への影響」の章がない");
    }
  }
  if (template === "guide") {
    const firstAction = text.search(/<FirstAction\b|feature-first-action/);
    if (firstAction < 0) block("first_action", "最初の一手（FirstAction）がない");
    const stageRe = /<Section[^>]*variants=\{\[[^\]]*"stage"|feature-section--stage|^## (第\d+段階|ステップ\s*\d+|STEP\s*\d+|手順\s*\d+)/gm;
    const stages = [...text.matchAll(stageRe)].map((m) => m.index);
    result.metrics.stages = stages.length;
    if (stages.length < rule.minStages) block("stages", `段階ごとの説明が ${stages.length} 個（${rule.minStages} 個以上必要）`);
    else if (firstAction > stages[0]) block("first_action_late", "最初の一手が段階の説明より後ろにある");
    if (!/<Section[^>]*variants=\{\[[^\]]*"checklist"|feature-section--checklist/.test(text)) block("checklist", "チェックリストの章（Section variants={[\"checklist\"]}）がない");
    if (!/<ActionButton\b|<SeriesLink\b|feature-button/.test(text)) warn("action_button", "行動を促すボタン（ActionButton）がない");
  }

  // 7. 文章量・文の長さ・見出し・インラインスタイル
  if (prose.length > rule.maxCharsBlocking) block("too_long", `本文 ${prose.length} 字（上限 ${rule.maxCharsBlocking}）`);
  else if (prose.length > rule.maxCharsWarning) warn("long", `本文 ${prose.length} 字（目安 ${rule.maxCharsWarning}）`);
  if (avg > RULES.sentence.avgWarning) warn("sentence_avg", `1文の平均 ${Math.round(avg)} 字（目安 ${RULES.sentence.avgWarning} 字以下）`);
  if (longRate > RULES.sentence.longRateWarning) warn("sentence_long", `${RULES.sentence.longChars} 字を超える文が ${Math.round(longRate)}%`);
  const generic = h2.filter((h) => RULES.genericHeadings.some((p) => new RegExp(p).test(h.text))).map((h) => h.text);
  if (generic.length) warn("generic_headings", `題材が分からない見出し: ${generic.join(" / ")}`);
  const inline = (text.match(/style=\{\{/g) || []).length;
  if (inline) warn("inline_styles", `インラインスタイル ${inline} 箇所`);

  // 8. サムネイル
  if (!fm.thumbnail) block("thumbnail", "サムネイルがない");
  else if (publicDir && !fs.existsSync(path.join(publicDir, fm.thumbnail))) warn("thumbnail_missing_file", fm.thumbnail);
  const altLen = (fm.thumbnailAlt || "").length;
  if (altLen < RULES.thumbnailAlt.min) block("thumbnail_alt", "サムネイルの代替テキストが短い");
  else if (altLen > RULES.thumbnailAlt.maxWarning) warn("thumbnail_alt_long", `サムネイルの代替テキスト ${altLen} 字（場面の描写より、型の名前と題材を短く）`);

  return result;
}

function main(argv) {
  const args = { slug: null, file: null, template: null, json: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--slug") args.slug = argv[++i];
    else if (a === "--file") args.file = argv[++i];
    else if (a === "--template") args.template = argv[++i];
    else if (a === "--json") args.json = argv[++i];
  }
  const file = args.file || (args.slug && path.join(ROOT, "content/articles", `${args.slug}.mdx`));
  if (!file || !fs.existsSync(file)) { console.error("usage: --slug <slug> | --file <path.mdx> [--template news|guide] [--json out.json]"); return 2; }
  if (args.template && !RULES.templates[args.template]) { console.error(`unknown template: ${args.template}`); return 2; }
  const result = checkArticle(fs.readFileSync(file, "utf8"), { template: args.template });
  result.file = file;
  if (args.json) fs.writeFileSync(args.json, JSON.stringify(result, null, 2));
  if (result.skipped) { console.log(`[template-check] ${path.basename(file)}: 型の指定なし（検品対象外）`); return 0; }
  console.log(`[template-check] ${path.basename(file)} template=${result.template} blocking=${result.blocking.length} warnings=${result.warnings.length}`);
  for (const b of result.blocking) console.log(`  BLOCK ${b.code}: ${b.detail}`);
  for (const w of result.warnings) console.log(`  warn  ${w.code}: ${w.detail}`);
  return result.blocking.length ? 1 : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
