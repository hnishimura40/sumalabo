import assert from "node:assert/strict";
import test from "node:test";
import { preserveJapaneseWords } from "../../src/lib/japanese-article-wrap.ts";

test("article headings keep short quoted product names in one wrapping unit", () => {
  const title = "ChatGPT Plusに「Dots」　画面を閉じたあとも何を任せられる？";
  const markup = preserveJapaneseWords('<div class="article-heading"><h1>' + title + '</h1></div>', true);
  assert.match(markup, /<span class="article-reading-unit">「Dots」<\/span>/u);
  assert.equal(markup.replace(/<[^>]+>/gu, ""), title);
});

test("series labels keep their separator on the same line", () => {
  for (const label of ["前編｜", "後編｜"]) {
    const markup = preserveJapaneseWords(`<h3><span class="title-phrase">${label}</span>AI時代の脅威</h3>`);
    assert.ok(markup.includes(`<span class="article-reading-unit">${label}</span>`));
  }
});

function renderGuide(tag, text) {
  const element = `<${tag}>${text}</${tag}>`;
  // A standalone td would be dropped by the HTML parser before wrapping.
  const content = tag === "td" ? `<table><tr>${element}</tr></table>` : element;
  const markup = preserveJapaneseWords(
    `<article class="reading-guide"><div class="article-content">${content}</div></article>`, true
  );
  assert.equal(markup.replace(/<[^>]+>/gu, ""), text);
  return markup;
}

test("AI guide disclosures keep action names and terms intact", () => {
  const summary = renderGuide("summary", "通知・定期実行・アプリ連携の利用条件と依頼文");
  for (const word of ["定期実行", "アプリ連携", "利用条件", "依頼文"]) assert.ok(summary.includes(word), word);
});

test("guide headings offer breaks between phrases and keep questions together", () => {
  const markup = renderGuide("h2", "料金を見直す前に、請求額と使用量を確認しよう");
  assert.ok(markup.includes("前に、<wbr>請求額と使用量を<wbr>確認しよう"));
  assert.ok(renderGuide("h3", "返却しないとどうなりますか？").includes("どうなりますか？"));
});

test("guide prose and offer details keep terms, quantities and units intact", () => {
  for (const tag of ["p", "dd", "td", "summary"]) {
    const markup = renderGuide(tag, "3万円台のスマホ、端末補償と通信費（1世帯あたり月平均）。料金は3,850円相当。比べてください。");
    for (const term of ["3万円台", "スマホ", "端末補償", "通信費", "（1世帯あたり", "月平均）", "3,850円相当。", "ください。"]) {
      assert.ok(markup.includes(term), term);
    }
  }
});

test("guide wrapping leaves links, code and unrelated definitions intact", () => {
  const source = '<dd><a href="#fees">請求額</a><code>端末補償</code></dd>';
  const markup = preserveJapaneseWords('<article class="article-shell--campaign-guide"><div class="article-content">' + source + '</div></article>', true);
  assert.ok(markup.includes('<a href="#fees"><span class="article-reading-text">請求額</span></a><code>端末補償</code>'));
  assert.ok(preserveJapaneseWords('<div class="article-content">' + source + '</div>', true).includes(source));
});

test("short guide quotes and monthly charges stay together without locking a long sentence", () => {
  for (const tag of ["p", "dd", "td", "li"]) {
    const markup = renderGuide(tag, "請求書の「回線料金」を見て、月額料金と手数料を確認してください。");
    for (const term of ["「回線料金」", "月額料金"]) {
      assert.ok(markup.split('<span class="article-reading-unit">').slice(1)
        .some(part => part.split("</span>")[0].includes(term)));
    }
  }
  assert.ok(renderGuide("p", "すまラボの詳しい解説").includes("すまラボ"));
  assert.match(renderGuide("p", "「契約した後も店舗で相談できますか」"), /<wbr>/u);
});

test("guide FAQ answers keep time, verification and application terms intact", () => {
  const answer = renderGuide("p", "生活圏と利用時間に合うかを確認します。申し込み画面で予約番号と本人確認書類を確認します。");
  for (const term of ["利用時間に", "確認します。", "申し込み画面で", "予約番号と", "本人確認書類を"]) {
    assert.ok(answer.includes(term), term);
  }
  assert.ok(answer.includes("<wbr>確認します。"));
  const switching = renderGuide("p", "楽天モバイルの生活圏と混雑時間帯を確認します。予約番号なしで進められます。");
  for (const term of ["楽天モバイル", "生活圏", "混雑時間帯", "予約番号なし", "進められます。"]) {
    assert.ok(switching.includes(term), term);
  }
});

test("guide steps and table labels do not split hyphenated names", () => {
  const steps = renderGuide("li", "SIMカードは同封の案内どおり装着し、eSIMはWi-Fiが使える場所で追加します。");
  assert.match(steps, /<wbr><span class="article-reading-unit">Wi-Fiが<\/span><wbr>使える/u);
  for (const name of ["Wi-Fi", "Wi‑Fi", "USB-C", "USB-A", "USB-C1", "Type-C", "U-NEXT", "So-net"]) {
    assert.ok(renderGuide("td", name).includes('<span class="article-reading-unit">' + name + '</span>'));
  }
  const contact = renderGuide("li", "乗り換え先の初期設定・問い合わせ窓口を確認してください。");
  assert.ok(contact.includes("問い合わせ窓口を<wbr>確認"));
  assert.ok(renderGuide("li", "総務省統計局「2025年 家計消費状況調査の概要」").includes("家計消費状況調査の概要」"));
});

test("staple guides keep navigation and headline terms together", () => {
  const html = preserveJapaneseWords('<article class="staple-guide"><div class="article-content"><p>注意点と回収対象を比較しやすく。My Y!mobileで二段階認証を確認します。</p></div><span class="same-category__name">無料のスマホ</span><a class="article-navigation-card">初心者向けの充電池</a></article>', true);
  for (const term of ["注意点", "回収対象", "比較しやすく", "My Y!mobile", "二段階認証", "確認します。", "無料", "スマホ", "初心者", "充電池"]) {
    assert.ok(html.includes(term), term);
  }
  const card = preserveJapaneseWords('<a class="staple-card"><h3>乗り換え時のスマホ端末価格を比較</h3></a>');
  assert.ok(card.includes("スマホ"));
});

test("compact guide tables keep their original values, links and column labels", () => {
  const table = '<table><thead><tr><th>会社</th><th>モデル</th><th>料金</th></tr></thead><tbody><tr><td>OpenAI</td><td><a href="#details">ChatGPT</a></td><td>10ドル</td></tr></tbody></table>';
  const render = t => preserveJapaneseWords('<article class="staple-guide staple-text-tables"><div class="article-content">' + t + '</div></article>', true);
  const result = render(table);
  assert.match(result, /data-stack/);
  assert.ok(result.includes('data-field="モデル"'));
  assert.ok(result.includes('<a href="#details">ChatGPT</a>'));
  assert.equal(result.replace(/<[^>]+>/gu, ""), table.replace(/<[^>]+>/gu, ""));
  assert.ok(!render(table.replace("<td>", '<td colspan="2">')).includes("data-stack"));
  assert.ok(!render(table.replace("<table>", '<table class="campaign-table">')).includes("data-stack"));
  assert.ok(!render(table.replace("<th>料金</th>", "").replace("<td>10ドル</td>", "")).includes("data-stack"));
});

test("mobile comparison pages preserve dates, amounts, phone specs and plan names", () => {
  const samples = ["2026年12月15日", "21:59", "1万2千円", "6.3インチ", "1,980円", "物理SIM", "楽天ポイント", "故障時負担金", "塗装はがれ", "不具合があれば", "なりうる", "査定ランク", "特典対象外"];
  const text = samples.join("、") + "。";
  const markup = preserveJapaneseWords('<article class="article-shell--comparison reading-guide"><div class="article-content"><p>' + text + '</p></div></article>', true);
  assert.equal(markup.replace(/<[^>]+>/gu, ""), text);
  for (const sample of samples) assert.ok(markup.includes(sample), sample);
  assert.ok(markup.includes("<wbr>"));
});

test("mobile plan notes have phrase boundaries only in the comparison shell", () => {
  const note = '<span class="sim-note">国内通話は1回10分まで。月4,048円です。</span>';
  const render = classes => preserveJapaneseWords('<article class="' + classes + '"><div class="article-content">' + note + '</div></article>', true);
  assert.ok(render("reading-guide").includes(note));
  const mobile = render("reading-guide article-shell--comparison");
  assert.ok(mobile.includes("国内通話"));
  assert.ok(mobile.includes("月4,048円"));
  assert.ok(mobile.includes("<wbr>"));
});
