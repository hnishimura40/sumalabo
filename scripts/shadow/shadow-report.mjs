#!/usr/bin/env node
// 並走の比較ページ: 現行版（公開中）と新しい型の版を、同じ表示方法で左右に並べる。
//   npm run shadow:report            D:\work\sumalabo-shadow\report\index.html を作り直す
// 表示は近似プレビュー（記事キットとよく使う部品を、サイトと同じ class の HTML に置き換えて Markdown を描画する）。
// 画像は本番（sumalabo.com）から読む。公開はしない。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { REPO, loadConfig, listRuns, jstStamp } from "./shadow-lib.mjs";
import { checkArticle } from "../qa/article-template-check.mjs";

let unifiedStack = null;
async function loadUnified() {
  if (unifiedStack) return unifiedStack;
  const [{ unified }, remarkParse, remarkGfm, remarkRehype, rehypeRaw, rehypeStringify] = await Promise.all([
    import("unified"), import("remark-parse"), import("remark-gfm"), import("remark-rehype"), import("rehype-raw"), import("rehype-stringify"),
  ]);
  unifiedStack = unified().use(remarkParse.default).use(remarkGfm.default).use(remarkRehype.default, { allowDangerousHtml: true })
    .use(rehypeRaw.default).use(rehypeStringify.default);
  return unifiedStack;
}

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const attr = (tag, name) => new RegExp(`${name}="([^"]*)"`).exec(tag)?.[1] ?? "";
const SPEAKER = { himari: "ひまり", labo: "らぼまる" };
const SUMMARY_LABELS = [["what", "これは何？"], ["happened", "何があった？"], ["who", "誰に関係ある？"], ["verdict", "結局どうなの？"]];

/** MDX をサイトと同じ class の HTML 断片へ寄せる（近似） */
export function mdxToMarkdownHtml(mdx, base) {
  let s = mdx.replace(/^---[\s\S]*?\n---\s*\n/, "").replace(/^(import|export) .*$/gm, "");
  s = s.replace(/<SummaryPoints\b[\s\S]*?\/>/g, (m) => `<ol class="feature-summary-points" role="list">${SUMMARY_LABELS.map(([k, l]) => `<li><strong>${l}</strong> ${esc(attr(m, k))}</li>`).join("")}</ol>`);
  s = s.replace(/<ExplainedFigure\b[\s\S]*?\/>/g, (m) => `<figure class="article-slide-figure${/portrait=\{false\}/.test(m) ? "" : " article-slide-figure--portrait"}"><img src="${attr(m, "src")}" alt="${attr(m, "alt")}" loading="lazy"><figcaption>${attr(m, "caption")}</figcaption></figure>`);
  s = s.replace(/<ActionButton\b[\s\S]*?\/>/g, (m) => `<p class="feature-checklist-action"><a class="feature-button" href="${attr(m, "href")}">${attr(m, "label")} →</a></p>`);
  s = s.replace(/<SeriesLink\b[\s\S]*?\/>/g, (m) => `<aside class="feature-series-link"><a href="${attr(m, "href")}"><strong class="feature-button">${attr(m, "button")}</strong><span class="feature-series-title">${attr(m, "title")}</span></a></aside>`);
  s = s.replace(/<Section\b([^>]*)>/g, (_, a) => {
    const variants = [...(/variants=\{\[([^\]]*)\]\}/.exec(a)?.[1] || "").matchAll(/"([\w-]+)"/g)].map((m) => `feature-section--${m[1]}`);
    return `<section class="feature-section ${variants.join(" ")}${/\bwide\b/.test(a) ? " feature-wide-copy" : ""}">`;
  }).replace(/<\/Section>/g, "</section>");
  const wrappers = { SummaryIntro: "div class=\"feature-summary-heading\"", SummaryBody: "div class=\"feature-summary-copy\"", CaseGrid: "div class=\"feature-case-grid\"", Case: "div class=\"feature-case\"", Conversation: "div class=\"feature-conversation\"", UrgentPanel: "div class=\"feature-urgent-panel\"", Bridge: "div class=\"feature-bridge feature-wide-copy\"", FirstAction: "aside class=\"feature-first-action\"", ProductOptions: "div class=\"feature-product-options\"", ProductOption: "div class=\"feature-product-option\"" };
  for (const [name, open] of Object.entries(wrappers)) {
    const tag = open.split(" ")[0];
    s = s.replace(new RegExp(`<${name}\\b[^>]*>`, "g"), `<${open}>`).replace(new RegExp(`</${name}>`, "g"), `</${tag}>`);
  }
  s = s.replace(/<Pair\b([^>]*)>/g, (_, a) => `<div class="feature-pair${/practice/.test(a) ? " feature-pair--practice" : ""}">`).replace(/<\/Pair>/g, "</div>");
  s = s.replace(/<CharacterBubble\b([^>]*)>([\s\S]*?)<\/CharacterBubble>/g, (_, a, t) => `<p class="shadow-bubble shadow-bubble--${attr(a, "speaker")}"><strong>${SPEAKER[attr(a, "speaker")] || attr(a, "speaker")}</strong>${t.trim()}</p>`);
  s = s.replace(/<Summary30\b[^>]*>/g, '<section class="summary"><h2 class="summary-head">30秒サマリー</h2>').replace(/<\/Summary30>/g, "</section>");
  s = s.replace(/<Callout\b([^>]*)>/g, (_, a) => `<aside class="co ${attr(a, "kind")}"><p><strong>${{ facts: "確定情報", claims: "報道ベース", unc: "未確定" }[attr(a, "kind")] || ""}</strong></p>`).replace(/<\/Callout>/g, "</aside>");
  s = s.replace(/<([A-Z]\w*)\b[^>]*\/>/g, "").replace(/<\/?[A-Z]\w*\b[^>]*>/g, "");
  s = s.replace(/className=/g, "class=").replace(/\sstyle=\{\{[^}]*\}\}/g, "");
  s = s.replace(/(src|href)="\/(?!\/)/g, `$1="${base}/`);
  return s;
}

async function render(mdx, base) {
  const u = await loadUnified();
  return String(await u.process(mdxToMarkdownHtml(mdx, base)));
}

function fmValue(mdx, key) {
  return new RegExp(`^${key}:\\s*"?([^"\\n]*)"?`, "m").exec(mdx)?.[1] || "";
}

function metricsRow(label, a, b) {
  return `<tr><th scope="row">${esc(label)}</th><td>${esc(a)}</td><td>${esc(b)}</td></tr>`;
}

function issueList(check) {
  const items = [...check.blocking.map((x) => `<li class="blk">${esc(x.code)}：${esc(x.detail)}</li>`), ...check.warnings.map((x) => `<li class="wrn">${esc(x.code)}：${esc(x.detail)}</li>`)];
  return items.length ? `<ul class="issues">${items.join("")}</ul>` : "<p>指摘なし</p>";
}

export async function buildReportAsync(cfg = loadConfig()) {
  const runs = listRuns(cfg).filter((r) => r.status === "completed");
  const css = ["src/styles/global.css", "src/styles/article-feature.css"].map((f) => {
    try { return fs.readFileSync(path.join(REPO, f), "utf8"); } catch { return ""; }
  }).join("\n");
  const sections = [];
  for (const r of runs) {
    const current = fs.readFileSync(path.join(r.dir, "inputs", "current.mdx"), "utf8");
    const next = fs.readFileSync(path.join(r.dir, "article.mdx"), "utf8");
    const nextCheck = JSON.parse(fs.readFileSync(path.join(r.dir, "check.json"), "utf8"));
    const curCheck = checkArticle(current, { template: nextCheck.template || "news", publicDir: null });
    const [curHtml, nextHtml] = [await render(current, cfg.productionBaseUrl), await render(next, cfg.productionBaseUrl)];
    const cm = curCheck.metrics, nm = nextCheck.metrics;
    sections.push(`<section class="run" id="${esc(r.slug)}">
<h2>${esc(fmValue(current, "title"))}</h2>
<p class="meta">${esc(r.name)} ／ 新版の型：<strong>${nextCheck.template === "guide" ? "ガイドの型" : "速報の型"}</strong> ／ 理由：${esc(r.decision?.reason || "")} ／ <a href="${esc(r.productionUrl)}">公開中の現行版</a></p>
<table class="metrics"><thead><tr><th></th><th>現行版</th><th>新版</th></tr></thead><tbody>
${metricsRow("本文の文字数", cm.chars, nm.chars)}
${metricsRow("1文の平均文字数", cm.avgSentence, nm.avgSentence)}
${metricsRow("70字を超える文の割合", `${cm.longSentenceRate}%`, `${nm.longSentenceRate}%`)}
${metricsRow("章（h2）の数", cm.h2.length, nm.h2.length)}
${metricsRow("図の数", cm.figures, nm.figures)}
${metricsRow("公式・公的の出典（ホスト数）", cm.officialHosts, nm.officialHosts)}
${metricsRow("報道・SNSの出典", (cm.mediaHosts || []).join(", ") || "なし", (nm.mediaHosts || []).join(", ") || "なし")}
${metricsRow("検品 blocking / warning（新版の型で判定）", `${curCheck.blocking.length} / ${curCheck.warnings.length}`, `${nextCheck.blocking.length} / ${nextCheck.warnings.length}`)}
</tbody></table>
<div class="issues-pair"><div><h3>現行版の指摘</h3>${issueList(curCheck)}</div><div><h3>新版の指摘</h3>${issueList(nextCheck)}</div></div>
<div class="side"><article class="article-shell article-shell--feature"><p class="side-label">現行版（公開中）</p><h1>${esc(fmValue(current, "title"))}</h1>${curHtml}</article>
<article class="article-shell article-shell--feature"><p class="side-label">新版（${nextCheck.template === "guide" ? "ガイドの型" : "速報の型"}・未公開）</p><h1>${esc(fmValue(next, "title"))}</h1>${nextHtml}</article></div>
</section>`);
  }
  const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>記事の型 並走比較</title><style>${css}
body{background:var(--bg,#fbf8f2);margin:0;padding:24px 16px}.wrap{max-width:1600px;margin:0 auto}
.run{margin:0 0 64px}.meta{font-size:14px}.metrics{border-collapse:collapse;margin:12px 0}.metrics th,.metrics td{border:1px solid #ccc;padding:4px 10px;text-align:left}
.issues-pair,.side{display:grid;grid-template-columns:1fr 1fr;gap:24px}.issues{font-size:13px}.issues .blk{color:#b42318}.issues .wrn{color:#8a5a00}
.side article{border:1px solid #ddd;border-radius:12px;padding:16px;max-height:1400px;overflow:auto;min-width:0}.side-label{font-weight:700;color:#0f766e}
.shadow-bubble{border-left:4px solid #0f766e;padding:6px 10px;background:rgba(15,118,110,.06)}.shadow-bubble strong{margin-right:8px}
.side img{max-width:100%;height:auto}@media(max-width:900px){.issues-pair,.side{grid-template-columns:1fr}}</style></head>
<body><div class="wrap"><h1>記事の型 並走比較</h1><p>作成 ${esc(jstStamp())}（日本時間）。${runs.length} 晩分。表示は近似プレビュー（部品をサイトと同じ見た目のHTMLに置き換えて描画）で、実際の公開ページとは細部が異なる。新版は公開していない。</p>
<nav><ul>${runs.map((r) => `<li><a href="#${esc(r.slug)}">${esc(r.name)}</a></li>`).join("")}</ul></nav>
${sections.join("\n") || "<p>まだ比較できる記事がない。</p>"}</div></body></html>`;
  const outDir = path.join(cfg.outputRoot, "report");
  fs.mkdirSync(outDir, { recursive: true });
  const out = path.join(outDir, "index.html");
  fs.writeFileSync(out, html, "utf8");
  fs.writeFileSync(path.join(outDir, "summary.json"), JSON.stringify(runs.map((r) => ({ run: r.name, slug: r.slug, template: r.template, blocking: r.blocking, warnings: r.warnings, reason: r.decision?.reason })), null, 2));
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  buildReportAsync().then((out) => console.log(`[shadow-report] ${out}`)).catch((err) => { console.error(err); process.exit(1); });
}
