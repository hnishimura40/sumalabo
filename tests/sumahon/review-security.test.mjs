import test from "node:test";
import vm from "node:vm";
import { readFileSync } from "node:fs";
import { notifyReviewReady } from "../../scripts/sumahon/notify-review-ready.mjs";
import assert from "node:assert/strict";
import { issueOperatorCode, hasReviewAccess } from "../../src/lib/review-access.mjs";
import { openReviewStorage, baselineKey } from "../../src/lib/review-storage.mjs";
import { migrateReviewStorage } from "../../src/lib/review-storage-migration.mjs";
import { onRequest as migrationRoute } from "../../functions/api/review-storage-migration.ts";
import { reviewApiHeaders } from "../../scripts/run/review-api-headers.mjs";
import { onRequestGet as list, onRequestPost as updateItem } from "../../functions/api/review-items.ts";
import { onRequestPost as veto } from "../../functions/api/veto-preview.ts";
import { enableReviewPush } from "../../public/review-push.js";
import { onRequestGet as registrationSettings, onRequestPost as register } from "../../functions/api/push/subscribe.ts";
import { onRequestPost as notify } from "../../functions/api/push/notify-review-ready.ts";
import { onRequestPost as check } from "../../functions/api/push/check-secret.ts";
import { onRequest as verify } from "../../functions/api/verify-publication.ts";

const site = "https://sumalabo.com";
const secret = "unit-test-machine-credential";
const machine = { "X-Notify-Secret": secret };
const code = { "X-Review-Operator": await issueOperatorCode(secret) };
const subscription = {
  endpoint: "https://web.push.apple.com/fixture",
  keys: { p256dh: "A".repeat(87), auth: "A".repeat(22) },
};

function storage(initialized = true) {
  const items = new Map();
  if (initialized) items.set(baselineKey, JSON.stringify({ version: 2, records: {} }));
  return {
    items,
    async list({ prefix }) {
      return { keys: [...items.keys()].filter(key => key.startsWith(prefix)).map(name => ({ name })), list_complete: true };
    },
    async get(key, type) {
      if (Array.isArray(key)) return new Map(key.map(k => [k, items.get(k) ?? null]));
      const value = items.get(key) ?? null;
      return type === "json" && value !== null ? JSON.parse(value) : value;
    },
    async put(key, value) { items.set(key, value); },
    async delete(key) { items.delete(key); },
  };
}

function context(path, headers = {}, body, kv = storage()) {
  const init = body === undefined ? { headers } : { method: "POST", headers, body: JSON.stringify(body) };
  return { request: new Request(new URL(path, site), init), env: { SUMALABO_REVIEW_KV: kv, REVIEW_NOTIFY_SECRET: secret } };
}

test("browser codes are scoped to their origin, time window and operator role", async () => {
  assert.equal(await hasReviewAccess(context("/", code).request, secret), true);
  const preview = "https://fixture.sumalabo.pages.dev";
  assert.equal(await hasReviewAccess(context(preview, code).request, secret), false);
  assert.equal(await hasReviewAccess(context(preview, { "X-Review-Operator": await issueOperatorCode(secret, preview) }).request, secret), true);
  const expired = await issueOperatorCode(secret, site, Date.now() - 25 * 3600000);
  assert.equal(await hasReviewAccess(context("/", { "X-Review-Operator": expired }).request, secret), false);
  await assert.rejects(issueOperatorCode(secret, "https://example.org"));
  assert.deepEqual(reviewApiHeaders("https://example.org/api/review-items", secret), {});
  assert.deepEqual(reviewApiHeaders(site + "/api/review-items", secret), machine);
  assert.deepEqual(await (await check(context("/", code, {}))).json(), { ok: false, matched: false });
  assert.equal((await check(context("/", machine, {}))).status, 200);
});

test("operator-only routes reject unauthenticated access before using storage", async () => {
  for (const handler of [list, veto, register, registrationSettings]) {
    const c = context("/");
    c.env.SUMALABO_REVIEW_KV = undefined;
    assert.equal((await handler(c)).status, 401);
  }
  const kw = storage();
  const live = await openReviewStorage(kw);
  await live.put("review:index", '["fixture"]');
  await live.put("review:item:fixture", '{"slug":"fixture","status":"review_waiting"}');
  assert.equal((await (await list(context("/", machine, undefined, kw))).json()).items.length, 1);
  assert.equal((await veto(context("/", code, { slug: "missing" }, kw))).status, 404);
  assert.equal((await veto(context("/", code, { slug: "fixture" }, kw))).status, 200);
  const stopped = await live.get("review:item:fixture", "json");
  assert.equal(stopped.status, "vetoed");
  assert.equal((await (await veto(context("/", code, { slug: "fixture" }, kw))).json()).vetoedAt, stopped.vetoedAt);
  await live.put("review:item:fixture", '{"slug":"fixture","status":"published"}');
  assert.equal((await veto(context("/", code, { slug: "fixture" }, kw))).status, 409);
});

test("Web Push requires verified registrations and dispatches only to supported services", async t => {
  const kv = storage();
  const keypair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const env = {
    VAPID_PUBLIC_KEY: Buffer.from(await crypto.subtle.exportKey("raw", keypair.publicKey)).toString("base64url"),
    VAPID_PRIVATE_KEY: (await crypto.subtle.exportKey("jwk", keypair.privateKey)).d,
    VAPID_SUBJECT: "mailto:fixture@example.invalid",
  };
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, init) => {
    calls.push(String(url));
    assert.equal(init.redirect, "error");
    return new Response(null, { status: 201 });
  });
  function send() {
    const c = context("/", machine, {}, kv);
    Object.assign(c.env, env);
    return notify(c);
  }
  const live = await openReviewStorage(kv);
  await live.put("push:subscription:index", '["legacy","unsupported"]');
  await live.put("push:subscription:legacy", JSON.stringify(subscription));
  await live.put("push:subscription:unsupported", JSON.stringify({ ...subscription, operatorVerified: true, endpoint: "https://example.org/fixture" }));
  assert.equal((await (await send()).json()).sent, 0);
  assert.equal((await register(context("/", code, { subscription: { ...subscription, endpoint: "https://example.org/fixture" } }, kv))).status, 400);
  assert.equal((await register(context("/", code, { subscription }, kv))).status, 200);
  assert.equal((await (await send()).json()).sent, 1);
  assert.deepEqual(calls, [subscription.endpoint]);
});

test("public publication checks never modify KV, and machine verification retains the update", async t => {
  const kv = storage();
  const live = await openReviewStorage(kv);
  await live.put("review:item:fixture", '{"slug":"fixture","status":"review"}');
  t.mock.method(globalThis, "fetch", async () => new Response('<title>Fixture</title><article class="article-shell"><a href="/articles/fixture/"><img src="/images/thumbnails/fixture.webp"></a></article>'));
  assert.equal((await verify(context("/api/verify-publication?slug=fixture", {}, undefined, kv))).status, 200);
  assert.equal((await live.get("review:item:fixture", "json")).status, "review");
  assert.equal((await verify(context("/api/verify-publication?slug=fixture", machine, undefined, kv))).status, 200);
  assert.equal((await live.get("review:item:fixture", "json")).status, "published");
});

test("notification links only open the review page or an article at a known site", () => {
  const worker = readFileSync(new URL("../../public/sw.js", import.meta.url), "utf8");
  const scope = { URL, self: { location: new URL(site), addEventListener() {} } };
  vm.runInNewContext(worker, scope);
  assert.equal(scope.reviewNotificationUrl("/review/?example=fixture"), site + "/review/");
  assert.equal(scope.reviewNotificationUrl("https://example.org/articles/fixture/"), "/review/");
  assert.equal(scope.reviewNotificationUrl("https://fixture.sumalabo.pages.dev/articles/item/#fixture"), "https://fixture.sumalabo.pages.dev/articles/item/");
});

test("the notification CLI declines an untrusted destination before making a request", async t => {
  const calls = t.mock.method(globalThis, "fetch", () => { throw new Error("unexpected outbound request"); });
  const result = await notifyReviewReady({ item: { slug: "fixture" }, apiUrl: "https://example.org/", secret });
  assert.equal(result.reason, "untrusted_api_target");
  assert.equal(calls.mock.callCount(), 0);
  assert.equal(JSON.stringify(result).includes(secret), false);
});

test("cutover imports legacy review history once, preserves live changes and retires the old index separately", async () => {
  const kv = storage(false);
  const fixture = JSON.stringify({ slug: "fixture", status: "review_waiting" });
  await kv.put("review:index", '["fixture"]');
  await kv.put("review:item:fixture", fixture);
  await kv.put("review:item:orphan", '{"slug":"orphan","status":"vetoed"}');
  await kv.put("push:subscription:index", '["legacy"]');
  assert.equal((await list(context("/", machine, undefined, kv))).status, 503);
  assert.equal((await migrationRoute(context("/", machine, undefined, kv))).status, 405);
  assert.equal((await migrationRoute(context("/", code, { action: "inspect" }, kv))).status, 401);
  const first = await migrateReviewStorage(kv, "inspect");
  assert.equal(first.result.counts.records, 2);
  assert.equal(first.result.counts.stopped, 1);
  assert.equal(await kv.get(baselineKey), null);
  await kv.put("review:item:fixture", JSON.stringify({ slug: "fixture", status: "vetoed" }));
  assert.equal((await migrateReviewStorage(kv, "activate", first.result.fingerprint)).status, 409);
  await kv.put("review:item:fixture", fixture);
  assert.equal((await migrateReviewStorage(kv, "activate", first.result.fingerprint)).status, 200);
  const v2 = await openReviewStorage(kv);
  assert.equal(await v2.get("push:subscription:index"), null);
  assert.equal(await v2.get("review:item:fixture"), fixture);
  assert.equal((await list(context("/", machine, undefined, kv))).status, 200);
  await veto(context("/", code, { slug: "fixture" }, kv));
  await migrateReviewStorage(kv, "activate", first.result.fingerprint);
  await updateItem(context("/", machine, { item: { slug: "fixture", status: "review_waiting" } }, kv));
  assert.equal((await v2.get("review:item:fixture", "json")).status, "vetoed");
  assert.equal(await kv.get("review:index"), '["fixture"]');
  assert.equal((await migrateReviewStorage(kv, "retire-index", first.result.fingerprint)).result.state, "retired");
  assert.equal(await kv.get("review:index"), "[]");
  assert.equal(await kv.get("review:item:fixture"), fixture);
  assert.equal(await v2.get("review:index"), '["fixture"]');
  await kv.put("review:item:fixture", '{"slug":"fixture","status":"published"}');
  assert.equal((await v2.get("review:item:fixture", "json")).status, "vetoed");
});

test("registration settings return only a valid runtime public key to an operator", async () => {
  const c = context("/", code);
  const keypair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const publicKey = Buffer.from(await crypto.subtle.exportKey("raw", keypair.publicKey)).toString("base64url");
  c.env.VAPID_PUBLIC_KEY = publicKey;
  c.env.VAPID_PRIVATE_KEY = "fixture-private-field";
  const response = await registrationSettings(c);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), { publicKey });
  c.env.VAPID_PUBLIC_KEY = "A".repeat(87);
  assert.equal((await registrationSettings(c)).status, 503);
  delete c.env.VAPID_PUBLIC_KEY;
  assert.equal((await registrationSettings(c)).status, 503);
});

test("iOS permission starts inside the click and a valid existing subscription is re-registered", async () => {
  const calls = [];
  const key = Uint8Array.from({ length: 65 }, (_, i) => i);
  const notifications = { permission: "default", requestPermission() { calls.push("permission"); return Promise.resolve("granted"); } };
  const sub = { options: { applicationServerKey: key.buffer }, toJSON: () => subscription };
  const registration = { pushManager: { getSubscription: async () => sub } };
  const result = enableReviewPush(notifications, async () => registration, async (url, init) => {
    assert.equal(url, "/api/push/subscribe");
    calls.push(init?.method || "GET");
    if (!init) return Response.json({ publicKey: Buffer.from(key).toString("base64url") });
    assert.deepEqual(JSON.parse(init.body), { subscription });
    return Response.json({ ok: true });
  });
  assert.deepEqual(calls, ["permission"]);
  await result;
  assert.deepEqual(calls, ["permission", "GET", "POST"]);
});

test("key rotation replaces the existing endpoint after an authenticated config read", async () => {
  const kv = storage();
  const live = await openReviewStorage(kv);
  const first = await register(context("/", code, { subscription }, kv));
  const oldHash = (await first.json()).hash;
  const key = Uint8Array.from({ length: 65 }, (_, i) => i);
  const updated = { ...subscription, endpoint: "https://web.push.apple.com/updated" };
  let old = { options: { applicationServerKey: new Uint8Array(65) }, endpoint: subscription.endpoint, unsubscribe: async () => { old = null; return true; } };
  const manager = {
    getSubscription: async () => old,
    subscribe: async options => {
      assert.deepEqual(options.applicationServerKey, key);
      return { toJSON: () => updated };
    },
  };
  await enableReviewPush({ permission: "granted" }, async () => ({ pushManager: manager }), async (url, init) => {
    if (!init) return Response.json({ publicKey: Buffer.from(key).toString("base64url") });
    return register(context(url, code, JSON.parse(init.body), kv));
  });
  assert.equal(old, null);
  assert.equal(await live.get("push:subscription:" + oldHash), null);
  const [newHash] = await live.get("push:subscription:index", "json");
  assert.equal((await live.get("push:subscription:" + newHash, "json")).endpoint, updated.endpoint);
});

test("an unauthenticated config response leaves the existing browser subscription intact", async () => {
  let registrationRead = false;
  const read = async () => { registrationRead = true; };
  await assert.rejects(enableReviewPush({ permission: "granted" }, read, async () => Response.json({ message: "fixture-auth" }, { status: 401 })), /fixture-auth/);
  assert.equal(registrationRead, false);
});
