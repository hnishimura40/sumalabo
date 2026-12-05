import { existsSync, readFileSync, realpathSync, statSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { scanTableThemeStyles } from "./table-theme-check.mjs";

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

  const visible = [];
  for (const [index, table] of tables.entries()) {
    if (!table.getClientRects().length) continue;
    const label = table.caption?.textContent.trim() || table.rows[0]?.textContent.trim().replace(/\s+/g, " ").slice(0, 120) || `table ${index + 1}`;
    const row = { index: index + 1, label, minContrast: null, textRuns: 0 };
    visible.push(row);
    for (const node of [table, ...table.querySelectorAll("caption, colgroup, col, thead, tbody, tfoot, tr, th, td")]) {
      const style = getComputedStyle(node);
      if (rgba(style.backgroundColor)[3] > 0 || style.backgroundImage !== "none") {
        findings.push({ check: "table_fill", table: index + 1, element: node.tagName });
        break;
      }
    }

    const walker = document.createTreeWalker(table, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode;
      const element = text.parentElement;
      if (!text.textContent.trim() || !element?.closest("th, td, caption")) continue;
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
      if (theme === "light" && front.some((value, i) => value !== (i === 3 ? 1 : 0))) {
        findings.push({ check: "light_text_not_black", color: style.webkitTextFillColor || style.color, ...ref });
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

export async function checkBuiltArticleTables({ slug, root = ROOT }) {
  if (!/^20\d{4}-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug || "")) throw new Error("invalid_slug");
  const url = `${ORIGIN}/articles/${slug}/`;
  const dist = realpathSync(path.join(root, "dist"));
  const html = path.join(dist, "articles", slug, "index.html");
  const tableCount = scanTableThemeStyles(readFileSync(html, "utf8")).tables;
  if (!tableCount) return { ok: true, status: "no_tables", url, checks: [] };

  const checks = [];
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
  const missingStyles = new Set();
  try {
    const context = await browser.newContext({ colorScheme: "light", serviceWorkers: "block" });
    await context.route("**/*", route => serveBuiltFile(route, dist, missingStyles));
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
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
        const views = [await page.evaluate(inspectTables, { theme, width })];
        const tabs = await article.locator('[role="tab"][aria-controls]').all();
        for (const tab of tabs) {
          const controlsTables = await tab.evaluate(element => document.getElementById(element.getAttribute("aria-controls"))?.querySelector("table") != null);
          if (!controlsTables || !(await tab.isVisible())) continue;
          await tab.click();
          await openDetails();
          views.push(await page.evaluate(inspectTables, { theme, width }));
        }
        const covered = new Set(views.flatMap(view => view.tables.map(table => table.index)));
        const findings = views.flatMap(view => view.findings);
        if (covered.size !== renderedCount) findings.push({ check: "unmeasured_tables", measured: covered.size, expected: renderedCount });
        checks.push({ width, theme, tables: views.flatMap(view => view.tables), findings });
      }
    }
  } finally {
    await browser.close();
  }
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
