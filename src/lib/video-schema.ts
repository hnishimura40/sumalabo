import { videoPath, youtubeEmbedUrl, type SumalaboVideo } from "../data/videos";
import { absoluteUrl, ORGANIZATION_ID } from "./structured-data";

export function buildVideoSchema(video: SumalaboVideo) {
  const url = absoluteUrl(videoPath(video));
  return {
    "@type": "VideoObject",
    "@id": url + "#video",
    url,
    name: video.title,
    description: video.blurb,
    thumbnailUrl: absoluteUrl(video.poster ?? video.thumbnail),
    uploadDate: video.publishedAt,
    ...(video.durationSeconds ? { duration: `PT${video.durationSeconds}S` } : {}),
    embedUrl: youtubeEmbedUrl(video),
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "ja",
  };
}
