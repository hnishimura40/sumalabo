// After npm run build. Set WEBKIT_EXECUTABLE_PATH for an existing WebKit installation.
// The WebKit regression cannot be detected with scrollWidth or Chromium alone.
import { realpathSync } from 'node:fs';
import { webkit } from 'playwright-core';
import { previewOrigin, serveBuiltFile } from '../sumahon/table-theme-browser-qa.mjs';

const dist = realpathSync(new URL('../../dist/', import.meta.url));
const missing = new Set();
const browser = await webkit.launch({ headless: true, executablePath: process.env.WEBKIT_EXECUTABLE_PATH || undefined });
const errors = [];
let checks = 0;

function inspect() {
  const findings = [];
  if (document.documentElement.scrollWidth > innerWidth + 1) findings.push('horizontal overflow');
  const labels = document.querySelectorAll('#ai-types summary');
  if (location.pathname === '/ai/' && labels.length !== 4) findings.push('missing type summaries');
  for (const el of labels) {
    const range = document.createRange();
    // Measure glyphs only. A flex child and a wbr have their own line boxes.
    const rows = new Set();
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      range.selectNodeContents(node);
      for (const rect of range.getClientRects()) {
        if (rect.width && rect.height) rows.add(Math.round(rect.top));
      }
    }
    if (rows.size !== 1 || el.scrollWidth > el.clientWidth + 1) findings.push(el.textContent);
  }
  return findings;
}

try {
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width: 393, height: 852 }, locale: 'ja-JP',
      isMobile: true, hasTouch: true, serviceWorkers: 'block', colorScheme: theme });
    await page.route('**/*', route => serveBuiltFile(route, dist, missing));
    await page.addInitScript(value => {
      localStorage.setItem('sumalabo-theme', value);
      localStorage.setItem('sumalabo-feature-theme', value);
    }, theme);
    for (const path of ['/ai/', '/articles/202605-100-dollar-ai-monthly-plan-comparison/',
      '/articles/202612-nano-banana-3-new-year-card-comparison/']) {
      const response = await page.goto(previewOrigin + path);
      if (!response?.ok()) throw Error('Missing build output for ' + path);
      await page.evaluate(() => document.fonts.ready);
      for (const width of [320, 375, 390, 393, 430]) {
        await page.setViewportSize({ width, height: 852 });
        const findings = await page.evaluate(inspect);
        if (findings.length) errors.push({ path, width, theme, findings });
        checks++;
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify({ checks, errors, missingStyles: [...missing] }));
if (missing.size || errors.length) process.exitCode = 1;
