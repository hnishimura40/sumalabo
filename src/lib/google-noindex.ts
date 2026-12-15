import { siteConfig } from "../config/site.ts";

type Article = {
  category: string;
  allowGoogleIndex?: boolean;
  articleTemplate?: "news" | "guide";
  newsCoverage?: "brief" | "analysis" | "test";
  originalFinding?: string;
  handsOnEvidence?: string;
};

// 独自性と一次資料の内容は編集レビューで判定。最終稿に判断材料が残っているかを再確認する。
export function isGooglebotNoindexArticle(article: Article, body = ""): boolean {
  if (!siteConfig.googlebotNoindexNews || article.category !== siteConfig.googlebotNoindexCategory) return false;
  if (article.allowGoogleIndex || article.articleTemplate === "guide") return false;
  if (article.newsCoverage !== "analysis" && article.newsCoverage !== "test") return true;
  if (article.newsCoverage === "test" && !article.handsOnEvidence?.trim()) return true;

  const finding = article.originalFinding?.trim();
  if (!finding) return true;
  const visible = body.replace(/<!--[\s\S]*?-->|\{\/\*[\s\S]*?\*\/\}|^import .*$/gm, " ")
    .replace(/^```[\s\S]*?^```.*$|^~~~[\s\S]*?^~~~.*$/gm, " ");
  const prose = visible.replace(/<[^>]+>|!\[[^\]]*\]\([^)]*\)|\]\([^)]*\)/g, " ");
  if (!prose.includes(finding)) return true;
  // 自前の実測は検証記録、解説は外部資料のリンクを伴うこと。
  if (article.newsCoverage === "test") return false;
  const sources = visible.matchAll(/(?:(?<!!)\[[^\]\n]+\]\(<?|<a\b[^>]*?\shref\s*=\s*["'])(https?:\/\/[^\s"')>]+)/gi);
  for (const [, url] of sources) {
    const source = URL.parse(url);
    if (source && !/(^|\.)sumalabo\.com$/i.test(source.hostname)) return false;
  }
  return true;
}
