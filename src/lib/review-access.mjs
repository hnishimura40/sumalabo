import { isReviewOrigin } from "../../public/review-origin.mjs";

const encoder = new TextEncoder();
const lifetimeSeconds = 24 * 60 * 60;

async function operatorSignature(secret, expires, origin) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = await crypto.subtle.sign("HMAC", key, encoder.encode(`sumalabo/review/operator/v1/${origin}/${expires}`));
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, "0")).join("");
}

export async function issueOperatorCode(secret, origin = "https://sumalabo.com", now = Date.now()) {
  if (!secret) throw new Error("REVIEW_NOTIFY_SECRET が設定されていません。");
  if (!isReviewOrigin(origin)) throw new Error("すまラボの本番またはプレビューのオリジンを指定してください。");
  origin = new URL(origin).origin;
  const expires = Math.floor(now / 1000) + lifetimeSeconds;
  return `${expires}.${await operatorSignature(secret, expires, origin)}`;
}

async function equalCredentials(left, right) {
  if (!left || !right || left.length > 4096 || right.length > 4096) return false;
  const [a, b] = await Promise.all([left, right].map(value => crypto.subtle.digest("SHA-256", encoder.encode(value))));
  const x = new Uint8Array(a);
  const y = new Uint8Array(b);
  let difference = 0;
  for (let i = 0; i < x.length; i++) difference |= x[i] ^ y[i];
  return difference === 0;
}

export function hasMachineAccess(request, secret, bodySecret) {
  const supplied = request.headers.get("X-Notify-Secret") || (typeof bodySecret === "string" ? bodySecret : "");
  return equalCredentials(supplied, secret);
}

export async function hasReviewAccess(request, secret) {
  if (await hasMachineAccess(request, secret)) return true;
  const origin = new URL(request.url).origin;
  if (!secret || !isReviewOrigin(origin)) return false;
  const code = request.headers.get("X-Review-Operator") || "";
  const match = /^(\d{10})\.([a-f0-9]{64})$/.exec(code);
  if (!match) return false;
  const now = Math.floor(Date.now() / 1000);
  const expires = Number(match[1]);
  if (expires <= now || expires > now + lifetimeSeconds + 60) return false;
  return equalCredentials(match[2], await operatorSignature(secret, expires, origin));
}

export function unauthorized() {
  return Response.json({ ok: false, message: "運営者の認証が必要です。" }, {
    status: 401,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}
