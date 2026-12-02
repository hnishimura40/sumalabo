// The review PWA supports Safari, Firefox, Chrome and Edge.
export function webPushEndpoint(value) {
  if (typeof value !== "string" || value.length > 4096) return null;
  let url;
  try { url = new URL(value); } catch { return null; }
  if (url.protocol !== "https:" || url.username || url.password || url.port || url.hash || url.pathname === "/") return null;
  const host = url.hostname;
  const supported = host === "web.push.apple.com" || host.endsWith(".push.apple.com")
    || host === "fcm.googleapis.com" || host === "updates.push.services.mozilla.com"
    || host === "push.services.mozilla.com" || host.endsWith(".notify.windows.com");
  return supported ? url : null;
}
