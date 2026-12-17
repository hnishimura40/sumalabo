import { buildPushPayload } from "@block65/webcrypto-web-push";
import { hasMachineAccess } from "../../../src/lib/review-access.mjs";
import { origin, json, subscriptionPrefix, readerEndpoint, digest, credentials, publicArticle, validSlug } from "../../../src/lib/reader-notifications.mjs";

async function deliver(kv, key, record, message, vapid) {
  if (!record || !readerEndpoint(record.endpoint)) return "skipped";
  if (record.expirationTime != null && record.expirationTime <= Date.now()) {
    await kv.delete(key);
    return "expired";
  }
  const init = await buildPushPayload(message, record, vapid);
  const response = await fetch(record.endpoint, {
    ...init, redirect: "manual", signal: AbortSignal.timeout(8000),
  });
  await response.body?.cancel();
  if (response.ok) return "sent";
  if ([404, 410].includes(response.status)) {
    await kv.delete(key);
    return "expired";
  }
  return "failed";
}

export async function onRequestPost({ request, env }) {
  if (new URL(request.url).origin !== origin) return json({ ok: false }, 404);
  if (!await hasMachineAccess(request, env.REVIEW_NOTIFY_SECRET)) return json({ ok: false }, 401);
  const vapid = credentials(env);
  if (!vapid) return json({ ok: false }, 503);
  const { slug, buildId, cursor } = await request.json().catch(() => null) || {};
  if (!validSlug(slug) || !buildId || (cursor != null && (typeof cursor !== "string" || cursor.length > 2048))) {
    return json({ ok: false }, 400);
  }

  // The caller cannot supply notification content or a target URL.
  const feed = await env.ASSETS.fetch(origin + "/reader-feed.json");
  if (!feed.ok) return json({ ok: false }, 503);
  const current = await feed.json();
  const article = current.articles.find(item => item.slug === slug);
  if (current.buildId !== buildId || !publicArticle(article)) return json({ ok: false }, 409);
  const url = origin + "/articles/" + slug + "/";
  const page = await env.ASSETS.fetch(url, { redirect: "manual" });
  if (page.status !== 200 || !page.headers.get("content-type")?.includes("text/html")
      || !(await page.text()).includes('<link rel="canonical" href="' + url + '"')) return json({ ok: false }, 409);

  const kv = env.SUMALABO_REVIEW_KV;
  const batch = "reader:v1:batch:" + slug + ":" + await digest(cursor || "");
  const previous = await kv.get(batch, "json");
  if (previous) return json({ ok: true, duplicate: true, next: previous.next });
  const list = await kv.list({ prefix: subscriptionPrefix, cursor: cursor || undefined, limit: 15 });
  const next = list.list_complete ? null : list.cursor;
  const keys = list.keys.map(item => item.name);
  const totals = { sent: 0, failed: 0, expired: 0, skipped: 0 };
  if (keys.length) {
    const records = await kv.get(keys, "json");
    const message = {
      data: { slug, title: article.title.slice(0, 260) },
      options: { ttl: 86400, topic: (await digest(slug)).slice(0, 32) },
    };
    // Keep concurrent outgoing connections below the Worker limit.
    for (let i = 0; i < keys.length; i += 5) {
      await Promise.all(keys.slice(i, i + 5).map(async key => {
        const outcome = await deliver(kv, key, records.get(key), message, vapid).catch(() => "failed");
        totals[outcome]++;
      }));
    }
  }
  await kv.put(batch, JSON.stringify({ next }), { expirationTtl: 7 * 86400 });
  return json({ ok: true, next, ...totals });
}
