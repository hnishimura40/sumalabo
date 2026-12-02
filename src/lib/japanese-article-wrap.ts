import { defaultTreeAdapter as tree, html, parseFragment, serialize, type DefaultTreeAdapterTypes } from "parse5";

type Parent = DefaultTreeAdapterTypes.ParentNode;
type Element = DefaultTreeAdapterTypes.Element;

const words = new Intl.Segmenter("ja", { granularity: "word" });
const japanese = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
const englishNames = /Claude Code|GitHub Pages|Windows 11|HTTP 200|sf 0\.10\.0|Traffic stats|Page enhancements/u;
// Longer phrases come first so shorter alternatives cannot split them.
const articleTerms = [
  "知っておくこと[①②③]", "再公開が止まったら", "止める設定", "公開の手順",
  "再公開", "画面サイズ", "閲覧計測", "設定ファイル", "ファイル権限", "公開範囲",
  "切り戻し", "サインイン", "依頼文", "プライバシー", "無料プラン", "静的HTML",
  "読み込み", "管理画面", "検索エンジン", "検索結果", "実行結果", "独自ドメイン",
].join("|");
const quantities = /\d+(?:\.\d+)?(?:時間(?:\d+分)?|分(?:\d+秒)?|秒|日(?:間|以内)?|ドル|ページ|人|回)/u;
const endings = /されました|しました|できます|できました|ませんでした|してください|しています|したら|されています/u;
const fixedPhrases = new RegExp([englishNames.source, articleTerms, quantities.source, endings.source].join("|"), "gu");
const opening = /[（「『【〈《〔(]$/u;
const closing = /^[、。！？％：・…）」』】〉》〕,.;:!?)]/u;
const particle = /^[のがをはにでとへも]$/u;
const endsInWord = /[\p{Letter}\p{Number}]$/u;

const textTags = new Set(["h1", "h2", "h3", "h4", "p", "li", "figcaption", "th", "td", "summary", "pre"]);
const excludedTags = new Set(["script", "style", "svg", "textarea", "template", "button"]);

function hasClass(element: Element, name: string) {
  return element.attrs.find(attr => attr.name === "class")?.value.split(/\s+/u).includes(name) ?? false;
}

function groupWords(text: string) {
  const fixed = [...text.matchAll(fixedPhrases)].map(match => ({
    start: match.index,
    end: match.index + match[0].length,
  }));
  const groups: string[] = [];
  for (const { segment, index } of words.segment(text)) {
    const previous = groups.at(-1);
    if (previous && (fixed.some(phrase => phrase.start < index && index < phrase.end)
      || opening.test(previous) || (closing.test(segment) && !/\s$/u.test(previous))
      || (particle.test(segment) && endsInWord.test(previous)))) {
      groups[groups.length - 1] += segment;
    } else {
      groups.push(segment);
    }
  }
  return groups;
}

function wrapChildren(parent: Parent, prose = false, prompt = false) {
  for (const child of [...parent.childNodes]) {
    if (tree.isTextNode(child) && prose && (japanese.test(child.value) || englishNames.test(child.value))) {
      const groups = groupWords(child.value);
      for (const [index, group] of groups.entries()) {
        if (index > 0 && /\S$/u.test(groups[index - 1]) && /^\S/u.test(group)) {
          tree.insertBefore(parent, tree.createElement("wbr", html.NS.HTML, []), child);
        }
        const text = tree.createTextNode(group);
        if (japanese.test(group) || englishNames.test(group)) {
          const unit = tree.createElement("span", html.NS.HTML, [{ name: "class", value: "article-reading-unit" }]);
          tree.appendChild(unit, text);
          tree.insertBefore(parent, unit, child);
        } else {
          tree.insertBefore(parent, text, child);
        }
      }
      tree.detachNode(child);
      continue;
    }
    if (!tree.isElementNode(child) || excludedTags.has(child.tagName) || hasClass(child, "spacefast-phrase")) continue;
    const isPrompt = prompt || hasClass(child, "copyable-prompt");
    if ((child.tagName === "pre" || child.tagName === "code") && !isPrompt) continue;

    // Section headings use flex for the chapter marker. Their text is one flex item.
    if (child.tagName === "h2" && tree.isElementNode(parent) && hasClass(parent, "feature-section")) {
      const textContainer = tree.createElement("span", html.NS.HTML, []);
      for (const node of [...child.childNodes]) {
        tree.detachNode(node);
        tree.appendChild(textContainer, node);
      }
      tree.appendChild(child, textContainer);
    }
    wrapChildren(child, prose || textTags.has(child.tagName) || hasClass(child, "note")
      || hasClass(child, "prompt-toolbar"), isPrompt);
  }
}

export function preserveJapaneseWords(markup: string) {
  const fragment = parseFragment(markup);
  wrapChildren(fragment);
  return serialize(fragment);
}
