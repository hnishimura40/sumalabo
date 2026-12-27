import { visibleArticleText } from "./plain-language-policy.mjs";

// A review hint for the author, never a publication requirement. Inspect MDX
// only, since the numbered slide plan may still be separate at the draft stage.
const visual = /<(?:img|picture|figure|table|svg|video|[A-Z]\w*(?:Table|Chart|Figure|Steps|Flow|Bars|Timeline|Grid|Cards)|Timeline|Summary30|SummaryPoints)\b|!\[[^\]]*\]\(|^\s*\|.+\|/m;
const heading = /^(?:#{1,4}\s+|<h[1-4]\b[^>]*>)/i;
const skip = /^(?:参考|出典|関連リンク|情報源|引用|リンク集|よくある質問|FAQ)/i;

export function visualReviewHints(body = "") {
  if (/<AiArticleV2\b|export const aiV2 =|data-renewal-kind=/.test(body)) return [];
  const source = body.replace(/\r\n?/g, "\n")
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .replace(/^\s*import[^\n]*$/gm, "")
    .replace(/^\x60\x60\x60[^\n]*\n[\s\S]*?^\x60\x60\x60\s*$/gm, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}|<!--[\s\S]*?-->/g, "")
    .replace(/<(style|script|pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
  const hints = [];
  let title = "冒頭", lines = [];
  function check() {
    const section = lines.join("\n");
    if (skip.test(title) || visual.test(section)) return;
    const text = visibleArticleText(section).replace(/\s/g, "");
    if (text.length < 500) return;
    hints.push("「" + title.slice(0, 40) + "」は図表のない説明が約" + text.length +
      "字。比較・手順・選択・時系列を図に置き換えられるか確認してください（docs/article-visuals.md）。");
  }
  for (const line of source.split("\n")) {
    if (!heading.test(line)) { lines.push(line); continue; }
    check();
    title = visibleArticleText(line) || "見出し";
    lines = [];
  }
  check();
  return hints;
}
