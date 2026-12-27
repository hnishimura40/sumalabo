import { existsSync, readFileSync, realpathSync, statSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "../..");
const ORIGIN = "http://sumalabo-preview.test";
const WIDTHS = [1280, 390];

function chromiumExecutable() {
  const installationRoots = [process.env["ProgramFiles(x86)"], process.env.ProgramFiles, process.env.LOCALAPPDATA].filter(Boolean);
  const candidates = process.platform === "win32"
    ? installationRoots.flatMap(root => [
      path.join(root, "Microsoft/Edge/Application/msedge.exe"),
      path.join(root, "Google/Chrome/Application/chrome.exe"),
    ])
    : ["/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/google-chrome"];
  const executablePath = candidates.find(file => existsSync(file));
  if (!executablePath) throw new Error("local_chromium_not_found");
  return executablePath;
}

function pathWithin(root, file) {
  const relative = path.relative(root, file);
  return relative !== "" && relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}

async function serveBuiltFile(route, dist, missingStyles) {
  const request = route.request();
  const url = new URL(request.url());
  if (url.origin !== ORIGIN || request.method() !== "GET") return route.abort();
  const pathname = decodeURIComponent(url.pathname);
  const file = path.resolve(dist, "." + (pathname.endsWith("/") ? pathname + "index.html" : pathname));
  if (pathWithin(dist, file) && statSync(file, { throwIfNoEntry: false })?.isFile()) {
    const localFile = realpathSync(file);
    if (pathWithin(dist, localFile)) return route.fulfill({ path: localFile });
  }
  if (request.resourceType() === "stylesheet") missingStyles.add(pathname);
  return route.fulfill({ status: 404, body: "Not found" });
}

// Shared local fixture for browser checks. Never fetch external resources.
export { ORIGIN as previewOrigin, serveBuiltFile };

// Runs inside Chromium against the built article and its real CSS.
function inspectTables({ theme, width }) {
  const article = document.querySelector("article.article-shell");
  const tables = [...article.querySelectorAll(".article-content table")];
  const findings = [];
  const color = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const colorCache = new Map();

  function rgba(value) {
    if (!colorCache.has(value)) {
      color.clearRect(0, 0, 1, 1);
      color.fillStyle = value;
      color.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = color.getImageData(0, 0, 1, 1).data;
      colorCache.set(value, [r, g, b, a / 255]);
    }
    return colorCache.get(value);
  }

  function blend(top, bottom) {
    return top.slice(0, 3).map((value, i) => value * top[3] + bottom[i] * (1 - top[3]));
  }

  function luminance(rgb) {
    return rgb.slice(0, 3).map(v => v / 255)
      .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
      .reduce((total, v, i) => total + v * [0.2126, 0.7152, 0.0722][i], 0);
  }

  function background(element) {
    const layers = [];
    for (let current = element; current; current = current.parentElement) {
      const style = getComputedStyle(current);
      if (style.backgroundImage !== "none") return null;
      const layer = rgba(style.backgroundColor);
      layers.push(layer);
      if (layer[3] === 1) break;
    }
    return layers.reduceRight((under, layer) => blend(layer, under), [255, 255, 255]);
  }

  if (document.documentElement.classList.contains("dark") !== (theme === "dark")) findings.push({ check: "theme_toggle" });
  if (document.documentElement.scrollWidth > width + 1) findings.push({ check: "document_overflow", scrollWidth: document.documentElement.scrollWidth });

  // Only the dedicated, fully clipped 1px labels are for assistive technology.
  // Do not exempt a clipped data cell, a regular heading, or a partly hidden caption.
  function isReaderLabel(node) {
    if (!node || !node.closest("table:is(.campaign-table,.watch-table,.mnp-table)")) return false;
    const css = getComputedStyle(node);
    return css.position === "absolute" && css.clipPath === "inset(50%)" &&
      css.overflow === "hidden" && node.offsetWidth === 1 && node.offsetHeight === 1 &&
      !node.closest('[aria-hidden="true"]') && css.visibility === "visible";
  }

  // ComparisonTable switches to a definition list per row on small screens.
  // Require a one-to-one match before measuring the actual visible card text.
  function checkCards(table, stack, index) {
    const rows = [...table.tBodies[0].rows];
    const cards = [...stack.querySelectorAll(":scope > .cmp-card")];
    const headers = [...table.tHead.rows[0].cells].slice(1);
    const matches = (node, source) => node && node.getClientRects().length &&
      getComputedStyle(node).visibility === "visible" && node.textContent.trim() === source.textContent.trim();
    if (!cards.length || cards.length !== rows.length) findings.push({ check:"card_count", table:index+1 });
    rows.forEach((source, n) => {
      const card = cards[n];
      const terms = card?.querySelectorAll("dl > dt");
      const values = card?.querySelectorAll("dl > dd");
      if (!card || !matches(card.querySelector(".cc-title"),source.cells[0]) ||
          terms.length !== headers.length || values.length !== headers.length ||
          source.cells.length !== headers.length+1 || !headers.every((h,i) =>
            matches(terms[i],h) && matches(values[i],source.cells[i+1]))) {
        findings.push({ check:"card_content", table:index+1, row:n+1 });
      }
    });
  }

  const visible = [];
  for (const [index, table] of tables.entries()) {
    let surface = table;
    if (!table.getClientRects().length) {
      const cards = table.closest(".cmp-wrap--responsive")?.querySelector(':scope > .cmp-responsive-cards[data-cmp-view="cards"]');
      if (!cards?.getClientRects().length || !table.tHead?.rows.length || !table.tBodies.length) continue;
      checkCards(table, cards, index);
      surface = cards;
    }
    const readerLabels = surface === table ? [table.caption,table.tHead].filter(isReaderLabel) : [];
    const label = table.caption?.textContent.trim() || table.rows[0]?.textContent.trim().replace(/\s+/g, " ").slice(0, 120) || `table ${index + 1}`;
    const row = { index: index + 1, label, minContrast: null, textRuns: 0 };
    row.view = surface === table ? "table" : "cards";
    row.readerLabels = readerLabels.map(el => el.localName);
    visible.push(row);
    const walker = document.createTreeWalker(surface, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode;
      const element = text.parentElement;
      if (!text.textContent.trim() || !element?.closest(surface === table ? "th, td, caption" : ".cc-title,dt,dd")) continue;
      if (readerLabels.some(el => el.contains(element))) continue;
      const style = getComputedStyle(element);
      const range = new Range();
      range.selectNodeContents(text);
      const rects = [...range.getClientRects()].filter(rect => rect.width > 0 && rect.height > 0);
      if (!rects.length || style.visibility !== "visible") continue;
      row.textRuns++;
      const front = rgba(style.webkitTextFillColor || style.color);
      const back = background(element);
      const ref = { table: index + 1, text: text.textContent.trim().slice(0, 90) };
      if (!back) {
        findings.push({ check: "unmeasured_background", ...ref });
        continue;
      }
      const levels = [luminance(blend(front, back)), luminance(back)].sort((a, b) => b - a);
      const ratio = (levels[0] + 0.05) / (levels[1] + 0.05);
      row.minContrast = Math.min(row.minContrast ?? ratio, ratio);
      const size = parseFloat(style.fontSize);
      const threshold = size >= 24 || (size >= 18.67 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
      if (ratio < threshold) findings.push({ check: "text_contrast", ratio, threshold, ...ref });
      // A horizontally scrollable wrapper is allowed. Check text that is
      // actually clipped by its own cell or by an overflow-hidden ancestor.
      for (let parent = element; parent && parent !== document.body; parent = parent.parentElement) {
        const box = parent.getBoundingClientRect();
        const css = getComputedStyle(parent);
        if (rects.some(rect => (
          (/^(hidden|clip)$/.test(css.overflowX) && (rect.left < box.left - 2 || rect.right > box.right + 2))
          || (/^(hidden|clip)$/.test(css.overflowY) && (rect.top < box.top - 2 || rect.bottom > box.bottom + 2))
        ))) {
          findings.push({ check: "clipped_table_text", ...ref });
          break;
        }
      }
    }
    if (!row.textRuns) findings.push({ check: "no_visible_table_text", table: index + 1 });
    if (row.minContrast !== null) row.minContrast = Number(row.minContrast.toFixed(2));
  }
  return { theme, width, tableCount: tables.length, tables: visible, findings };
}

export async function withBuiltArticlePage({ slug, root = ROOT }, inspect, missingStyles = new Set()) {
  if (typeof slug !== "string" || !/^(?:20\d{4}-[a-z0-9]+|[a-z][a-z0-9]*)(?:-[a-z0-9]+)*$/.test(slug)) throw new Error("invalid_slug");
  const url = `${ORIGIN}/articles/${slug}/`;
  const dist = realpathSync(path.join(root, "dist"));
  // Read-only static preview with ephemeral browser state and no external
  // network, extensions, browser sign-in, or inherited publishing credentials.
  const envKeys = ["PATH", "SystemRoot", "WINDIR", "TEMP", "TMP", "LOCALAPPDATA", "USERPROFILE", "HOME", "DISPLAY", "LANG"];
  const env = Object.fromEntries(envKeys.filter(key => process.env[key]).map(key => [key, process.env[key]]));
  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch({
    executablePath: chromiumExecutable(),
    headless: true,
    chromiumSandbox: true,
    timeout: 20000,
    env,
    args: ["--disable-background-networking"],
  });
  try {
    const context = await browser.newContext({ colorScheme: "light", serviceWorkers: "block" });
    await context.route("**/*", route => serveBuiltFile(route, dist, missingStyles));
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    // Loading all local article assets can exceed the normal interaction timeout.
    page.setDefaultNavigationTimeout(20000);
    return await inspect(page, url);
  } finally {
    await browser.close();
  }
}

export async function checkBuiltArticleTables({ slug, root = ROOT }) {
  if (typeof slug !== "string" || !/^(?:20\d{4}-[a-z0-9]+|[a-z][a-z0-9]*)(?:-[a-z0-9]+)*$/.test(slug)) throw new Error("invalid_slug");
  const url = `${ORIGIN}/articles/${slug}/`;
  const dist = realpathSync(path.join(root, "dist"));
  const html = path.join(dist, "articles", slug, "index.html");
  const articleHtml = readFileSync(html, "utf8").replace(/<!--[\s\S]*?-->|<(pre|code|script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
  if (!/<table(?=[\s>])/i.test(articleHtml)) return { ok: true, status: "no_tables", url, checks: [] };

  const checks = [];
  const missingStyles = new Set();
  await withBuiltArticlePage({ slug, root }, async page => {
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      for (const theme of ["light", "dark"]) {
        const response = await page.goto(url, { waitUntil: "load" });
        if (response?.status() !== 200) throw new Error("built_article_not_loaded");
        const article = page.locator("article.article-shell .article-content");
        await article.waitFor();
        const renderedCount = await article.locator("table").count();
        if (!renderedCount) throw new Error("expected_article_tables_missing");
        const dark = await page.locator("html").evaluate(element => element.classList.contains("dark"));
        if (dark !== (theme === "dark")) await page.locator("#theme-toggle").click();
        const openDetails = () => article.locator("details").evaluateAll(elements => {
          for (const element of elements) {
            if (element.querySelector("table")) element.open = true;
          }
        });
        await openDetails();
        // モバイルの項目別表示では元の表が閉じている。一覧表を開いて全セルを検査する。
        const openLists = async () => {
          for (const button of await article.locator('.gr-switch button').all()) {
            if (await button.isVisible() && await button.getAttribute("aria-pressed") === "false" &&
                ["一覧表","全項目"].includes((await button.textContent())?.trim())) {
              await button.click();
            }
          }
        };
        await openLists();

        const views = [await page.evaluate(inspectTables, { theme, width })];
        const tabs = await article.locator('[role="tab"][aria-controls]').all();
        for (const tab of tabs) {
          const controlsTables = await tab.evaluate(element => document.getElementById(element.getAttribute("aria-controls"))?.querySelector("table") != null);
          if (!controlsTables || !(await tab.isVisible())) continue;
          await tab.click();
          await openDetails();
          await openLists();
          views.push(await page.evaluate(inspectTables, { theme, width }));
        }
        const covered = new Set(views.flatMap(view => view.tables.map(table => table.index)));
        const findings = views.flatMap(view => view.findings);
        if (covered.size !== renderedCount) findings.push({ check: "unmeasured_tables", measured: covered.size, expected: renderedCount });
        checks.push({ width, theme, tables: views.flatMap(view => view.tables), findings });
      }
    }
  }, missingStyles);
  const ok = missingStyles.size === 0 && checks.every(check => check.findings.length === 0);
  return { ok, status: ok ? "passed" : "failed", url, missingStyles: [...missingStyles], checks };
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const slugIndex = process.argv.indexOf("--slug");
  const slug = slugIndex < 0 ? null : process.argv[slugIndex + 1];
  checkBuiltArticleTables({ slug }).then(result => {
    console.log(JSON.stringify(result, null, 2));
    if (!result.ok) process.exitCode = 1;
  }).catch(error => {
    console.error(`[table-theme-browser-qa] ${error.message}`);
    process.exitCode = 1;
  });
}
