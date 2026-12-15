import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { verifyNightTableTheme } from "../../scripts/automation/phase-a-outer-publish.mjs";
import { checkBuiltArticleTables } from "../../scripts/sumahon/table-theme-browser-qa.mjs";

const SLUG = "202612-test-table";
const TABLE = '<details><summary>More</summary><table><tr><th>Column</th><td><strong>Link and note</strong></td></tr></table></details>';

function fixture(t) {
  const root = mkdtempSync(path.join(tmpdir(), "sumalabo-table-browser-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const dist = path.join(root, "dist");
  const articleDir = path.join(dist, "articles", SLUG);
  const logs = path.join(root, "logs", "article");
  mkdirSync(articleDir, { recursive: true });
  mkdirSync(logs, { recursive: true });
  const handoff = path.join(logs, SLUG + ".publish-handoff.json");
  const report = path.join(logs, SLUG + ".table-theme-browser.json");
  writeFileSync(handoff, JSON.stringify({
    schemaVersion: 1, slug: SLUG, status: "ready", branch: "preview/" + SLUG,
    paths: [
      "content/articles/" + SLUG + ".mdx",
      "public/images/articles/" + SLUG,
      "public/images/thumbnails/" + SLUG + ".webp",
      "drafts/refinement/" + SLUG,
    ],
  }));
  const css = path.join(dist, "table.css");
  writeFileSync(css, "body{background:#fff;color:#000}.dark body{background:#101721;color:#e7eaf0}");
  const page = (content) => writeFileSync(path.join(articleDir, "index.html"), `<!doctype html><meta charset="utf-8">
    <link rel="stylesheet" href="/table.css">
    <button id="theme-toggle">Theme</button>
    <script>document.querySelector("#theme-toggle").onclick=()=>document.documentElement.classList.toggle("dark")</script>
    <article class="article-shell"><div class="article-content">${content}</div></article>`);
  return { root, handoff, report, css, page };
}

test("passes readable table fills and text colors in all four browser modes", async t => {
  const { root, page } = fixture(t);
  page(TABLE.replace("<th>", '<th style="background:#184975;color:#fff">')
    .replace("<td>", '<td style="background:#e3f1ed;color:#164c3d">'));
  const result = await checkBuiltArticleTables({ root, slug: SLUG });
  assert.equal(result.ok, true, JSON.stringify(result));
  assert.deepEqual(result.checks.map(({ width, theme }) => [width, theme]), [
    [1280, "light"], [1280, "dark"], [390, "light"], [390, "dark"],
  ]);
  assert.ok(result.checks.every(check => check.tables[0].minContrast > 4.5));
});

test("the outer publisher records a failed handoff for poor contrast and overflow", async t => {
  const { root, page, css, handoff, report } = fixture(t);
  page(TABLE);
  const goodCss = readFileSync(css, "utf8");
  writeFileSync(css, goodCss + ".dark td{background:#111;color:#151515}@media(max-width:500px){table{width:700px}}");
  await assert.rejects(verifyNightTableTheme(SLUG, root), /table_theme_browser_preview_failed/);
  const log = JSON.parse(readFileSync(report, "utf8"));
  assert.equal(log.status, "failed");
  const darkPhone = log.checks.find(({ width, theme }) => width === 390 && theme === "dark");
  const findings = darkPhone.findings.map(({ check }) => check);
  assert.ok(findings.includes("text_contrast"));
  assert.ok(findings.includes("document_overflow"));
  const result = JSON.parse(readFileSync(handoff, "utf8"));
  assert.equal(result.status, "failed");
  assert.deepEqual(result.failedChecks, ["table_theme_browser_preview"]);
});

test("table markup in code examples does not need Chromium", async t => {
  const { root, page } = fixture(t);
  page('<p>No table</p><pre><code>&lt;table&gt;</code></pre><!-- <table></table> -->');
  const result = await checkBuiltArticleTables({ root, slug: SLUG });
  assert.equal(result.status, "no_tables");
  assert.equal(result.ok, true);
});

test("evergreen guide slugs are valid but paths are not", async t => {
  const { root } = fixture(t);
  const slug = "what-is-ai-smartphone";
  const dir = path.join(root, "dist", "articles", slug);
  mkdirSync(dir);
  writeFileSync(path.join(dir, "index.html"), "<p>Guide</p>");
  assert.equal((await checkBuiltArticleTables({ root, slug })).status, "no_tables");
  for (const invalid of ["../other", "a/b", "a\\b", "a..b", "a?query", "", null]) {
    await assert.rejects(checkBuiltArticleTables({ root, slug: invalid }), /invalid_slug/);
  }
});

test("opens the full price table and distinguishes reader labels from clipped data", async t => {
  const {root,page} = fixture(t);
  const clip = 'style="position:absolute;clip-path:inset(50%);overflow:hidden;width:1px;height:1px"';
  const content = `<div class="gr-switch"><button aria-pressed="false"
    onclick="document.querySelector('table').hidden=false">全項目</button></div>
    <table hidden class="mnp-table"><caption ${clip}>端末価格</caption><thead ${clip}>
    <tr><th>会社</th><th>価格</th></tr></thead><tbody><tr><th>会社A</th><td>12,345円</td></tr></tbody></table>`;
  page(content);
  const result = await checkBuiltArticleTables({ root,slug:SLUG });
  assert.equal(result.ok,true,JSON.stringify(result));
  assert.ok(result.checks.every(c=>c.tables[0].readerLabels.join(",")==="caption,thead" && c.tables[0].textRuns===2));
  page(content.replace("<td>",`<td ${clip}>`));
  const clipped = await checkBuiltArticleTables({ root,slug:SLUG });
  assert.ok(clipped.checks.every(c=>c.findings.some(f=>f.check==="clipped_table_text" && f.text==="12,345円")));
});

test("responsive cards must match every row, have visible labels and pass contrast", async t => {
  const {root,page} = fixture(t);
  const content = `<p>査定の比較</p><div class="cmp-wrap--responsive">
    <table hidden><thead><tr><th>項目</th><th>会社A</th></tr></thead>
    <tbody><tr><td>返却</td><td>23カ月</td></tr></tbody></table>
    <div class="cmp-responsive-cards" data-cmp-view="cards"><div class="cmp-card">
      <div class="cc-title">返却</div><dl><dt>会社A</dt><dd>23カ月</dd></dl>
    </div></div></div>`;
  page(content);
  const result = await checkBuiltArticleTables({ root,slug:SLUG });
  assert.equal(result.ok,true,JSON.stringify(result));
  assert.ok(result.checks.every(c=>c.tables[0].view==="cards" && c.tables[0].textRuns===3));
  page(content.replace("<dd>23","<dd style='background:#111;color:#151515'>24"));
  const bad = await checkBuiltArticleTables({ root,slug:SLUG });
  for(const c of bad.checks) {
    assert.ok(c.findings.some(f=>f.check==="card_content"));
    assert.ok(c.findings.some(f=>f.check==="text_contrast"));
  }
  page(content.replace('class="cmp-responsive-cards"', 'hidden class="cmp-responsive-cards"'));
  const hidden = await checkBuiltArticleTables({ root,slug:SLUG });
  assert.ok(hidden.checks.every(c=>c.findings.some(f=>f.check==="unmeasured_tables")));
});
