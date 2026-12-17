import { withBuiltArticlePage } from "./table-theme-browser-qa.mjs";

// Executed in the same network-isolated preview as the table checks.
function inspectPlacement({ slides, embedded }) {
  const article = document.querySelector(".article-content");
  if (!article) return ["本文が見つかりません。"];
  const errors = [];
  const desktop = innerWidth >= 1024;
  const images = [...article.querySelectorAll(".article-slide-figure img")];
  if (article.scrollWidth > article.clientWidth + 2) errors.push("本文に横方向のはみ出しがあります。");
  if (embedded && images.length !== slides.length) errors.push("確認版と原稿の画像数が違います。");
  const groups = new Map();
  slides.forEach(({ src, wide, talks }, index) => {
    const img = embedded ? images[index] : images.find(el => el.getAttribute("src") === src);
    const fig = img?.closest("figure");
    const problem = msg => errors.push(src.split("/").pop() + " " + msg);
    if (!fig || !img.offsetWidth || !img.offsetHeight) return problem("図が表示されていません。");
    if (!img.matches(".lightbox-target[role=button]") || !document.querySelector("#article-lightbox")) problem("拡大できません。");
    const grid = fig.closest(".article-portrait-layout");
    const section = fig.closest(".article-slide-section");
    if (wide || !desktop) {
      if (grid || !section || section.classList.contains("article-wide-block") !== wide) problem("図の並び順または全幅指定が不正です。");
      let next = section?.nextElementSibling;
      for (let i = 0; i < talks; i++, next = next?.nextElementSibling) {
        if (!next?.matches(".talk, .character-bubble")) problem("図の直後に会話がありません。");
      }
      return;
    }
    const copy = grid?.querySelector(".article-portrait-copy");
    if (!copy) return problem("本文と図が横並びになっていません。");
    const pos = fig.getBoundingClientRect();
    const text = copy.getBoundingClientRect();
    const more = fig.closest(".article-portrait-more");
    if (pos.width > 401 || (!more && (!fig.closest(".article-portrait-rail") || pos.left < text.right - 1))) {
      problem("図は本文の右に最大400pxで配置してください。");
    }
    groups.set(copy, (groups.get(copy) ?? 0) + talks);
  });
  for (const [copy, required] of groups) {
    const bubbles = [...copy.children].filter(el => el.matches(".talk, .character-bubble"));
    if (bubbles.length < required) errors.push("図の直後の会話が本文の左列から外れています。");
    for (const bubble of bubbles) {
      const box = bubble.getBoundingClientRect();
      const prev = bubble.previousElementSibling?.getBoundingClientRect();
      if (!box.height || box.right > copy.getBoundingClientRect().right + 2 || (prev && box.top - prev.bottom > 64)) {
        errors.push("吹き出しの前に大きな空白、または横方向のはみ出しがあります。");
      }
    }
  }
  return errors.map(error => innerWidth + "px " + error);
}

export async function checkSlidePreview({ root, slug, slides, html }) {
  return withBuiltArticlePage({ root, slug }, async (page, url) => {
    if (html) await page.route(url, route => route.fulfill({ contentType: "text/html; charset=utf-8", body: html }));
    const errors = [];
    for (const width of [1280, 1024, 1023, 390]) {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto(url, { waitUntil: "load" });
      if (!response?.ok()) throw new Error("記事を読み込めません。");
      errors.push(...await page.evaluate(inspectPlacement, { slides, embedded: Boolean(html) }));
    }
    return errors;
  });
}
