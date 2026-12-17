import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getSortedVisibleArticles, getArticlePublicTime } from "../lib/articles";
import { BUILD_ID } from "../lib/build-id";

// Include every listed slug for comparison, but never use a review item as a push payload.
export const GET: APIRoute = async () => {
  const listed = getSortedVisibleArticles(await getCollection("articles"));
  const articles = listed.map(entry => ({
    slug: entry.data.slug,
    ...(["ready", "published"].includes(entry.data.status) && {
      title: entry.data.title,
      published: getArticlePublicTime(entry),
    }),
  }));
  return Response.json({ buildId: BUILD_ID, articles });
};
