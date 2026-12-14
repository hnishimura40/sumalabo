import type { APIRoute } from "astro";
import { videos } from "../data/videos";
import { buildVideoSchema } from "../lib/video-schema";

const xml = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export const GET: APIRoute = () => {
  const entries = videos.map(video => {
    const v = buildVideoSchema(video);
    return `<url>
  <loc>${xml(v.url)}</loc>
  <video:video>
    <video:thumbnail_loc>${xml(v.thumbnailUrl)}</video:thumbnail_loc>
    <video:title>${xml(v.name)}</video:title>
    <video:description>${xml(v.description)}</video:description>
    <video:player_loc>${xml(v.embedUrl)}</video:player_loc>
    ${video.durationSeconds ? `<video:duration>${video.durationSeconds}</video:duration>` : ""}
    <video:publication_date>${xml(v.uploadDate)}</video:publication_date>
  </video:video>
</url>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${entries.join("\n")}
</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
