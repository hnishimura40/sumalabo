import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { checkArticle } from "../../scripts/qa/article-template-check.mjs";

const read = (p) => fs.readFileSync(new URL(p, import.meta.url), "utf8");
const codes = (r) => r.blocking.map((b) => b.code);
const sample = read("./fixtures/news-template-sample.mdx");

test("news sample passes without blocking", () => {
  const r = checkArticle(sample);
  assert.equal(r.template, "news");
  assert.deepEqual(codes(r), []);
});

test("guide model article (personal data leak protection) passes", () => {
  const r = checkArticle(read("../../content/articles/202611-personal-data-leak-protection.mdx"));
  assert.equal(r.template, "guide");
  assert.deepEqual(codes(r), []);
});

test("articles without a template are skipped", () => {
  const r = checkArticle(sample.replace(/^articleTemplate: "news"\r?\n/m, ""));
  assert.equal(r.skipped, "no_template");
});

test("news: missing summary, sections, official source and checked date are blocking", () => {
  const broken = sample
    .replace(/<SummaryPoints[\s\S]*?\/>/, "")
    .replace("## 何が起きた？", "## 背景")
    .replace("## 自分にどう影響する？", "## 補足")
    .replace("https://example.co.jp/news/20261130", "https://gigazine.net/news/x")
    .replace("2026年11月30日に確認した公表資料を基に作成。", "");
  const c = codes(checkArticle(broken));
  for (const code of ["summary_points", "section_what_happened", "section_impact", "official_sources", "checked_date"]) assert.ok(c.includes(code), code);
});

test("experience wording without handsOnEvidence is blocking", () => {
  const r = checkArticle(sample.replace("有料プランの人は、", "実際に使ってみたところ、有料プランの人は、"));
  assert.ok(codes(r).includes("untested_experience"));
  const ok = checkArticle(sample.replace("有料プランの人は、", "実際に使ってみたところ、有料プランの人は、").replace('updated: "2026-11-30"', 'updated: "2026-11-30"\nhandsOnEvidence: "logs/hands-on/sample.md"'));
  assert.ok(!codes(ok).includes("untested_experience"));
});

test("figures need captions and alt text", () => {
  const withFig = sample.replace("## 何が起きた？", '<figure class="article-slide-figure">\n  <img src="/x.webp" alt="" />\n</figure>\n\n## 何が起きた？');
  const c = codes(checkArticle(withFig, { publicDir: null }));
  assert.ok(c.includes("figure_caption") && c.includes("figure_alt"));
});

test("guide: first action, stages, figure and checklist are required", () => {
  const asGuide = checkArticle(sample, { template: "guide" });
  for (const code of ["first_action", "stages", "figures_missing", "checklist", "official_sources"]) assert.ok(codes(asGuide).includes(code), code);
});
