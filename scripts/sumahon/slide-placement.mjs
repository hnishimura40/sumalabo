import path from "node:path";

const attr = (node, name) => {
  const value = node?.attributes?.find(item => item.name === name)?.value;
  return typeof value === "string" ? value : value?.value ?? "";
};
const has = (node, name) => attr(node, "class").split(/\s+/).includes(name);
const heading = node => node.name === "h2" || (node.type === "heading" && node.depth === 2);

// MDX wraps inline HTML in paragraphs. Ignore code samples and never evaluate JSX.
function children(node) {
  return (node.children ?? []).flatMap(child => child.type === "paragraph" ? child.children : [child])
    .filter(child => child.type !== "text" || child.value.trim());
}

function layoutPlan(plan) {
  const labels = new Map();
  for (const part of plan.split(/^##[ \t]+/m).slice(1)) {
    const id = part.match(/^(slide\d{2})(?!\d)/i)?.[1].toLowerCase();
    if (!id) continue;
    const tags = [...part.matchAll(/^[ \t]*-[ \t]+表示[ \t]*[:：][ \t]*(.*)$/gm)];
    labels.set(id, labels.has(id) || tags.length > 1 ? "重複" : tags[0]?.[1].trim() ?? "通常");
  }
  return labels;
}

export async function checkSlidePlacement({ body, plan = "", publicDir }) {
  const errors = [];
  const slides = [];
  if (!/article-slide-section|<ExplainedFigure\b|\/(?:slide|fig)\d{2}[^/\s]*\.webp/i.test(body)) return { errors, slides };
  const { createProcessor } = await import("@mdx-js/mdx");
  const tree = createProcessor().parse(body);
  const labels = layoutPlan(plan);
  const isSection = node => node.name === "section" && has(node, "article-slide-section");
  const isFigure = node => node.name === "ExplainedFigure" || (node.name === "figure" && has(node, "article-slide-figure"));
  const isImage = node => node.name === "img" || node.name === "ExplainedFigure" || node.type === "image";
  const source = node => (node.url || attr(node, "src")).split(/[?#]/)[0];
  function inspect(parent, inSlide = false, inPair = false) {
    const siblings = children(parent);
    let hasHeading = false;
    for (const [i, section] of siblings.entries()) {
      if (heading(section)) hasHeading = true;
      const paired = inPair || section.name === "Pair" || has(section, "feature-pair");
      if (isSection(section) && !paired) {
        const parts = children(section);
        const figures = parts.filter(isFigure);
        const figure = figures[0];
        const images = figure ? (isImage(figure) ? [figure] : children(figure).flatMap(child =>
          child.name === "a" ? children(child) : [child]).filter(isImage)) : [];
        const line = section.position.start.line;
        if (figures.length !== 1 || images.length !== 1 || parts.some(child => child !== figure &&
          !["slide-intro", "slide-reading-note", "slide-transcript"].some(name => has(child, name)))) {
          errors.push("本文" + line + "行目の図解枠には図を1枚入れ、会話や表は枠の外に置いてください。");
          continue;
        }
        const img = images[0];
        const src = source(img);
        const id = path.basename(src).match(/^(slide\d{2})(?!\d)/i)?.[1].toLowerCase();
        const label = labels.get(id) ?? "通常";
        const wide = label === "比較表";
        const name = id || src || "本文" + line + "行目";
        if (!["通常", "比較表"].includes(label)) errors.push(name + " の表示区分を通常か比較表のいずれか1つにしてください。");
        if (has(section, "article-wide-block") !== wide || has(figure, "article-wide-block")) {
          errors.push(name + " は" + label + "です。article-wide-block は比較表と指定した図の section にだけ付けてください。");
        }
        if (!wide && (!hasHeading || !(parent === tree || parent.name === "Section" || has(parent, "feature-section")))) {
          errors.push(name + " を対応する h2 の後で本文の直下に置いてください。");
        }
        const width = Number(attr(img, "width"));
        const height = Number(attr(img, "height"));
        if (!(width > 0 && height > width && Number.isInteger(width) && Number.isInteger(height))) {
          errors.push(name + " の width と height に縦長画像の実寸を指定してください。");
        }
        let talks = 0;
        while (siblings[i + 1 + talks]?.name === "CharacterBubble") talks++;
        slides.push({ src, wide, width, height, talks });
      } else if (!inSlide && !paired && isImage(section) && /\/(?:slide|fig)\d{2}[^/]*\.webp$/i.test(source(section))) {
        errors.push(source(section) + " を section.article-slide-section 内の図として配置してください。");
      }
      if (section.children) inspect(section, inSlide || isSection(section), paired);
    }
  }
  inspect(tree);
  if (publicDir && slides.length) {
    const { default: sharp } = await import("sharp");
    for (const { src, width, height } of slides) {
      if (!/^\/images\/articles\/[\w-]+\/[\w.-]+\.webp$/i.test(src)) {
        errors.push("図解には記事フォルダ内の WebP を指定してください。 " + src);
        continue;
      }
      try {
        const size = await sharp(path.join(publicDir, src)).metadata();
        if (size.width !== width || size.height !== height) errors.push(src + " の実寸は " + size.width + "×" + size.height + " です。");
      } catch {
        errors.push("図解の実寸を確認できません。 " + src);
      }
    }
  }
  return { errors, slides };
}
