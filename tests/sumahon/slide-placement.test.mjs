import assert from "node:assert/strict";
import test from "node:test";
import { checkSlidePlacement } from "../../scripts/sumahon/slide-placement.mjs";

const src = "/images/articles/test/slide01.webp";
const img = '<ExplainedFigure src="' + src + '" width={1280} height={1600} />';
const section = '<section class="article-slide-section">\n' + img + '\n</section>';
const body = '## 図の説明\n\n' + section;
const wide = body.replace("article-slide-section", "article-slide-section article-wide-block");
const errors = async (body, plan) => (await checkSlidePlacement({ body, plan })).errors;

test("six portrait slides, with two speaker bubbles after the first", async () => {
  const chat = '\n\n<CharacterBubble speaker="himari">あ</CharacterBubble>\n<CharacterBubble speaker="labo">い</CharacterBubble>';
  const six = Array.from({ length: 6 }, (_, i) => body.replace("slide01", "slide0" + (i + 1)) + (i ? "" : chat)).join("\n\n");
  const result = await checkSlidePlacement({ body: six });
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.slides.map(item => item.talks), [2,0,0,0,0,0]);
  assert.equal((await errors(six.replaceAll("article-slide-section", "article-slide-section article-wide-block"))).length, 6);
});

test("only planned comparison tables go wide, raw figure and component are both supported", async () => {
  const plan = "## slide01 説明\r\n- 表示：比較表\r\n## slide02\n- 表示: 通常";
  assert.deepEqual(await errors(wide, plan), []);
  assert.match((await errors(body, plan)).join(), /article-wide-block/);
  assert.match((await errors(wide)).join(), /article-wide-block/);
  const raw = '<figure class="article-slide-figure"><img src="' + src + '" width="1280" height="1600" /><figcaption>図1</figcaption></figure>';
  assert.deepEqual(await errors(body.replace(img, raw)), []);
  assert.match((await errors(wide.replace(img, raw))).join(), /article-wide-block/);
});

test("bad wrapper, heading, dimensions and misleading code examples", async () => {
  assert.match((await errors(section)).join(), /h2/);
  assert.match((await errors("## 見出し\n\n" + img)).join(), /section/);
  assert.match((await errors(body.replace("1600", "720"))).join(), /実寸/);
  assert.match((await errors(body.replace(img, img + "\n<CharacterBubble />"))).join(), /会話/);
  assert.deepEqual(await errors("~~~mdx\n" + wide + "\n~~~"), []);
  assert.deepEqual(await errors("## 写真\n\n<ExplainedFigure src=\"/images/articles/test/photo.webp\" portrait={false} />"), []);
});

test("article kit Section supports portrait layouts and Pair provides its own grid", async () => {
  assert.deepEqual(await errors("<Section>\n\n" + body + "\n\n</Section>"), []);
  assert.deepEqual(await errors("<Pair>\n" + img + "\n</Pair>"), []);
});
