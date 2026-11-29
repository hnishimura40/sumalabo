// 構造化データ（JSON-LD）の組み立てを 1 か所に集約する。
// 2026-07-25 指名検索対策で追加。実測で検索結果のサイト名が「すまラボ」ではなく
// 「sumalabo.com」（ドメイン名フォールバック）になっていたため、Google の
// 「サイト名」仕様に沿って WebSite / Organization を明示的に宣言する。
// 参考: https://developers.google.com/search/docs/appearance/site-names
import { siteConfig } from "../config/site";

/** サイト内の相対パスを絶対 URL にする（構造化データは絶対 URL が必須）。 */
export function absoluteUrl(pathOrUrl: string): string {
  return new URL(pathOrUrl, siteConfig.siteUrl).toString();
}

/**
 * Organization の @id。WebSite.publisher / Article.publisher から同じ @id を
 * 参照させ、「同じ発行主体」であることをグラフとして示す（エンティティ認識の補強）。
 */
export const ORGANIZATION_ID = `${siteConfig.siteUrl}/#organization`;
export const WEBSITE_ID = `${siteConfig.siteUrl}/#website`;

/** 発行主体（すまラボ）。logo は Google が推奨する正方形に近いラスタ画像。 */
export function buildOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.siteName,
    alternateName: [...siteConfig.alternateNames],
    url: siteConfig.siteUrl,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(siteConfig.logoPath),
    },
    sameAs: [...siteConfig.sameAs],
  };
}

/**
 * 共通レイアウトに置く WebSite。トップでは検索結果のサイト名にも使われる。
 * alternateName は「優先度の高い順」に並べる（Google 仕様で複数指定可）。
 */
export function buildWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.siteName,
    alternateName: [...siteConfig.alternateNames],
    url: `${siteConfig.siteUrl}/`,
    description: siteConfig.siteDescription,
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "ja",
    ...(siteConfig.siteSearch ? {
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: siteConfig.siteUrl + "/search/?q={search_term_string}" },
        "query-input": "required name=search_term_string",
      },
    } : {}),
  };
}

const jstOffsetMs = 9 * 60 * 60 * 1000;

function timestampInJst(value?: string) {
  if (!value || !/T\d{2}:\d{2}.*(?:Z|[+-]\d{2}:\d{2})$/.test(value)) return undefined;
  const timestamp = Date.parse(value);
  if (!Number.isFinite(timestamp)) return undefined;
  return new Date(timestamp + jstOffsetMs).toISOString().slice(0, 19) + "+09:00";
}

export function articleDateMetadata(article: { pubDate?: string; publishAt?: string; updated: string; updatedAt?: string }) {
  const recordedPublication = timestampInJst(article.publishAt);
  const recordedUpdate = timestampInJst(article.updatedAt);
  const publishedDate = article.pubDate || recordedPublication?.slice(0, 10) || article.updated;
  // A day-only record is represented by the beginning of that same calendar day in Japan.
  const datePublished = recordedPublication?.slice(0, 10) === publishedDate
    ? recordedPublication
    : publishedDate + "T00:00:00+09:00";
  const dateModified = recordedUpdate?.slice(0, 10) === article.updated
    ? recordedUpdate
    : article.updated === publishedDate ? datePublished : article.updated + "T00:00:00+09:00";
  return { publishedDate, datePublished, dateModified };
}

/** WebSite と Organization を共通の @graph にまとめる。 */
export function buildSiteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [buildWebSiteSchema(), buildOrganizationSchema()],
  };
}

export interface BreadcrumbItem {
  /** 表示名（パンくずに出る文字列） */
  name: string;
  /** サイト内パス（例: "/articles/"）。省略すると最終要素として URL なしで出力。 */
  path?: string;
}

/**
 * BreadcrumbList を組み立てる。先頭に必ず「ホーム」を入れる。
 * 最終要素（現在のページ）は item を省略するのが Google の推奨。
 */
export function buildBreadcrumbSchema(trail: BreadcrumbItem[]) {
  const items = [{ name: siteConfig.siteName, path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      // 最終要素は現在地なので item を付けない（Google 推奨）
      ...(item.path && index < items.length - 1 ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}
