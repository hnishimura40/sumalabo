import { defaultTreeAdapter as tree, html, parseFragment, serialize, type DefaultTreeAdapterTypes } from "parse5";

type Parent = DefaultTreeAdapterTypes.ParentNode;
type Element = DefaultTreeAdapterTypes.Element;
type Child = DefaultTreeAdapterTypes.ChildNode;

const words = new Intl.Segmenter("ja", { granularity: "word" });
const japanese = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
const englishNames = /Claude Code|GitHub Pages|Windows 11|HTTP 200|sf 0\.10\.0|Traffic stats|Page enhancements/u;
// Longer phrases come first so shorter alternatives cannot split them.
const articleTerms = [
  "知っておくこと[①②③]", "Windowsで(?=再公開が止まったら)", "再公開が止まったら", "止める設定", "公開の手順",
  "Spacefastに(?=公開する方法)", "公開する方法｜?", "更新と切り戻しまで", "再公開", "画面サイズ", "閲覧計測", "設定ファイル", "ファイル権限", "公開範囲",
  "の?新しい脅威", "切り戻し", "サインイン", "依頼文", "プライバシー", "無料プラン", "静的HTML",
  "読み込み", "管理画面", "検索エンジン", "検索結果", "実行結果", "独自ドメイン", "個人情報", "更新履歴",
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

function groupWords(text: string, compact: boolean) {
  const fixed = [...text.matchAll(fixedPhrases)].map(match => ({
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
    if (joinsEnding || fixed.some(phrase => phrase.start < index && index < phrase.end)
      || opening.test(previous) || (closing.test(segment) && !/\s$/u.test(previous))) {
      groups[groups.length - 1] += segment;
    } else {
      groups.push(segment);
    }
  }
  return groups;
}

function wrapChildren(parent: Parent, compact: boolean, inRegion = !compact, inText = false, prompt = false) {
  for (const child of [...parent.childNodes]) {
    if (tree.isTextNode(child) && inRegion && inText && (japanese.test(child.value) || englishNames.test(child.value))) {
      const groups = groupWords(child.value, compact);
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
          : japanese.test(group) || englishNames.test(group);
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
    const childRegion = inRegion || child.attrs.find(attr => attr.name === "class")?.value.split(/\s+/u).some(name => articleRegions.has(name)) === true;
    wrapChildren(child, compact, childRegion, inText || textTags.has(child.tagName) || hasClass(child, "note")
      || hasClass(child, "prompt-toolbar"), isPrompt);
  }
}

export function preserveJapaneseWords(markup: string, prose = false) {
  const fragment = parseFragment(markup);
  wrapChildren(fragment, prose);
  return serialize(fragment);
}
