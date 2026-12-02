import { hasMachineAccess, unauthorized } from "../../src/lib/review-access.mjs";
import { migrateReviewStorage } from "../../src/lib/review-storage-migration.mjs";

interface Env {
  SUMALABO_REVIEW_KV?: KVNamespace;
  REVIEW_NOTIFY_SECRET?: string;
}

export const onRequest: PagesFunction<Env> = async ({ request, env }) => {
  const headers = { "Cache-Control": "no-store", Allow: "POST" };
  if (request.method !== "POST") return new Response(null, { status: 405, headers });
  if (!await hasMachineAccess(request, env.REVIEW_NOTIFY_SECRET)) return unauthorized();
  if (new URL(request.url).origin !== "https://sumalabo.com") return new Response(null, { status: 403, headers });
  const body = await request.json().catch(() => null) as { action?: string; fingerprint?: string } | null;
  try {
    const { status, result } = await migrateReviewStorage(env.SUMALABO_REVIEW_KV, body?.action, body?.fingerprint);
    return Response.json(result, { status, headers });
  } catch {
    return Response.json({ ok: false, message: "旧KVの一覧・容量または読み取りを確認してください。" }, { status: 503, headers });
  }
};
