// Production machine credentials belong only to the production review API.
export function reviewApiHeaders(url, secret = process.env.REVIEW_NOTIFY_SECRET) {
  let target;
  try { target = new URL(url); } catch { return {}; }
  if (!secret || target.origin !== "https://sumalabo.com" || target.username || target.password
      || target.hash || (target.pathname !== "/api/verify-publication" && target.search)
      || !["/api/review-items", "/api/verify-publication", "/api/push/notify-review-ready"].includes(target.pathname)) return {};
  return { "X-Notify-Secret": secret };
}
