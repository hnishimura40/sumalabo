import test from "node:test";
import assert from "node:assert/strict";
import { isGooglebotNoindexArticle as blocked } from "../../src/lib/google-noindex.ts";
import { siteConfig } from "../../src/config/site.ts";
import { assistedInstruction, newState } from "../../scripts/automation/phase-a-orchestrator.mjs";

const news = { category: "ニュースをかみくだく" };
const originalFinding = "返却しない場合は旧プランの方が年間千円安くなります。";
const analysis = { ...news, newsCoverage: "analysis", originalFinding };
const result = { ...news, newsCoverage: "test", originalFinding, handsOnEvidence: "12月14日、契約画面の見積もりを記録" };
const source = "[料金表](https://example.org/prices)";
const body = originalFinding + "\n\n" + source;

test("未分類と速報は除外し、従来の許可とガイド、他カテゴリーは維持する", () => {
  assert.equal(blocked(news, body), true);
  assert.equal(blocked({ ...analysis, newsCoverage: "brief" }, body), true);
  assert.equal(blocked({ ...news, allowGoogleIndex: true }), false);
  assert.equal(blocked({ ...news, articleTemplate: "guide" }), false);
  assert.equal(blocked({ category: "やってみた・検証" }), false);
  assert.equal(blocked({ category: "通信費を下げる" }), false);
});

test("全体の設定を切れば速報も除外しない", () => {
  const previous = siteConfig.googlebotNoindexNews;
  try {
    siteConfig.googlebotNoindexNews = false;
    assert.equal(blocked(news), false);
  } finally {
    siteConfig.googlebotNoindexNews = previous;
  }
});

test("独自解説の結論と外部リンクが本文に残っている", () => {
  assert.equal(blocked({ ...analysis, articleTemplate: "news" }, body), false);
  assert.equal(blocked(analysis, `<p>${originalFinding}</p><a href="https://example.org/">公式</a>`), false);
  assert.equal(blocked(analysis, source), true);
  assert.equal(blocked({ ...analysis, originalFinding: " " }, body), true);
  assert.equal(blocked(analysis, `<img alt="${originalFinding}" />${source}`), true);
  for (const link of ["", "!" + source, `{/* ${source} */}`, "[関連記事](https://sumalabo.com/)", "[関連記事](https://www.sumalabo.com?ref=test)"]) {
    assert.equal(blocked(analysis, originalFinding + "\n" + link), true, link);
  }
});

test("自前の実測には記録と本文での結果の説明が必要", () => {
  assert.equal(blocked(result, originalFinding), false);
  assert.equal(blocked({ ...result, handsOnEvidence: " " }, body), true);
  assert.equal(blocked(result, source), true);
  assert.equal(blocked(news, body + "\n<YouTubeVideo />"), true);
});

test("自動レビューとMDXの組み立てで同じ基準を伝える", () => {
  const state = newState({ slug: "202612-check", theme: "新料金の負担" });
  const review = assistedInstruction(state, { name: "chatgpt_turn4_review" }, { nightRefinement: true });
  const mdx = assistedInstruction(state, { name: "write_mdx" });
  assert.match(review, /newsCoverage/);
  assert.match(mdx, /newsCoverage/);
  assert.match(mdx, /originalFinding/);
  assert.match(mdx, /handsOnEvidence/);
});
