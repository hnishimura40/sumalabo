import assert from "node:assert/strict";
import test from "node:test";
import { preserveJapaneseWords } from "../../src/lib/japanese-article-wrap.ts";

test("article headings keep short quoted product names in one wrapping unit", () => {
  const title = "ChatGPT Plusに「Dots」　画面を閉じたあとも何を任せられる？";
  const markup = preserveJapaneseWords('<div class="article-heading"><h1>' + title + '</h1></div>', true);
  assert.match(markup, /<span class="article-reading-unit">「Dots」<\/span>/u);
  assert.equal(markup.replace(/<[^>]+>/gu, ""), title);
});
