const slideSelector = "figure.article-slide-figure";
const fullWidth = [
  "table", "img", "picture", "video", "iframe",
  ".article-wide-block", ".wide-comparison", ".is-scrollable",
  ".table-card", ".feature-pair", ".feature-conversation", ".character-bubble", ".talk",
].join(", ");

function isPortrait(figure: Element) {
  if (!figure.matches(slideSelector) || figure.matches(fullWidth) || figure.querySelector("table")) return false;
  const image = figure.querySelector("img");
  if (!image) return false;
  const width = Number(image.getAttribute("width"));
  const height = Number(image.getAttribute("height"));
  return width && height ? height > width : figure.classList.contains("article-slide-figure--portrait");
}

function createBlock(className: string) {
  const element = document.createElement("div");
  element.className = className;
  return element;
}

function splitSlideSection(element: Element) {
  if (!element.matches(".article-slide-section") || element.matches(fullWidth)) return null;
  const children = Array.from(element.children);
  const figure = children.find(isPortrait);
  if (!figure || !children.every(child => child === figure || child.matches(".slide-intro, .slide-reading-note, .slide-transcript"))) {
    return null;
  }
  return { figure, copy: children.filter(child => child !== figure) };
}

export function initArticlePortraitLayout(article: HTMLElement) {
  const desktop = window.matchMedia("(min-width: 1024px)");
  const restore: Array<() => void> = [];

  function arrange(nodes: Element[]) {
    const entries = nodes.map(node => ({
      node,
      slide: isPortrait(node) ? { figure: node, copy: [] } : splitSlideSection(node),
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
    const originalChildren = new Map(entries
      .filter(({ node, slide }) => slide && node !== slide.figure)
      .map(({ node }) => [node, Array.from(node.childNodes)]));

    positions[0].before(grid);
    grid.append(prose, rail, more);
    prose.append(...copy);
    rail.append(...figures);
    for (const node of originalChildren.keys()) node.remove();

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
        if (element.matches("h2")) {
          arrange(run);
          run = [];
          hasHeading = true;
        } else if (hasHeading && (isPortrait(element) || splitSlideSection(element))) {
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
