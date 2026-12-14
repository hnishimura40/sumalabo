// tests/sumahon/x-post-options.test.mjs — Phase C投稿形式とフォールバックのテスト。
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import {
  loadXPostOptions,
  resolvePostWindow,
  buildAttachmentPlan,
  listSlideImages,
  variantName,
  X_POST_OPTIONS_DEFAULT,
} from "../../scripts/automation/x-post-options.mjs";

const TMP = mkdtempSync(join(tmpdir(), "xpostopts-"));

test("1. 設定欠落時は互換用の既定値で補完", () => {
  const opts = loadXPostOptions({}); // xPostOptions欠落のstate
  assert.deepEqual(opts, {
    attachSlides: false,
    attachSlidesCount: 4,
    leadWithThumbnail: false,
    linkInReply: false,
    threadAllSlides: false,
    postWindow: null,
  });
});

test("2. postWindow=null なら即投稿（現状どおり）", () => {
  const r = resolvePostWindow(new Date(), X_POST_OPTIONS_DEFAULT);
  assert.equal(r.postNow, true);
  assert.equal(r.reason, "no_window");
});

test("3. postWindow: 窓より前→保留 / 窓内→即 / 窓後→即（放置しない）", () => {
  const opts = { ...X_POST_OPTIONS_DEFAULT, postWindow: { start: "07:20", end: "08:00" } };
  // JST 05:30（無人runの公開直後想定）→ 07:20 まで保留
  const early = resolvePostWindow(new Date("2026-07-06T05:30:00+09:00"), opts);
  assert.equal(early.postNow, false);
  assert.equal(early.waitMinutes, 110);
  assert.equal(new Date(early.waitUntil).toISOString(), "2026-07-05T22:20:00.000Z"); // = JST 07:20
  // JST 07:30 → 窓内
  assert.equal(resolvePostWindow(new Date("2026-07-06T07:30:00+09:00"), opts).postNow, true);
  // JST 09:00 → 窓後でも投稿する（安全側）
  const late = resolvePostWindow(new Date("2026-07-06T09:00:00+09:00"), opts);
  assert.equal(late.postNow, true);
  assert.equal(late.reason, "after_window_post_anyway");
});

test("4. attachSlides OFF → 添付なし・variant=text_only（現状どおり）", () => {
  const plan = buildAttachmentPlan("any-slug", X_POST_OPTIONS_DEFAULT, TMP);
  assert.deepEqual(plan, { variant: "text_only", attach: [], threadBatches: [], linkInReply: false, selectionSource: "none" });
});

test("5. attachSlides ON → 先頭N枚 + threadAllSlides ONで残りを4枚ずつ", () => {
  // stub: fig01..fig07 を持つ記事ディレクトリ
  const slug = "stub-article";
  const dir = join(TMP, "public", "images", "articles", slug);
  mkdirSync(dir, { recursive: true });
  for (let i = 1; i <= 7; i++) writeFileSync(join(dir, `fig0${i}-x.webp`), "stub");

  const on = { attachSlides: true, attachSlidesCount: 3, threadAllSlides: false, postWindow: null };
  const plan = buildAttachmentPlan(slug, on, TMP);
  assert.equal(plan.attach.length, 3);
  assert.ok(plan.attach[0].endsWith("fig01-x.webp"));
  assert.equal(plan.variant, "images3");
  assert.equal(plan.threadBatches.length, 0);

  const thread = buildAttachmentPlan(slug, { ...on, threadAllSlides: true }, TMP);
  assert.equal(thread.attach.length, 3);
  assert.equal(thread.threadBatches.length, 1); // 残り4枚 → 1返信
  assert.equal(thread.threadBatches[0].length, 4);
  assert.equal(thread.variant, "images3+thread");
});

test("6. variantName の命名", () => {
  assert.equal(variantName(X_POST_OPTIONS_DEFAULT, 0), "text_only");
  assert.equal(variantName({ attachSlides: true, threadAllSlides: false }, 3), "images3");
  assert.equal(variantName({ attachSlides: true, threadAllSlides: true }, 2), "images2+thread");
  assert.equal(variantName({ attachSlides: true, linkInReply: true, threadAllSlides: false }, 4), "images4+reply");
});

test("7. ブランドタグは常時1個、流入タグはX話題検索で発見したものだけ採用", async () => {
  const { generateXPost } = await import("../../scripts/sumahon/generate-x-post.mjs");
  const base = {
    slug: "x",
    title: "VIVANTの「AIハヤト」は現実に作れる？",
    description: "AIの現実を検証",
    type: "news",
    tags: ["VIVANT", "AIハヤト", "ニュース"],
  };
  const beforeSearch = generateXPost(base);
  assert.deepEqual(beforeSearch.hashtags, ["#すまラボ"]);
  assert.equal(beforeSearch.searchPhraseNeedsReview, true);

  const discovered = generateXPost({
    ...base,
    discoveredTrafficTags: ["VIVANT", "AI", "VIVANT"],
    searchPhrase: "VIVANT AI",
  });
  assert.deepEqual(discovered.hashtags, ["#すまラボ", "#VIVANT"]);
  assert.deepEqual(discovered.brandHashtags, ["#すまラボ"]);
  assert.deepEqual(discovered.trafficHashtags, ["#VIVANT"]);
  assert.equal(discovered.primary.text.split("\n")[0].startsWith("VIVANT AI"), true);
  assert.equal(discovered.alternates.every((alt) => alt.text.split("\n")[0].startsWith("VIVANT AI")), true);
});

test("7-b. 廃止カテゴリタグは検索結果にあっても除外し、合計最大3個", async () => {
  const { buildHashtags } = await import("../../scripts/sumahon/generate-x-post.mjs");
  assert.deepEqual(buildHashtags({
    discoveredTrafficTags: ["AI", "ガジェット", "すまラボ", "VIVANT", "Agentforce", "VOICEVOX"],
  }), ["#すまラボ", "#VIVANT", "#Agentforce"]);
});

test("7-c. 流入タグは検索結果の単一タグ形だけを受け入れ、コードで連結しない", async () => {
  const { buildHashtags } = await import("../../scripts/sumahon/generate-x-post.mjs");
  assert.deepEqual(buildHashtags({
    discoveredTrafficTags: ["DX-LINE", "Claude Opus 5", "#VIVANT"],
  }), ["#すまラボ", "#VIVANT"]);
});

test("7-d. CLI frontmatter parser が複数行 tags を配列で渡せる", async () => {
  const { extractFrontmatter } = await import("../../scripts/sumahon/frontmatter-lite.mjs");
  const raw = `---\ntitle: "VIVANTのAIハヤト"\ntags:\n  - "VIVANT"\n  - "AIハヤト"\n---\n本文`;
  const { fm } = extractFrontmatter(raw);
  assert.deepEqual(fm.tags, ["VIVANT", "AIハヤト"]);
});

test("8. listSlideImages: fig*.webp のみ昇順", () => {
  const slug = "stub-article";
  const files = listSlideImages(slug, TMP);
  assert.equal(files.length, 7);
  assert.ok(files[0] < files[1]);
});

function inspectedPlan(slug, selection, { excluded = [], overrides = {}, files, report = {}, options = {} } = {}) {
  const dir = join(TMP, "public", "images", "articles", slug);
  const covers = join(TMP, "public", "images", "thumbnails");
  const logs = join(TMP, "logs", "article");
  for (const folder of [dir, covers, logs]) mkdirSync(folder, { recursive: true });
  const slides = Array.from({ length: 8 }, (_, index) => {
    const id = `slide0${index + 1}`;
    return { id, verdict: "ok", textDensity: "low", numbersAccurate: true,
      standsAlone: true, xPostScore: 80 + index, ...overrides[id] };
  });
  for (const name of files ?? slides.map(s => s.id)) writeFileSync(join(dir, name + ".webp"), "stub");
  writeFileSync(join(covers, slug + ".webp"), "stub");
  if (report !== null) writeFileSync(join(logs, slug + ".independent-inspection.json"),
    typeof report === "string" ? report : JSON.stringify({
      overallPass: true, slides, thumbnail: { verdict: "ok_with_warning" },
      xSelection: selection, excludedFromX: excluded.map(id => ({ id, reason: "記事内専用" })), ...report,
    }));
  const plan = buildAttachmentPlan(slug, { attachSlides: true, leadWithThumbnail: true,
    attachSlidesCount: 4, linkInReply: true, ...options }, TMP);
  return { ...plan, names: plan.attach.map(f => basename(f, ".webp")) };
}

test("12/13: 選抜3図の前に検品済みサムネイルを戻し、選抜順を維持", () => {
  const plan = inspectedPlan("dec13", ["slide01", "slide04", "slide05"], {
    report: { thumbnail: { verdict: "ok", xPostScore: 0 } },
  });
  assert.deepEqual(plan.names, ["dec13", "slide01", "slide04", "slide05"]);
  assert.equal(plan.variant, "images4+reply");
  assert.equal(plan.holdReason, undefined);
});

test("12/11: 選抜2図なら適格な次点から補う。明示除外が残る場合は保留", () => {
  const selected = ["slide01", "slide06"];
  const overrides = { slide02: { textDensity: "high" }, slide05: { textDensity: "high" },
    slide07: { standsAlone: false } };
  const next = inspectedPlan("reserve", selected, { overrides });
  assert.deepEqual(next.names, ["reserve", ...selected, "slide08"]);
  const held = inspectedPlan("excluded", selected, { overrides, excluded: ["slide03", "slide04", "slide08"] });
  assert.deepEqual(held.names, ["excluded", ...selected]);
  assert.match(held.holdReason, /expected=4;actual=3/);
});

test("選抜・補充・返信すべてで不適格な図を使わない", () => {
  const plan = inspectedPlan("reject", ["thumbnail", "slide01", "slide04", "slide08"], {
    excluded: ["slide08"], options: { threadAllSlides: true }, overrides: {
      slide01: { verdict: "needs_revision" }, slide02: { textDensity: "high" },
      slide03: { standsAlone: false }, slide04: { numbersAccurate: false },
      slide05: { xPostScore: 0 }, slide06: { numbersAccurate: undefined },
    },
  });
  assert.deepEqual(plan.names, ["reject", "slide07"]);
  assert.deepEqual(plan.threadBatches, []);
});

test("別名の重複、実体欠落、曖昧な前方一致を数えず、設定枚数を超えない", () => {
  const plan = inspectedPlan("suffix", ["slide01", "slide01-a", "slide02", "slide03", "slide04"], {
    files: ["slide01-a", "slide02-a", "slide02-b", "slide04", "slide05"],
    options: { attachSlidesCount: 3, threadAllSlides: true },
  });
  assert.deepEqual(plan.names, ["suffix", "slide01-a", "slide04"]);
  assert.deepEqual(plan.threadBatches.flat().map(f => basename(f)), ["slide05.webp"]);
});

test("サムネ先頭運用で検品不備・空選抜・表紙不合格をファイル順で埋めない", () => {
  for (const [i, report] of [null, "{", { overallPass: false }, { slug: "other" },
    { xSelection: [] }, { thumbnail: { verdict: "needs_revision" } },
    { excludedFromX: [{ id: "thumbnail" }] }].entries()) {
    const plan = inspectedPlan("blocked" + i, ["slide01", "slide02", "slide03", "slide04"], { report });
    assert.deepEqual(plan.attach, []);
    assert.ok(plan.holdReason);
  }
});

test.after(() => {
  try {
    rmSync(TMP, { recursive: true, force: true });
  } catch {}
});
