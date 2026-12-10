// すまラボの動画の一覧（2026-12-10）。
// トップの「すまラボの動画」の棚と、記事の中の動画埋め込みは、どちらもこの一覧を使う。
// 動画を増やすときは、下の videos に1行（1件）足すだけでよい。並びは publishedAt の新しい順に自動でそろう。
//
//   id          … このサイトの中での呼び名（記事の埋め込みで使う）
//   youtubeId   … YouTubeの動画ID（watch?v= の後ろ）
//   title       … 棚と埋め込みに出す題名
//   blurb       … ひとこと（棚の札に出す。全角30字前後まで）
//   thumbnail   … 16:9 のサムネイル（幅640px程度のWebP。棚と記事の両方で使う）
//   poster      … 任意。記事の埋め込みで高精細画面向けに使う大きいサムネイル（幅1280px）
//   publishedAt … YouTubeでの公開日（YYYY-MM-DD）
//   hasAdLinks  … 動画の説明欄などに広告リンクを含む回は true
//   articles    … この動画を記事の中に埋め込む記事のslug（無ければ省略）

export type SumalaboVideo = {
  id: string;
  youtubeId: string;
  title: string;
  blurb: string;
  thumbnail: string;
  poster?: string;
  publishedAt: string;
  hasAdLinks?: boolean;
  articles?: string[];
};

export const sumalaboChannel = {
  name: "すまラボ【AI・スマホ・ガジェット検証】",
  url: "https://www.youtube.com/@sumalabo_jp",
};

const videoList: SumalaboVideo[] = [
  { id: "spacefast", youtubeId: "_DVgFD1jxE0", title: "AIで作ったサイトを無料で公開してみた", blurb: "Spacefastに頼んで28秒。無料プランでネットに出すまでを実測。", thumbnail: "/images/videos/spacefast-thumb-640.webp", poster: "/images/partners/spacefast-video-poster.webp", publishedAt: "2026-12-09", hasAdLinks: true, articles: ["202611-automattic-spacefast-chatgpt-claude", "202611-spacefast-cli-hands-on"] },
];

/** 新しい順の一覧 */
export const videos: SumalaboVideo[] = [...videoList].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getVideo(id: string): SumalaboVideo | undefined {
  return videos.find((v) => v.id === id);
}

/** 記事の中に埋め込む動画（その記事のslugを articles に持つ、いちばん新しい回） */
export function videoForArticle(slug: string): SumalaboVideo | undefined {
  return videos.find((v) => v.articles?.includes(slug));
}

export function youtubeWatchUrl(video: SumalaboVideo): string {
  return `https://www.youtube.com/watch?v=${video.youtubeId}`;
}

export function youtubeEmbedUrl(video: SumalaboVideo): string {
  return `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&playsinline=1`;
}
