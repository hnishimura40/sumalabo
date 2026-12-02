import { openReviewStorage, storagePending } from "../../src/lib/review-storage.mjs";
import { hasReviewAccess, unauthorized } from "../../src/lib/review-access.mjs";

// Cloudflare Pages Function: POST /api/veto-preview
//
// 役割 (L1: Autonomy Ladder):
//   veto 窓内の「停止」操作。review item に vetoedAt / status="vetoed" を記録し、
//   auto-phase-b（veto 期限経過後の自動公開）の対象から外す。
//
// PR merge も deploy も行わない「自動公開を止める」だけの安全側アクション。
//
// veto 手段はもう 1 つある: data/automation/autonomy.json の paused: true
// （全体 kill switch。こちらは記事単位ではなく自動運転そのものを止める）。

interface Env {
  REVIEW_NOTIFY_SECRET?: string;
  SUMALABO_REVIEW_KV?: KVNamespace;
}

function json(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!await hasReviewAccess(request, env.REVIEW_NOTIFY_SECRET)) return unauthorized();
  if (!env.SUMALABO_REVIEW_KV) {
    return json({ ok: false, message: "KV namespace SUMALABO_REVIEW_KV is not bound." }, 500);
  }
  const kv = await openReviewStorage(env.SUMALABO_REVIEW_KV);
  if (!kv) return storagePending();
  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, message: "Body must be JSON." }, 400);
  }
  const slug = typeof body?.slug === "string" ? body.slug.trim() : "";
  if (!/^[a-z0-9][a-z0-9-]{0,199}$/i.test(slug)) {
    return json({ ok: false, message: "slugが指定されていないか不正です。" }, 400);
  }

  const key = `review:item:${slug}`;
  let item: Record<string, unknown> = {};
  const raw = await kv.get(key, "text");
  if (!raw) return json({ ok: false, message: "該当するレビュー項目がありません。" }, 404);
  try {
    item = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return json({ ok: false, message: "レビュー項目を読み取れません。" }, 409);
  }
  if (!item || typeof item !== "object" || item.slug !== slug) return json({ ok: false, message: "レビュー項目を読み取れません。" }, 409);
  if (item.status === "vetoed") return json({ ok: true, slug, vetoedAt: item.vetoedAt });
  if (item.status !== "review_waiting" && item.status !== "review") return json({ ok: false, message: "この記事は公開停止の対象外です。" }, 409);
  const now = new Date().toISOString();
  const record = {
    ...item,
    slug,
    status: "vetoed",
    vetoedAt: now,
    updatedAt: now,
  };
  await kv.put(key, JSON.stringify(record));

  return json({
    ok: true,
    slug,
    vetoedAt: now,
    message: "このプレビューの自動公開を停止しました（veto）。",
  });
};
