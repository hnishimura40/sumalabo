import { mobilePhrases } from "./mobile-guide-wrap.ts";
import { defaultTreeAdapter as tree, html, parseFragment, serialize, type DefaultTreeAdapterTypes } from "parse5";

type Parent = DefaultTreeAdapterTypes.ParentNode;
type Element = DefaultTreeAdapterTypes.Element;
type Child = DefaultTreeAdapterTypes.ChildNode;

const words = new Intl.Segmenter("ja", { granularity: "word" });
const japanese = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
const englishNames = /Nano Banana \d+|Claude Code|GitHub Pages|Windows 11|HTTP 200|sf 0\.10\.0|Traffic stats|Page enhancements/u;
// Longer phrases come first so shorter alternatives cannot split them.
const articleTerms = [
  "知っておくこと[①②③]", "Windowsで(?=再公開が止まったら)", "再公開が止まったら", "止める設定", "公開の手順",
  "Spacefastに(?=公開する方法)", "公開する方法｜?", "更新と切り戻しまで", "再公開", "画面サイズ", "閲覧計測", "設定ファイル", "ファイル権限", "公開範囲",
  "の?新しい脅威", "切り戻し", "サインイン", "依頼文", "プライバシー", "無料プラン", "静的HTML",
  "読み込み", "管理画面", "検索エンジン", "検索結果", "実行結果", "定期実行", "アプリ連携", "利用条件",
  "独自ドメイン", "個人情報", "更新履歴", "[前後]編｜",
  "スペースファスト", "旅行のしおり",
].join("|");
const quotedProductName = /「[A-Za-z][A-Za-z0-9 .+&/-]{0,19}」/u;
const estimatedYen = /（約\d[\d,.]*円）/u;
const quantities = /\d+(?:,\d{3})*(?:\.\d+)?(?:時間(?:\d+分)?|分(?:\d+秒)?|秒|日(?:間|以内)?|年|ドル|円|ページ|人|回)/u;
const endings = /されました|しました|できます|できました|ませんでした|してください|しています|したら|されています/u;
const fixedPhrases = new RegExp([englishNames.source, articleTerms, quotedProductName.source, estimatedYen.source, quantities.source, endings.source].join("|"), "gu");
const opening = /[（「『【〈《〔(]$/u;
const closing = /^[、。！？％：・…）」』】〉》〕,.;:!?)]/u;
const suffix = /^(?:[はがをにへでとのもや]|です|ます|でも)$/u;
const singleKanji = /^\p{Script=Han}$/u;
const kanaEnding = /^\p{Script=Hiragana}{1,4}$/u;

const textTags = new Set(["h1", "h2", "h3", "h4", "p", "li", "figcaption", "th", "td", "summary", "pre"]);
const excludedTags = new Set(["script", "style", "svg", "textarea", "template", "button", "ruby", "astro-island"]);
const articleRegions = new Set([
  "article-heading", "feature-takeaway", "article-toc", "article-content",
  "comparison-intro", "ad-disclosure", "assistant-jumps",
]);

function hasClass(element: Element, name: string) {
  return element.attrs.find(attr => attr.name === "class")?.value.split(/\s+/u).includes(name) ?? false;
}

// ICU may split compounds (スマ / ホ, 請求 / 額). Keep these phrases together,
// but let the browser choose between phrases for each viewport and font size.
// Keep short Japanese quotes with their brackets even when WebKit falls
// back to character wrapping. Leave longer quotations free to reflow.
const shortQuote = /「[^「」\s]{1,6}」/u;
// ICU separates the hyphen from both sides. Keep short labels intact even
// when a browser also offers its own line break after a hyphen.
const guideLabel = /\b(?:Wi[-‐‑]Fi|USB[-‐‑][AC]\d?|Type[-‐‑]C|U-NEXT|So-net)\b/iu;
const guideNames = /(?:My )?Y!mobile|UQ mobile|USB PD|ChatGPT Work|Claude Duet|Google|OpenAI|ChatGPT|Anthropic|OpenClaw|Perplexity|GitHub|Gemini|Android|iPhone|Claude|Windows|YouTube|Microsoft|Copilot|Spacefast|Apple|SoftBank/iu;
const guidePhrases = [
  new RegExp(guideNames.source, "giu"),
  /比較しやすく|分かりやすく|取りやすい|押さえれば|販売先|未確定|二段階認証|注意点|回収対象|充電池|充電器|初心者|無料|有料|広告|更新日|価格比較|端末価格|確認します|[0-9.,]+ドル/gu,
  new RegExp(guideLabel.source, "giu"),
  /生活圏|利用時間|混雑時間帯|本人確認書類|契約者名義|支払い名義|口座振替|有料サポート|対応店舗|アプリ更新/gu,
  /楽天モバイル|MNPワンストップ|(?:MNP)?予約番号(?:なし)?|MNP手続き|申し込み画面|乗り換え元|SIMのみ|「初めてお申し込み」/gu,
  /(?:確認|判断|取得)します|判断せず|利用できます|進められます|不足しやすい/gu,
  /旧回線|再ログイン|回線切替|SIMカード|モバイル通信|つながらない|乗り換え先|初期設定|問い合わせ窓口|調査の概要/gu,
  new RegExp(shortQuote.source, "gu"),
  /(?:中古|格安|3万円台)?スマホ(?:選び|価格)?|スマートフォン|携帯(?:電話|会社|料金)|格安SIM|初心者向け|すまラボ|らぼまる|ひまり/gu,
  /モバイルバッテリー|おすすめ比較|ノートPC|Webサイト|Googleサイト|OS選び|日本語対応|カード情報|安全重視|予算選び/gu,
  /請求額と使用量|請求[額書]|使用量|通信費|端末(?:補償|代)|通話使用料|通常料金|月額料金|料金割引|回線料金|インターネット代/gu,
  /契約方法|特典額|初期費用|手続き方法|確認ポイント|追加料金|支払い方法|対応端末|購入元|契約解除料|事務手数料|通話オプション|受取時期|対象条件|申込期限|料金プラン|受取方法|受取操作|有効期限|電話番号|連携し|申し込んだ/gu,
  /総務省統計局|家計消費状況調査|月平均|日本時間|見直す前に|見比べて|分かりにくい|受け取って|使い続け|使い回さず|使っていない/gu,
  /どこまで|どうなりますか|向いてい(?:ない|る)人|するまで|したい人?|すべきこと|してみる|みてください|ご覧ください|ください|ではなく|ありません|にくい|やすい|ませんか|ますか|ですか/gu,
  /[0-9０-９]+(?:,\d{3})*(?:\.\d+)?(?:万円台?|円(?:相当|分)?|世帯(?:あたり)?|カ月(?:後|間)?|か月|日(?:間|以内)?|年(?:間)?|社|台|件|枠|候補|つ目|回線|段階|ポイント|[GMT]B|mAh|W|Mbps)/gu,
  /\d{4}\/\d{1,2}\/\d{1,2}|\d{1,2}:\d{2}:\d{2}/gu,
];

function joinsGuideWord(previous: string, segment: string) {
  if (previous.length > 10 || !/[\p{L}\p{N}ー）」』]$/u.test(previous)) return false;
  if (/^(?:は|が|を|に|へ|で|と|の|も|や|な|から|まで|など|なら|です|ます|か|て|たい|ない|する|しよう|できる|ください)$/u.test(segment)) return true;
  if (/^\p{Script=Katakana}/u.test(segment) && /[\p{Script=Katakana}ー]$/u.test(previous)) return true;
  return /^\p{Script=Han}+$/u.test(previous) && /^[額量料費先日後前中時者用版台年月数別性法局省]$/u.test(segment);
}

function groupWords(text: string, compact: boolean, guide: boolean, mobile: boolean) {
  const patterns = guide ? [fixedPhrases, ...guidePhrases, ...(mobile ? mobilePhrases : [])] : [fixedPhrases];
  const fixed = patterns.flatMap(re => [...text.matchAll(re)]).map(match => ({
    start: match.index,
    end: match.index + match[0].length,
  }));
  const groups: string[] = [];
  for (const { segment, index } of words.segment(text)) {
    const previous = groups.at(-1);
    if (!previous) {
      groups.push(segment);
      continue;
    }
    const joinsEnding = compact && ((suffix.test(segment) && /[\p{L}\p{N}]$/u.test(previous))
      || (singleKanji.test(previous) && kanaEnding.test(segment)));
    if (joinsEnding || (guide && joinsGuideWord(previous, segment)) || fixed.some(phrase => phrase.start < index && index < phrase.end)
      || opening.test(previous) || (closing.test(segment) && !/\s$/u.test(previous))) {
      groups[groups.length - 1] += segment;
    } else {
      groups.push(segment);
    }
  }
  return groups;
}

// Use the existing column headings for the narrow-screen view. Leave
// multi-row headers, merged cells and interactive comparison tables alone.
function labelTextTable(table: Element) {
  const elements = (e: Element) => e.childNodes.filter(tree.isElementNode);
  const head = elements(table).find(e => e.tagName === "thead");
  const bodies = elements(table).filter(e => e.tagName === "tbody");
  if (!head || elements(head).length !== 1 || !bodies.length) return;
  const headers = elements(elements(head)[0]);
  const rows = bodies.flatMap(elements);
  const merged = (e: Element) => e.attrs.some(a => a.name === "colspan" || a.name === "rowspan");
  if (headers.length < 3 || headers.some(e => e.tagName !== "th" || merged(e)) ||
      rows.some(row => elements(row).length !== headers.length || elements(row).some(e => e.tagName !== "td" || merged(e)))) return;
  const plain = (e: Child): string => tree.isTextNode(e) ? e.value :
    tree.isElementNode(e) ? e.childNodes.map(plain).join("") : "";
  const labels = headers.map(e => plain(e).trim());
  if (labels.some(label => !label)) return;
  table.attrs.push({ name: "data-stack", value: "" });
  for (const row of rows) {
    elements(row).forEach((cell, index) => {
      cell.attrs.push({ name: "data-field", value: labels[index] });
      const value = tree.createElement("span", html.NS.HTML, [{ name: "class", value: "field-value" }]);
      for (const node of [...cell.childNodes]) {
        tree.detachNode(node);
        tree.appendChild(value, node);
      }
      tree.appendChild(cell, value);
    });
  }
}

function wrapChildren(parent: Parent, compact: boolean, inRegion = !compact, inText = false, prompt = false, guide = false, textTables = false, mobile = false) {
  for (const child of [...parent.childNodes]) {
    if (tree.isTextNode(child) && inRegion && inText && (japanese.test(child.value) || englishNames.test(child.value) || (guide && guideLabel.test(child.value)))) {
      const groups = groupWords(child.value, compact, guide, mobile);
      // Keep each original text node as a single inline box, including in flex layouts.
      const wrapper = compact ? tree.createElement("span", html.NS.HTML, [{ name: "class", value: "article-reading-text" }]) : undefined;
      const insert = (node: Child) => wrapper ? tree.appendChild(wrapper, node) : tree.insertBefore(parent, node, child);
      for (const [index, group] of groups.entries()) {
        if (index > 0 && /\S$/u.test(groups[index - 1]) && /^\S/u.test(group)) {
          insert(tree.createElement("wbr", html.NS.HTML, []));
        }
        const text = tree.createTextNode(group);
        const protectedGroup = compact
          ? /\S\s+\S/u.test(group) || estimatedYen.test(group) || quotedProductName.test(group)
            || (guide && (guideLabel.test(group) || shortQuote.test(group) || group.includes("月額料金")))
          : japanese.test(group) || englishNames.test(group) || (guide && guideLabel.test(group));
        if (protectedGroup) {
          const unit = tree.createElement("span", html.NS.HTML, [{ name: "class", value: "article-reading-unit" }]);
          tree.appendChild(unit, text);
          insert(unit);
        } else {
          insert(text);
        }
      }
      if (wrapper) tree.insertBefore(parent, wrapper, child);
      tree.detachNode(child);
      continue;
    }
    if (!tree.isElementNode(child) || excludedTags.has(child.tagName) || hasClass(child, "spacefast-phrase")) continue;
    if (compact && hasClass(child, "feature-title-phrase")) continue;
    const isPrompt = prompt || hasClass(child, "copyable-prompt");
    if ((child.tagName === "pre" || child.tagName === "code") && !isPrompt) continue;

    // Section headings use flex for the chapter marker. Their text is one flex item.
    if (!compact && child.tagName === "h2" && tree.isElementNode(parent) && hasClass(parent, "feature-section")) {
      const textContainer = tree.createElement("span", html.NS.HTML, []);
      for (const node of [...child.childNodes]) {
        tree.detachNode(node);
        tree.appendChild(textContainer, node);
      }
      tree.appendChild(child, textContainer);
    }
    const inGuide = guide || hasClass(child, "staple-guide") || hasClass(child, "staple-card") || hasClass(child, "reading-guide") || hasClass(child, "article-shell--campaign-guide");
    const inMobile = mobile || hasClass(child,"article-shell--comparison");
    const guideText = inGuide && (["dt", "dd", "caption"].includes(child.tagName) ||
      (inMobile && (hasClass(child,"sim-note") || hasClass(child,"campaign-offer-title") ||
        child.attrs.some(a=>a.name==="data-sim-support" || a.name==="data-sim-fee"))));
    const navigationText = inGuide && (hasClass(child, "same-category__name") || hasClass(child, "article-navigation-card"));
    const childRegion = inRegion || navigationText || (inGuide && (child.tagName === "figcaption" || hasClass(child, "article-ai-note")))
      || child.attrs.find(attr => attr.name === "class")?.value.split(/\s+/u).some(name => articleRegions.has(name)) === true;
    wrapChildren(child, compact, childRegion, inText || guideText || navigationText || textTags.has(child.tagName) || hasClass(child, "note")
      || hasClass(child, "prompt-toolbar"), isPrompt, inGuide, textTables || hasClass(child, "staple-text-tables"), inMobile);
    if (textTables && child.tagName === "table" && !child.attrs.length) labelTextTable(child);
  }
}

export function preserveJapaneseWords(markup: string, prose = false) {
  const fragment = parseFragment(markup);
  wrapChildren(fragment, prose);
  return serialize(fragment);
}
