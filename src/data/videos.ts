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
//   publishedAt … YouTubeでの公開日時（時差を含むISO 8601）
//   durationSeconds … 動画の長さ（秒）
//   inlinePlayer … 本文に直接プレーヤーを置く場合だけ true。記事冒頭への重複配置を防ぐ。
//   hasAdLinks  … 動画の説明欄などに広告リンクを含む回は true
//   articles    … この動画を記事の中に埋め込む記事のslug（無ければ省略）
//
// 次の動画の予告は、同じ一覧に upcoming: true の1行を足す（title だけでよい）。
//   { id: "nengajo", title: "AIに年賀状を頼んだら、文字はちゃんと書けた？", upcoming: true },
// 棚の「チャンネル」の札に「次回：題名」と出る。公開したら youtubeId・thumbnail・blurb・publishedAt を
// 書き足す。youtubeId と publishedAt がそろい、公開日時を過ぎたビルドから、予告は消えて棚の動画に切り替わる
// （upcoming: true は残したままでよい）。公開予約の時刻が決まっているなら publishedAt に時刻まで書ける。

export type SumalaboVideo = {
  id: string;
  youtubeId: string;
  title: string;
  blurb: string;
  thumbnail: string;
  poster?: string;
  publishedAt: string;
  durationSeconds?: number;
  inlinePlayer?: boolean;
  hasAdLinks?: boolean;
  articles?: string[];
};

type VideoEntry = Partial<SumalaboVideo> & { id: string; title: string; upcoming?: boolean };

export const sumalaboChannel = {
  name: "すまラボ【AI・スマホ・ガジェット検証】",
  url: "https://www.youtube.com/@sumalabo_jp",
  subscribeUrl: "https://www.youtube.com/@sumalabo_jp?sub_confirmation=1",
  tagline: "AIやスマホを、実際に試して確かめる。結果はそのまま見せます",
  avatar: "/images/videos/channel-avatar-96.webp",
  banner: "/images/videos/channel-banner-1280.webp",
  bannerSmall: "/images/videos/channel-banner-640.webp",
};

const videoList: VideoEntry[] = [
  {
    id: "spacefast", youtubeId: "_DVgFD1jxE0",
    title: "AIで作ったサイトをSpacefastで無料公開してみた",
    blurb: "AIに頼んでからパン屋の見本サイトが開くまで28秒。1行の修正と、元に戻す作業にかかった時間も測りました。",
    thumbnail: "/images/videos/spacefast-thumb-640.webp", poster: "/images/partners/spacefast-video-poster.webp",
    publishedAt: "2026-12-09T21:00:03+09:00", durationSeconds: 390, hasAdLinks: true,
    articles: ["202611-spacefast-cli-hands-on", "202611-automattic-spacefast-chatgpt-claude"],
  },
  {
    id: "nengajo", youtubeId: "krPjpqhkkBA",
    title: "AIに年賀状を頼んだら、文字はちゃんと書けた？",
    blurb: "Nano Banana 3、ChatGPT、Nano Banana 2で同じ年賀状を作り、文字の色やひつじの向きを直した結果を比べました。",
    thumbnail: "/images/thumbnails/202612-nano-banana-3-new-year-card-comparison.webp",
    publishedAt: "2026-12-10T21:17:40+09:00", durationSeconds: 230, inlinePlayer: true,
    articles: ["202612-nano-banana-3-new-year-card-comparison"],
  },
];

const buildTime = Date.now();
// 日付だけなら日本時間の0時とみなす
const releaseTime = (publishedAt: string) => Date.parse(/T/.test(publishedAt) ? publishedAt : `${publishedAt}T00:00:00+09:00`);
const isReleased = (entry: VideoEntry): entry is SumalaboVideo =>
  Boolean(entry.youtubeId && entry.thumbnail && entry.blurb && entry.publishedAt && releaseTime(entry.publishedAt) <= buildTime);

/** 公開済みの動画（新しい順） */
export const videos: SumalaboVideo[] = videoList.filter(isReleased).sort((a, b) => releaseTime(b.publishedAt) - releaseTime(a.publishedAt));

/** 次の動画の予告（公開前の upcoming のうち一覧で先に書いたもの。無ければ undefined） */
export const nextUpcoming: { id: string; title: string } | undefined = videoList.find((entry) => entry.upcoming && !isReleased(entry));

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

export function youtubeEmbedUrl(video: SumalaboVideo, autoplay = false): string {
  return `https://www.youtube-nocookie.com/embed/${video.youtubeId}?${autoplay ? "autoplay=1&" : ""}playsinline=1`;
}

export function videoPath(video: SumalaboVideo): string {
  return `/videos/${video.id}/`;
}

export function durationLabel(video: SumalaboVideo): string {
  const s = video.durationSeconds;
  return s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "";
}
