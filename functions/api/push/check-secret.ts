import { hasMachineAccess } from "../../../src/lib/review-access.mjs";

interface Env {
  REVIEW_NOTIFY_SECRET?: string;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const matched = await hasMachineAccess(request, env.REVIEW_NOTIFY_SECRET);
  return Response.json({ ok: matched, matched }, {
    status: matched ? 200 : 401,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
};
