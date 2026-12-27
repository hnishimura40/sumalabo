import test from "node:test";
import assert from "node:assert/strict";
import { visualReviewHints as hints } from "../../scripts/sumahon/article-visual-review.mjs";

const prose = "電話番号を変えずに契約を見直します。".repeat(32);
const section = "## 手順\n\n" + prose;
test("長い説明は節単位で改訂の候補にする", () => {
  const issues = hints(section + "\n## 料金\n" + prose + "\n<ComparisonBars />");
  assert.equal(issues.length, 1);
  assert.match(issues[0], /手順.*図/);
  assert.deepEqual(hints("## 短いお知らせ\n受付は月曜日からです。"), []);
  assert.deepEqual(hints("## 出典\n" + prose), []);
});
test("図表や指定済みのスライドを重ねない", () => {
  for (const visual of ['<IllustratedSteps />','<DecisionFlow />','<Timeline>日程</Timeline>',
    '<figure><img src="/example.webp" /></figure>', '<NumCards />', '<ComparisonTable />',
    '<section class="article-slide-section"><picture /></section>', '![日程](/a.webp)', '|機種|金額|']) {
    assert.deepEqual(hints(section + "\n\n" + visual), [], visual);
  }
});
test("コードや専用テンプレートには適用しない", () => {
  const fence = "\x60\x60\x60";
  assert.deepEqual(hints("## 使い方\n"+fence+"text\n"+prose+"\n"+fence), []);
  assert.deepEqual(hints("---\ndescription: "+prose+"\n---\n## 変更点\n短い。"), []);
  assert.deepEqual(hints("<AiArticleV2 />\n"+section), []);
  assert.deepEqual(hints('<div data-renewal-kind="comparison:prices">\n'+section), []);
  assert.equal(hints(section + '\n{/* <ComparisonBars /> */}').length, 1);
});
