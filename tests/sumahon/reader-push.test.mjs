import { test } from "node:test";
import assert from "node:assert/strict";
import { createECDH, randomBytes, hkdfSync, createDecipheriv } from "node:crypto";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { onRequest as subscribe } from "../../functions/api/reader/subscribe.js";
import { onRequestPost as notify } from "../../functions/api/reader/notify.js";
import { origin, subscriptionPrefix } from "../../src/lib/reader-notifications.mjs";
import { newArticles, notifyReaders, canNotify } from "../../scripts/automation/reader-notify.mjs";

const pair = () => {
  const key = createECDH("prime256v1");
  key.generateKeys();
  return key;
};
const server = pair();
const client = pair();
const subscription = {
  endpoint: "https://web.push.apple.com/test-only",
  keys: { p256dh: client.getPublicKey().toString("base64url"), auth: randomBytes(16).toString("base64url") },
};
const article = { slug: "sample", title: "スマホの選び方", published: Date.now() - 30000 };
const current = { buildId: "new", articles: [article] };
const previous = { buildId: "old", articles: [{ slug: "older" }] };
const dispatch = { buildId: "new", slug: "sample" };
function fixture() {
  const db = new Map();
  const kv = {
    get: async name => Array.isArray(name) ? new Map(name.map(k => [k, db.get(k)])) : db.get(name),
    put: async (key, value) => db.set(key, JSON.parse(value)),
    delete: async key => db.delete(key),
    list: async ({ prefix, cursor, limit }) => {
      const start = Number(cursor || 0);
      const keys = [...db.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name }));
      return { keys: keys.slice(start, start + limit), list_complete: keys.length <= start + limit, cursor: String(start + limit) };
    },
  };
  const env = {
    SUMALABO_REVIEW_KV: kv, REVIEW_NOTIFY_SECRET: randomBytes(32).toString("hex"),
    VAPID_PUBLIC_KEY: server.getPublicKey().toString("base64url"),
    VAPID_PRIVATE_KEY: Buffer.from(server.getPrivateKey().toString("hex").padStart(64, "0"), "hex").toString("base64url"),
    VAPID_SUBJECT: "mailto:test@example.org",
    ASSETS: { fetch: async url => url.endsWith(".json") ? Response.json(current)
      : new Response('<link rel="canonical" href="' + url + '">', { headers: { "Content-Type": "text/html" } }) },
  };
  const register = (method = "POST", data = subscription, source = origin) => {
    const body = method === "GET" ? undefined : JSON.stringify(data);
    const headers = { Origin: source, "Content-Type": "application/json", "Content-Length": String(body?.length || 0) };
    return subscribe({ env, request: new Request(origin + "/api/reader/subscribe", { method, headers, body }) });
  };
  const call = (data = dispatch, token = env.REVIEW_NOTIFY_SECRET, host = origin) =>
    notify({ env, request: new Request(host + "/api/reader/notify", {
      method: "POST", headers: { "X-Notify-Secret": token }, body: JSON.stringify(data),
    }) });
  return { db, env, register, call };
}

test("only verified production deployments with genuinely new public articles qualify", () => {
  const ok = { steps: { verify: { status: "ok" }, postPublishVerify: { status: "ok" } } };
  assert.equal(canNotify({}, ok), true);
  for (const flag of ["dryRun", "noVerify", "skipPostVerify", "skipWrangler", "verifyUrl"]) {
    assert.equal(canNotify({ [flag]: true }, ok), false);
  }
  assert.equal(canNotify({}, { ...ok, errorReason: "rollback" }), false);
  assert.equal(canNotify({}, { steps: {} }), false);
  assert.throws(() => newArticles(null, current));
  assert.throws(() => newArticles({ buildId: "old", articles: [] }, current));
  assert.deepEqual(newArticles(previous, { ...current, articles: [
    { ...article, slug: "older" }, { slug: "review" }, { ...article, published: Date.now() + 10000 }, article,
  ] }), [article]);
});

test("public registration is same-origin and scoped to one subscription, separate from operator data", async () => {
  const { env, db, register } = fixture();
  assert.deepEqual(await (await register("GET")).json(), { ok: true, publicKey: env.VAPID_PUBLIC_KEY });
  assert.equal((await register("POST", subscription, "https://example.org")).status, 403);
  for (const endpoint of ["http://web.push.apple.com/path", "https://example.org/", "https://fcm.googleapis.com/other"]) {
    assert.equal((await register("POST", { ...subscription, endpoint })).status, 400);
  }
  assert.equal((await register("POST", { ...subscription, keys: { ...subscription.keys, p256dh: "A".repeat(87) } })).status, 400);
  assert.equal((await register()).status, 200);
  assert.equal((await register()).status, 200);
  assert.equal(db.size, 1);
  assert.ok([...db.keys()][0].startsWith(subscriptionPrefix));
  await register("DELETE", { ...subscription, keys: { ...subscription.keys, auth: randomBytes(16).toString("base64url") } });
  assert.equal(db.size, 1);
  delete env.VAPID_PRIVATE_KEY;
  assert.equal((await register("GET")).status, 503);
  await register("DELETE");
  assert.equal(db.size, 0);
});

test("reject unauthenticated sends, preview origins, stale builds and unlisted slugs", async () => {
  const { call, env } = fixture();
  assert.equal((await call(dispatch, "wrong")).status, 401);
  assert.equal((await call(dispatch, undefined, "https://test.sumalabo.pages.dev")).status, 404);
  assert.equal((await call({ ...dispatch, buildId: "old" })).status, 409);
  assert.equal((await call({ ...dispatch, slug: "not-listed" })).status, 409);
  env.ASSETS.fetch = async url => url.endsWith(".json") ? Response.json(current) : new Response("", { status: 404 });
  assert.equal((await call()).status, 409);
});

// Independently open the RFC 8291 payload with the test browser's private key.
function readPush(bytes) {
  const body = Buffer.from(bytes);
  const sender = body.subarray(21, 86);
  const info = Buffer.concat([Buffer.from("WebPush: info\0"), client.getPublicKey(), sender]);
  const ikm = hkdfSync("sha256", client.computeSecret(sender), Buffer.from(subscription.keys.auth, "base64url"), info, 32);
  const derive = (name, size) => hkdfSync("sha256", ikm, body.subarray(0, 16), "Content-Encoding: " + name + "\0", size);
  const decipher = createDecipheriv("aes-128-gcm", derive("aes128gcm", 16), derive("nonce", 12));
  decipher.setAuthTag(body.subarray(-16));
  const clear = Buffer.concat([decipher.update(body.subarray(86, -16)), decipher.final()]);
  return JSON.parse(clear.toString().replace(/\x02\x00*$/, ""));
}

test("encrypted reader batches use only published data and ignore review subscriptions and repeats", async t => {
  const { register, call, db, env } = fixture();
  db.set("operator:v2:live:push:subscription:test", subscription);
  for (let n = 0; n < 16; n++) await register("POST", { ...subscription, endpoint: subscription.endpoint + n });
  const sent = [];
  t.mock.method(globalThis, "fetch", async (url, init) => {
    sent.push({ url, init });
    return new Response(null, { status: 201 });
  });
  const send = async (url, init) => notify({ request: new Request(url, init), env });
  const summary = await notifyReaders(previous, current, env.REVIEW_NOTIFY_SECRET, send);
  assert.equal(summary.sent, 16);
  assert.equal(new Set(sent.map(item => item.url)).size, 16);
  const { init } = sent[0];
  assert.match(init.headers.authorization, /^vapid t=/);
  assert.equal(init.headers["content-encoding"], "aes128gcm");
  assert.equal(init.redirect, "manual");
  assert.deepEqual(readPush(init.body), { slug: article.slug, title: article.title });
  assert.equal((await (await call()).json()).duplicate, true);
  assert.equal(sent.length, 16);
});

test("expired subscriptions are removed while transient failures remain registered", async t => {
  const { register, call, db } = fixture();
  await register();
  await register("POST", { ...subscription, endpoint: subscription.endpoint + "2" });
  t.mock.method(globalThis, "fetch", async url => new Response(null, { status: url.endsWith("2") ? 503 : 410 }));
  const result = await (await call()).json();
  assert.equal(result.expired, 1);
  assert.equal(result.failed, 1);
  assert.equal([...db.keys()].filter(key => key.startsWith(subscriptionPrefix)).length, 1);
});

test("reader worker opens only public articles or their list, never a review or external URL", async () => {
  const handlers = {};
  let notification, link;
  const self = {
    location: { origin }, addEventListener: (event, fn) => { handlers[event] = fn; },
    registration: { showNotification: (_, options) => { notification = options; } },
    clients: { matchAll: async () => [], openWindow: url => { link = url; } },
  };
  vm.runInNewContext(readFileSync(new URL("../../public/reader-push/sw.js", import.meta.url), "utf8"), { self, URL });
  for (const slug of ["sample", "../review", "https://example.org/"]) {
    let done;
    const waitUntil = promise => { done = promise; };
    handlers.push({ data: { json: () => ({ slug, title: article.title }) }, waitUntil });
    assert.equal(notification.body, article.title);
    handlers.notificationclick({ notification: { ...notification, close() {} }, waitUntil });
    await done;
    assert.equal(link, origin + (slug === "sample" ? "/articles/sample/" : "/articles/"));
  }
});
