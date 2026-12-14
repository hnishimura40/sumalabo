// npm run build 後に node --test tests/qa/video-publication.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { videos, videoPath, videoForArticle, youtubeEmbedUrl } from "../../src/data/videos.ts";

const base = "https://sumalabo.com";
const read = path => readFileSync(new URL("../../dist" + path, import.meta.url), "utf8");
const page = path => read(path + "index.html");
const schemas = html => [...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));

test("トップの新着順・予告・動画サイトマップ", () => {
  const home = page("/");
  const shelf = home.match(/<section class="video-shelf".*?<\/section>/s)?.[0];
  assert.ok(shelf);
  const shown = videos.slice(0, 3);
  assert.deepEqual([...shelf.matchAll(/href="(\/videos\/[^"]+)"/g)].map(m => m[1]), shown.map(videoPath));
  for (const video of shown) {
    assert.equal(shelf.split("/embed/" + video.youtubeId).length, 2);
    assert.ok(!shelf.includes("次回：" + video.title));
  }
  assert.ok(read("/sitemap.xml").includes(base + "/video-sitemap.xml"));
  assert.equal(read("/video-sitemap.xml").split("<video:video>").length - 1, videos.length);
});

for (const video of videos) {
  test(video.id + " の視聴ページ・埋め込み・関連記事を照合", () => {
    const path = videoPath(video);
    const html = page(path);
    const schema = schemas(html).find(s => s["@type"] === "VideoObject");
    assert.equal(schema.url, base + path);
    assert.equal(schema.embedUrl, youtubeEmbedUrl(video));
    assert.equal(schema.uploadDate, video.publishedAt);
    assert.ok(readFileSync(new URL("../../dist" + new URL(schema.thumbnailUrl).pathname, import.meta.url)).length > 0);
    assert.ok(html.includes('rel="canonical" href="' + schema.url + '"'));
    assert.doesNotMatch(html, /<meta name="(?:googlebot|robots)" content="[^"]*noindex/);
    assert.ok(html.replace(/<template\b.*?<\/template>/gs, "").includes('<iframe src="' + schema.embedUrl + '"'));
    assert.ok(!schema.embedUrl.includes("autoplay=1"));
    assert.ok(read("/sitemap-0.xml").includes("<loc>" + schema.url + "</loc>"));
    const entry = read("/video-sitemap.xml").split("</url>").find(s => s.includes("<loc>" + schema.url + "</loc>"));
    assert.ok(entry?.includes("<video:player_loc>" + schema.embedUrl + "</video:player_loc>"));
    if (video.durationSeconds) assert.equal(schema.duration, "PT" + video.durationSeconds + "S");
    for (const slug of video.articles ?? []) {
      if (videoForArticle(slug)?.id !== video.id) continue;
      const article = page("/articles/" + slug + "/");
      assert.equal(article.split("/embed/" + video.youtubeId + "?autoplay=1").length, 2);
      assert.equal(schemas(article).find(s => s["@type"] === "Article").video["@id"], schema["@id"]);
      assert.ok(article.includes('href="' + path + '"'));
      assert.ok(html.includes('href="/articles/' + slug + '/"'));
    }
  });
}
