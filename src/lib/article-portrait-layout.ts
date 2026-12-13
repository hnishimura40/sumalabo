const slideSelector = "figure.article-slide-figure";
const fullWidth = [
  "table", "img", "picture", "video", "iframe",
  ".article-wide-block", ".wide-comparison", ".is-scrollable",
  ".table-card", ".feature-pair", ".feature-conversation", ".character-bubble", ".talk",
].join(", ");

// These six articles used the same wide wrapper for ordinary slides and raster tables.
// Keep the checked comparison images wide without classifying images by their captions.
const comparisonSlides = new Map<string, ReadonlySet<string>>([
  ["202612-google-ai-yahoo", new Set(["slide07.webp"])],
  ["202612-ai-idc-aws", new Set(["slide07.webp"])],
  ["202612-aws-ai-id-forbes-japan", new Set(["slide07.webp", "slide08.webp"])],
  ["202612-vivant-ai-hayato-ai-assistants", new Set()],
  ["202612-openai-ai-dots-chatgpt-plus-gigazine", new Set()],
  ["power-bank-recall-check", new Set()],
]);

// One line of the himari/labo conversation (CharacterBubble). Grouped conversations (.feature-conversation)
// keep their own full-width layout.
const dialogue = ".talk";

function isPortrait(figure: Element) {
  if (!figure.matches(slideSelector) || figure.matches(fullWidth) || figure.querySelector("table")) return false;
  const image = figure.querySelector("img");
  if (!image) return false;
  const width = Number(image.getAttribute("width"));
  const height = Number(image.getAttribute("height"));
  if (width && height) return height > width;
  // These legacy images are 1280×1600 but the markup omits their dimensions.
  const knownRecallPortrait = /^\/images\/articles\/power-bank-recall-check\/slide0[1-8]-recall-check\.webp$/.test(image.getAttribute("src") ?? "");
  return figure.classList.contains("article-slide-figure--portrait") || knownRecallPortrait;
}

function createBlock(className: string) {
  const element = document.createElement("div");
  element.className = className;
  return element;
}

function splitSlideSection(element: Element, keepWide?: ReadonlySet<string>) {
  if (!element.matches(".article-slide-section")) return null;
  if (element.matches(fullWidth) && (!keepWide || !element.matches(".article-wide-block"))) return null;
  if (element.querySelector("table, .wide-comparison, .feature-conversation, .talk")) return null;

  const children = Array.from(element.children);
  const nextHeading = keepWide && element.matches(".article-wide-block")
    ? children.findIndex(child => child.matches("h2"))
    : -1;
  const slideChildren = nextHeading < 0 ? children : children.slice(0, nextHeading);
  const figure = slideChildren.find(isPortrait);
  const source = figure?.querySelector("img")?.getAttribute("src");
  if (element.matches(".article-wide-block") && (!source || keepWide?.has(source.slice(source.lastIndexOf("/") + 1)))) return null;
  if (!figure || !slideChildren.every(child => child === figure || child.matches(".slide-intro, .slide-reading-note, .slide-transcript"))) {
    return null;
  }
  return { figure, copy: slideChildren.filter(child => child !== figure), hasTrailingSection: nextHeading >= 0 };
}

export function initArticlePortraitLayout(article: HTMLElement) {
  const desktop = window.matchMedia("(min-width: 1024px)");
  const keepWide = comparisonSlides.get(article.dataset.articleSlug ?? "");
  const restore: Array<() => void> = [];

  function arrange(nodes: Element[]) {
    const entries = nodes.map(node => ({
      node,
      slide: isPortrait(node) ? { figure: node, copy: [], hasTrailingSection: false } : splitSlideSection(node, keepWide),
    }));
    const figures = entries.flatMap(({ slide }) => slide ? [slide.figure] : []);
    const copy = entries.flatMap(entry => entry.slide?.copy ?? [entry.node]);
    if (!figures.length || !copy.length) return;

    const grid = createBlock("article-portrait-layout");
    const prose = createBlock("article-portrait-copy");
    const rail = createBlock("article-portrait-rail");
    const more = createBlock("article-portrait-more");
    const positions = nodes.map(node => {
      const placeholder = document.createComment("");
      node.before(placeholder);
      return placeholder;
    });
    const slideSections = entries.filter(({ node, slide }) => slide && node !== slide.figure);
    const originalChildren = new Map(slideSections.map(({ node }) => [node, Array.from(node.childNodes)]));

    positions[0].before(grid);
    grid.append(prose, rail, more);
    // Left column order on PC: conversation, then the text, then the slide notes, so the slide's top meets the
    // first speech bubble. The phone layout keeps the order written in the article.
    prose.append(...copy.filter(node => node.matches(dialogue)), ...copy.filter(node => !node.matches(dialogue)));
    rail.append(...figures);
    for (const { node, slide } of slideSections) if (!slide?.hasTrailingSection) node.remove();

    const gap = 16;
    const update = () => {
      const heights = figures.map(figure => figure.getBoundingClientRect().height);
      const railHeight = heights.reduce((total, height) => total + height, (heights.length - 1) * gap);
      const copyHeight = prose.getBoundingClientRect().height;
      const spill = figures.length > 1 && railHeight > Math.max(copyHeight + 160, heights[0] + 168);
      const destination = spill ? more : rail;
      if (figures[1] && figures[1].parentElement !== destination) destination.append(...figures.slice(1));
      const visibleRailHeight = spill ? heights[0] : railHeight;
      rail.classList.toggle("is-sticky", copyHeight > visibleRailHeight + 48 && visibleRailHeight < window.innerHeight - 110);
    };
    const observer = new ResizeObserver(update);
    observer.observe(prose);
    figures.forEach(figure => observer.observe(figure));
    window.addEventListener("resize", update);
    restore.push(() => {
      window.removeEventListener("resize", update);
      observer.disconnect();
      for (const [node, children] of originalChildren) node.replaceChildren(...children);
      positions.forEach((position, index) => position.replaceWith(nodes[index]));
      grid.remove();
    });
  }

  function apply() {
    for (const undo of restore.splice(0)) undo();
    if (!desktop.matches) return;
    // Existing feature pairs already use their own desktop layout.
    for (const parent of [article, ...article.querySelectorAll(".feature-section")]) {
      let hasHeading = false;
      let run: Element[] = [];
      for (const element of Array.from(parent.children)) {
        const slideSection = splitSlideSection(element, keepWide);
        if (element.matches("h2")) {
          arrange(run);
          run = [];
          hasHeading = true;
        } else if (slideSection?.hasTrailingSection) {
          // The next heading stays in its original full-width wrapper.
          arrange([...run, element]);
          run = [];
        } else if (isPortrait(element) || slideSection) {
          if (hasHeading) run.push(element);
          else if (keepWide && element.matches(".article-slide-section.article-wide-block")) arrange([element]);
        } else if (hasHeading && element.matches(dialogue)) {
          // The characters' lines belong to the left column with the text, so the two columns start right
          // below the heading. A section without a portrait slide stays full width (arrange does nothing).
          run.push(element);
        } else if (element.matches(fullWidth) || element.matches("figure, section") || element.querySelector(fullWidth)) {
          arrange(run);
          run = [];
        } else if (hasHeading) {
          run.push(element);
        }
      }
      arrange(run);
    }
  }
  apply();
  desktop.addEventListener("change", apply);
}
