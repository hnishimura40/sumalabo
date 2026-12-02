import { openReviewStorage, storagePending } from "../../../src/lib/review-storage.mjs";
import { hasReviewAccess, unauthorized } from "../../../src/lib/review-access.mjs";
import { webPushEndpoint } from "../../../src/lib/web-push-endpoint.mjs";

// Cloudflare Pages Function: GET / POST /api/push/subscribe
//
// 役割:
//   PWA画面（/review/）から送られる Web Push subscription オブジェクトを
//   Cloudflare KV `SUMALABO_REVIEW_KV` に保存する。
//
// キー設計:
//   push:subscription:{hash}  → 個別の購読
//   push:subscription:index   → JSON配列のハッシュ一覧
//
// セキュリティ:
//   レビュー担当者の認証を確認し、対応する Web Push サービスの購読だけを保存する。

interface Env {
  REVIEW_NOTIFY_SECRET?: string;
  VAPID_PUBLIC_KEY?: string;
  SUMALABO_REVIEW_KV?: KVNamespace;
}

interface PushSubscriptionJSON {
  endpoint: string;
  expirationTime?: number | null;
  keys?: {
    p256dh?: string;
    auth?: string;
  };
}

function json(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

async function hashEndpoint(endpoint: string): Promise<string> {
  const data = new TextEncoder().encode(endpoint);
  const buf = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(buf);
  let hex = "";
  for (const b of bytes) hex += b.toString(16).padStart(2, "0");
  return hex.slice(0, 32);
}

async function loadIndex(kv: NonNullable<Awaited<ReturnType<typeof openReviewStorage>>>): Promise<string[]> {
  const raw = await kv.get("push:subscription:index", "text");
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((s) => typeof s === "string") : [];
  } catch {
    return [];
  }
}

async function saveIndex(kv: NonNullable<Awaited<ReturnType<typeof openReviewStorage>>>, hashes: string[]): Promise<void> {
  await kv.put("push:subscription:index", JSON.stringify(hashes));
}

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  if (!await hasReviewAccess(request, env.REVIEW_NOTIFY_SECRET)) return unauthorized();
  const publicKey = (env.VAPID_PUBLIC_KEY || "").trim().replace(/=$/, "");
  if (/^[A-Za-z0-9_-]{87}$/.test(publicKey)) {
    try {
      const bytes = Uint8Array.from(atob(publicKey.replace(/-/g, "+").replace(/_/g, "/") + "="), c => c.charCodeAt(0));
      if (bytes[0] === 4) {
        await crypto.subtle.importKey("raw", bytes, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
        return json({ publicKey });
      }
    } catch { /* Configuration error: return only a generic message. */ }
  }
  return json({ ok: false, message: "通知用の公開鍵が設定されていないか、形式が正しくありません。" }, 503);
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!await hasReviewAccess(request, env.REVIEW_NOTIFY_SECRET)) return unauthorized();
  if (!env.SUMALABO_REVIEW_KV) {
    return json({ ok: false, message: "KV namespace SUMALABO_REVIEW_KV is not bound." }, 500);
  }
  const kv = await openReviewStorage(env.SUMALABO_REVIEW_KV);
  if (!kv) return storagePending();
  let body: { subscription?: PushSubscriptionJSON; previousEndpoint?: string } = {};
  try {
    body = (await request.json()) as { subscription?: PushSubscriptionJSON; previousEndpoint?: string };
  } catch {
    return json({ ok: false, message: "Body must be JSON." }, 400);
  }
  const sub = body?.subscription;
  if (!sub || !webPushEndpoint(sub.endpoint) || typeof sub.keys?.p256dh !== "string" || !/^[A-Za-z0-9_-]{87}=?$/.test(sub.keys.p256dh) || typeof sub.keys.auth !== "string" || !/^[A-Za-z0-9_-]{22}(?:==)?$/.test(sub.keys.auth)) {
    return json({ ok: false, message: "subscription（endpoint / keys.p256dh / keys.auth）が不正です。" }, 400);
  }
  const hash = await hashEndpoint(sub.endpoint);
  const record = {
    endpoint: sub.endpoint,
    expirationTime: sub.expirationTime ?? null,
    keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth },
    operatorVerified: true,
    createdAt: new Date().toISOString(),
    hash,
  };
  const idx = await loadIndex(kv);
  const oldHash = webPushEndpoint(body.previousEndpoint) && body.previousEndpoint !== sub.endpoint
    ? await hashEndpoint(body.previousEndpoint!) : null;
  const oldIndex = oldHash ? idx.indexOf(oldHash) : -1;
  if (oldIndex >= 0) idx.splice(oldIndex, 1);
  if (!idx.includes(hash) && idx.length >= 50) {
    // Unconfirmed historical subscriptions must not prevent the operator from enrolling.
    const records = await Promise.all(idx.map(id => kv.get("push:subscription:" + id, "json")));
    const inactive = records.findIndex(record => !(record as { operatorVerified?: boolean } | null)?.operatorVerified);
    if (inactive < 0) return json({ ok: false, message: "購読数が上限に達しました。" }, 409);
    idx.splice(inactive, 1);
  }
  await kv.put(`push:subscription:${hash}`, JSON.stringify(record));
  if (!idx.includes(hash) || oldIndex >= 0) {
    if (!idx.includes(hash)) idx.unshift(hash);
    await saveIndex(kv, idx);
  }
  if (oldHash && oldIndex >= 0) await kv.delete("push:subscription:" + oldHash);
  return json({ ok: true, hash });
};
