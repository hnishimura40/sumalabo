import assert from "node:assert/strict";
import { readFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import ts from "typescript";
import { checkSlidePreview } from "../../scripts/sumahon/slide-browser-qa.mjs";

test("speaker icons follow the first slide into the text column only on desktop", async t => {
  const root = mkdtempSync(path.join(os.tmpdir(), "sumalabo-portrait-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(path.join(root, "dist"));
  const source = readFileSync(new URL("../../src/lib/article-portrait-layout.ts", import.meta.url), "utf8");
  const css = readFileSync(new URL("../../src/styles/article-portrait-layout.css", import.meta.url), "utf8");
  const script = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText;
  const bubble = '<div class="talk"><img class="face" width="46" height="46" alt="顔" /><div class="bubble">セリフ</div></div>';
  const html = `<!doctype html><meta charset="utf-8"><style>img{max-width:100%;height:auto}figure{margin:0}${css}</style>
    <article class="article-content"><h2>見出し</h2><p>本文</p>
    <section class="article-slide-section"><p class="slide-intro">説明</p>
    <figure class="article-slide-figure"><img width="1280" height="1600" role="button" class="lightbox-target" alt="図1" /></figure></section>
    ${bubble}${bubble}<h2>次の章</h2></article><div id="article-lightbox" hidden></div>
    <script type="module">${script}
    initArticlePortraitLayout(document.querySelector(".article-content"));</script>`;
  const run = html => checkSlidePreview({ root, slug: "test-slide", slides: [{ src: "slide01.webp", wide: false, talks: 2 }], html });
  assert.deepEqual(await run(html), []);
  const broken = await run(html.replaceAll('class="talk"', 'class="talk article-wide-block"'));
  assert.deepEqual(broken.filter(msg => msg.includes("会話")).map(msg => msg.split(" ")[0]), ["1280px", "1024px"]);
});
