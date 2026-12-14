import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const articleType = z.enum(["foundation", "revenue", "news"]);
const articleCategory = z.enum([
  "ニュースをかみくだく",
  "やってみた・検証",
  "スマホの選び方",
  "通信費を下げる",
  "周辺機器・ガジェット",
  "定番ガイド",
]);
const articleStatus = z.enum([
  "idea",
  "outline",
  "draft",
  "review",
  "ready",
  "published",
  "needs-update",
]);

const articles = defineCollection({
  loader: glob({
    base: "./content/articles",
    pattern: "**/*.{md,mdx}",
  }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().min(1).optional(),
    slug: z.string(),
    type: articleType,
    category: articleCategory,
    description: z.string(),
    thumbnail: z.string().default(""),
    ogImage: z.string().startsWith("/images/").optional(),
    thumbnailAlt: z.string().default(""),
    thumbnailFit: z.literal("contain").optional(),
    // 記事の型（2026-11-30）。news=速報の型 / guide=ガイドの型。docs/sumalabo-editorial-identity.md「記事の型と検品」。
    // guide は Google 限定 noindex の対象から自動で外れる（src/lib/google-noindex.ts）。
    // 検品: npm run article:template-check -- --slug <slug>
    articleTemplate: z.enum(["news", "guide"]).optional(),
    // 記事の見せ方とは別に、ニュース欄で読者に提供する判断材料を記録する。
    newsCoverage: z.enum(["brief", "analysis", "test"]).optional(),
    originalFinding: z.string().trim().optional(),
    // 実際に試した内容を体験として書く記事だけに、試した日と方法の記録先を書く（検品 untested_experience）。
    handsOnEvidence: z.string().optional(),
    featureArticle: z.object({
      label: z.string().min(1),
      takeaway: z.string().min(1).optional(),
      firstSectionJump: z.boolean().optional(),
    }).optional(),
    heroIllustration: z.string().startsWith("/images/").optional(),
    heroIllustrationAlt: z.string().default(""),
    draft: z.boolean().default(false),
    status: articleStatus,
    reviewMethod: z.literal("automated").optional(),
    priority: z.number(),
    characterUse: z.object({
      recommended: z.boolean(),
      count: z.number().int().min(0).max(3),
      primary: z.string().default(""),
      secondary: z.string().default(""),
    }),
    related: z.array(z.string()).default([]),
    // 多くの記事が frontmatter に tags を持つが、従来 schema に無く Zod に落とされていた。
    // 収益記事への内部導線マッチ(src/lib/related-guides.ts)で使うため受け取る。
    tags: z.array(z.string()).default([]),
    pubDate: z.string().default(""),
    updated: z.string(),
    updatedAt: z.string().optional(),
    publishAt: z.string().default(""),
    // 広告(アフィリエイトリンク)を含む記事は true にする（ステマ規制対応）。
    // true のとき記事冒頭に「本記事は広告（アフィリエイトリンク）を含みます」を自動表示。
    // ニュース記事(type: news)では常に false（sumalabo-gate が強制）。
    hasAffiliate: z.boolean().default(false),
    // hasAffiliate: true の記事で、冒頭の広告表示の文を記事ごとに書く場合だけ指定する（2026-12-02）。
    // 省略時は「本記事は広告（アフィリエイトリンク）を含みます。」
    adDisclosure: z.string().min(1).optional(),
    // 速報記事（googlebotNoindexCategory）でも Google に登録させたい記事は true。
    // siteConfig.googlebotNoindexNews が true のときだけ意味を持つ（src/lib/google-noindex.ts）。
    allowGoogleIndex: z.boolean().default(false),
  }),
});

export const collections = { articles };
