// Exercise the built site offline. No real permission prompts, subscriptions, or network access.
import { chromium } from "playwright-core";
import { existsSync } from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { origin } from "../../src/lib/reader-notifications.mjs";

const dist = path.resolve("dist");
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || "chrome", headless: true });
try {
  for (const [mode, route, width] of [
    ["android", "/", 360], ["ios", "/", 375], ["standalone", "/articles/", 390],
    ["blocked", "/", 320], ["failure", "/articles/", 1280], ["preview", "/", 390],
  ]) {
    const page = await browser.newPage({ viewport: { width, height: 840 }, serviceWorkers: "block" });
    page.setDefaultTimeout(6000);
    const host = mode === "preview" ? "https://preview.sumalabo.pages.dev" : origin;
    const calls = [];
    await page.route("**/*", async handler => {
      const req = handler.request();
      const url = new URL(req.url());
      if (url.origin !== host) return handler.abort();
      if (url.pathname === "/api/reader/subscribe") {
        calls.push(req.method());
        if (mode === "failure" && req.method() === "POST") return handler.fulfill({ status: 503, json: { ok: false } });
        return handler.fulfill({ json: { ok: true, publicKey: "A".repeat(87) } });
      }
      const file = path.resolve(dist, "." + url.pathname + (url.pathname.endsWith("/") ? "index.html" : ""));
      if (file.startsWith(dist + path.sep) && existsSync(file)) return handler.fulfill({ path: file });
      return handler.abort();
    });
    await page.addInitScript(mode => {
      const isApple = ["ios", "standalone"].includes(mode);
      Object.defineProperty(navigator, "userAgent", { value: isApple ? "iPhone" : "Android" });
      Object.defineProperty(navigator, "standalone", { value: mode === "standalone" });
      if (mode === "standalone") localStorage.setItem("sumalabo-theme", "dark");
      window.eventsSeen = [];
      Object.defineProperty(window, "Notification", { value: {
        permission: mode === "blocked" ? "denied" : "default",
        requestPermission() {
          window.eventsSeen.push(navigator.userActivation.isActive ? "tap" : "no-tap");
          return Promise.resolve("granted");
        },
      } });
      const sub = {
        toJSON: () => ({ endpoint: "test" }),
        unsubscribe: async () => { window.eventsSeen.push("unsubscribe"); return true; },
      };
      Object.defineProperty(navigator, "serviceWorker", { value: {
        getRegistration: async () => ({ scope: location.origin + "/", pushManager: {
          getSubscription: async () => { window.eventsSeen.push("operator"); return sub; },
        } }),
        register: async (script, opts) => {
          window.eventsSeen.push(script, opts.scope);
          return { active: true, pushManager: { subscribe: async () => sub } };
        },
      } });
    }, mode);
    await page.goto(host + route, { waitUntil: "load" });
    const panel = page.locator("[data-reader-push]");
    const button = panel.locator("button");
    assert.equal(await panel.count(), 1);
    if (mode === "standalone") assert.ok(await page.locator("html.dark").count());
    if (mode === "preview") {
      assert.ok(await panel.isHidden());
    } else {
      await panel.waitFor();
      assert.ok(await panel.evaluate(el => el.scrollWidth <= el.clientWidth && el.getBoundingClientRect().right <= innerWidth));
      if (mode === "ios" || mode === "blocked") {
        assert.ok(await button.isHidden());
        assert.match(await panel.innerText(), mode === "ios" ? /ホーム画面に追加/ : /ブロック/);
      } else {
        assert.deepEqual(calls, []);
        assert.equal(await button.innerText(), "新着通知を受け取る");
        await button.click();
        if (mode === "failure") {
          await panel.getByText(/登録できませんでした/).waitFor();
          assert.deepEqual(calls, ["GET", "POST"]);
        } else {
          await panel.getByText("通知を解除する").click();
          await panel.getByText(/解除しました/).waitFor();
          assert.deepEqual(calls, ["GET", "POST", "DELETE"]);
        }
        assert.deepEqual(await page.evaluate(() => window.eventsSeen), ["tap", "/reader-push/sw.js", "/reader-push/", "unsubscribe"]);
      }
    }
    console.log(mode, width, "OK");
    await page.close();
  }
} finally { await browser.close(); }
