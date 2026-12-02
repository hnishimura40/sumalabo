export function isReviewOrigin(value) {
  let url;
  try { url = new URL(value); } catch { return false; }
  if (url.username || url.password) return false;
  if (["127.0.0.1", "localhost", "[::1]"].includes(url.hostname)) return ["http:", "https:"].includes(url.protocol);
  return url.protocol === "https:" && !url.port && (url.hostname === "sumalabo.com"
    || url.hostname === "www.sumalabo.com" || url.hostname === "sumalabo.pages.dev"
    || /^[a-z0-9-]+\.sumalabo\.pages\.dev$/.test(url.hostname));
}
