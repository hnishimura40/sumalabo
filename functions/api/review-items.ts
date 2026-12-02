import { openReviewStorage, storagePending } from "../../src/lib/review-storage.mjs";
import { hasMachineAccess, hasReviewAccess, unauthorized } from "../../src/lib/review-access.mjs";

// Cloudflare Pages Function: GET / POST /api/review-items
//
// 役割:
//   GET: 確認待ち記事一覧を返す（review画面が読む）
//   POST: 自動処理側（Windowsタスク / Claude Code）から確認待ち記事を登録する
//
// ストレージ:
//   Cloudflare KV namespace `SUMALABO_REVIEW_KV` を使用
//   キー設計:
//     review:item:{slug}   → 個別の確認待ち記事
//     review:index         → JSON配列の slug 一覧（新しい順）
//
// セキュリティ:
//   POST は REVIEW_NOTIFY_SECRET ヘッダーまたはBodyのsecret一致を必須
//   GET は運営者コードまたは自動処理用の認証が必要。

interface ReviewItem {
  slug: string;
  title?: string;
  branch?: string;
  previewUrl?: string;
  prUrl?: string;
  thumbnail?: string;
  status?: string;
  sourceCheckPassed?: boolean;
  createdAt?: string;
  updatedAt?: string;
  // L1 (Autonomy Ladder): veto 窓と監査情報
  previewReadyAt?: string;
  vetoDeadline?: string;
  vetoedAt?: string;
  autonomyLevel?: number;
  trigger?: string;
}

interface Env {
  SUMALABO_REVIEW_KV?: KVNamespace;
  REVIEW_NOTIFY_SECRET?: string;
}

function json(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function getProvidedSecret(request: Request, body: Record<string, unknown>): string {
  return (
    request.headers.get("X-Notify-Secret") ||
    request.headers.get("x-notify-secret") ||
    (typeof body.secret === "string" ? body.secret : "") ||
    ""
  );
}

async function loadIndex(kv: NonNullable<Awaited<ReturnType<typeof openReviewStorage>>>): Promise<string[]> {
  const raw = await kv.get("review:index", "text");
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((s) => typeof s === "string") : [];
  } catch {
    return [];
  }
}

async function saveIndex(kv: NonNullable<Awaited<ReturnType<typeof openReviewStorage>>>, slugs: string[]): Promise<void> {
  await kv.put("review:index", JSON.stringify(slugs));
}

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  if (!await hasReviewAccess(request, env.REVIEW_NOTIFY_SECRET)) return unauthorized();
  const kv = await openReviewStorage(env.SUMALABO_REVIEW_KV);
  if (!kv) return storagePending();
  const slugs = await loadIndex(kv);
  const rows = await kv.getMany(slugs.map(slug => "review:item:" + slug));
  const items: ReviewItem[] = [];
  for (const raw of rows.values()) {
    if (raw) {
      try { items.push(JSON.parse(raw)); } catch { /* ignore malformed rows */ }
    }
  }
  return json({ items });
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, message: "Body must be JSON." }, 400);
  }

  if (!body || typeof body !== "object") return json({ ok: false, message: "Body must be JSON." }, 400);
  const providedSecret = getProvidedSecret(request, body);
  if (!await hasMachineAccess(request, env.REVIEW_NOTIFY_SECRET, providedSecret)) {
    return json({ ok: false, message: "secretが一致しません。" }, 401);
  }

  const kv = await openReviewStorage(env.SUMALABO_REVIEW_KV);
  if (!kv) return storagePending();
  const item = (body.item || body) as Record<string, unknown>;
  const slug = typeof item.slug === "string" ? item.slug.trim() : "";
  if (!/^[a-z0-9][a-z0-9-]{0,199}$/i.test(slug)) {
    return json({ ok: false, message: "slugが指定されていません。" }, 400);
  }
  const previous = await kv.get("review:item:" + slug, "json") as ReviewItem | null;
  const now = new Date().toISOString();
  const vetoedAt = previous?.vetoedAt || (typeof item.vetoedAt === "string" ? item.vetoedAt : undefined);
  const requested = typeof item.status === "string" ? item.status : "review";
  const record: ReviewItem = {
    slug,
    title: typeof item.title === "string" ? item.title : undefined,
    branch: typeof item.branch === "string" ? item.branch : undefined,
    previewUrl: typeof item.previewUrl === "string" ? item.previewUrl : undefined,
    prUrl: typeof item.prUrl === "string" ? item.prUrl : undefined,
    thumbnail: typeof item.thumbnail === "string" ? item.thumbnail : undefined,
    status: vetoedAt && ["review", "review_waiting"].includes(requested) ? "vetoed" : requested,
    sourceCheckPassed: typeof item.sourceCheckPassed === "boolean" ? item.sourceCheckPassed : undefined,
    createdAt: typeof item.createdAt === "string" ? item.createdAt : now,
    updatedAt: now,
    previewReadyAt: typeof item.previewReadyAt === "string" ? item.previewReadyAt : undefined,
    vetoDeadline: typeof item.vetoDeadline === "string" ? item.vetoDeadline : undefined,
    vetoedAt,
    autonomyLevel: typeof item.autonomyLevel === "number" ? item.autonomyLevel : undefined,
    trigger: typeof item.trigger === "string" ? item.trigger : undefined,
  };

  await kv.put(`review:item:${slug}`, JSON.stringify(record));
  const slugs = await loadIndex(kv);
  const filtered = slugs.filter((s) => s !== slug);
  filtered.unshift(slug);
  // Cap to 200 items to avoid unbounded growth
  if (filtered.length > 200) filtered.length = 200;
  await saveIndex(kv, filtered);

  return json({ ok: true, item: record });
};
