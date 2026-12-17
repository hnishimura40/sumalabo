import { webPushEndpoint } from "./web-push-endpoint.mjs";

export const origin = "https://sumalabo.com";
export const subscriptionPrefix = "reader:v1:subscription:";
export const validSlug = slug => typeof slug === "string" && /^[a-z0-9][a-z0-9-]{0,199}$/.test(slug);
export const json = (body, status = 200) => Response.json(body, {
  status, headers: { "Cache-Control": "no-store" },
});

export async function digest(text) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, "0")).join("");
}

export function publicArticle(article, now = Date.now()) {
  return validSlug(article?.slug) && typeof article.title === "string" && article.title.trim().length > 0
    && Number.isSafeInteger(article.published) && article.published > 0 && article.published <= now;
}

export function readerEndpoint(value) {
  const url = webPushEndpoint(value);
  if (!url || url.href !== value || value.includes("#")) return null;
  if (url.hostname === "fcm.googleapis.com" && !/^\/(?:fcm\/send|wp)\/[A-Za-z0-9:_-]+$/.test(url.pathname)) return null;
  return url;
}

export async function validPoint(value) {
  if (typeof value !== "string" || !/^[A-Za-z0-9_-]{87}$/.test(value)) return false;
  try {
    const bytes = Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/") + "="), c => c.charCodeAt(0));
    if (bytes[0] !== 4) return false;
    await crypto.subtle.importKey("raw", bytes, { name: "ECDH", namedCurve: "P-256" }, false, []);
    return true;
  } catch { return false; }
}

export function credentials(env) {
  const publicKey = env.VAPID_PUBLIC_KEY?.trim().replace(/=+$/, "");
  const privateKey = env.VAPID_PRIVATE_KEY?.trim().replace(/=+$/, "");
  const subject = env.VAPID_SUBJECT?.trim();
  if (!env.SUMALABO_REVIEW_KV || !env.REVIEW_NOTIFY_SECRET || !/^(mailto:|https:\/\/)\S+$/.test(subject)
      || !/^[A-Za-z0-9_-]{43}$/.test(privateKey) || !/^[A-Za-z0-9_-]{87}$/.test(publicKey)) return null;
  return { publicKey, privateKey, subject };
}
