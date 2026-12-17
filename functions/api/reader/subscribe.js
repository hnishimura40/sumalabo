import { origin, json, subscriptionPrefix, readerEndpoint, digest, validPoint, credentials } from "../../../src/lib/reader-notifications.mjs";

export async function onRequest({ request, env }) {
  if (new URL(request.url).origin !== origin) return json({ ok: false }, 404);
  const kv = env.SUMALABO_REVIEW_KV;
  const vapid = credentials(env);
  // Allow opt-out even when the sending credentials have been disabled.
  if (!kv || (request.method !== "DELETE" && !vapid)) return json({ ok: false }, 503);
  if (request.method === "GET") {
    if (!await validPoint(vapid.publicKey)) return json({ ok: false }, 503);
    return json({ ok: true, publicKey: vapid.publicKey });
  }
  if (!["POST", "DELETE"].includes(request.method)) return json({ ok: false }, 405);
  if (request.headers.get("Origin") !== origin || !/^application\/json(?:;|$)/i.test(request.headers.get("Content-Type"))) {
    return json({ ok: false }, 403);
  }
  const size = Number(request.headers.get("Content-Length"));
  if (!size || size > 6144) return json({ ok: false }, 413);
  const sub = await request.json().catch(() => null);
  const endpoint = sub?.endpoint;
  const p256dh = sub?.keys?.p256dh;
  const auth = sub?.keys?.auth;
  if (!readerEndpoint(endpoint) || typeof auth !== "string" || !/^[A-Za-z0-9_-]{22}$/.test(auth)
      || !await validPoint(p256dh)) return json({ ok: false }, 400);

  // A per-subscription key avoids a shared read-modify-write index and requires
  // possession of the subscription secrets to remove a registration.
  const key = subscriptionPrefix + await digest(JSON.stringify([endpoint, p256dh, auth]));
  if (request.method === "DELETE") {
    await kv.delete(key);
  } else {
    const expirationTime = sub.expirationTime ?? null;
    if (expirationTime !== null && (!Number.isSafeInteger(expirationTime) || expirationTime <= Date.now())) {
      return json({ ok: false }, 400);
    }
    const record = { endpoint, keys: { p256dh, auth }, expirationTime, createdAt: Date.now() };
    await kv.put(key, JSON.stringify(record));
  }
  return json({ ok: true });
}
