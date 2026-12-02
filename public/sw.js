// すまラボ Service Worker
// 役割:
//   - Web Push 通知の受信と表示
//   - 通知クリック時に /review/ または該当 Preview 記事へ遷移
//   - PWAインストール時の起点
//
// インストール後、`/review/` ページから `navigator.serviceWorker.register('/sw.js')` で登録される。
// VAPID公開鍵での subscribe は `/review/` 側で行い、購読情報を `/api/push/subscribe` に送る。

function reviewNotificationUrl(value) {
  try {
    const target = new URL(value, self.location.origin);
    const preview = target.protocol === "https:" && !target.port && /^[a-z0-9-]+\.sumalabo\.pages\.dev$/.test(target.hostname);
    if (target.username || target.password || (target.origin !== self.location.origin && !preview)) return "/review/";
    if (target.pathname !== "/review/" && !/^\/articles\/[a-z0-9-]+\/$/i.test(target.pathname)) return "/review/";
    return target.origin + target.pathname;
  } catch { return "/review/"; }
}

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  let payload = {};
  if (event.data) {
    try {
      const parsed = event.data.json();
      if (parsed && typeof parsed === "object") payload = parsed;
    } catch {
      try {
        payload = { title: "すまラボ", body: event.data.text() };
      } catch {
        payload = { title: "すまラボ", body: "新しい通知があります。" };
      }
    }
  }

  const title = payload.title || "すまラボ レビュー";
  const body = payload.body || "確認待ちの記事があります。";
  const url = reviewNotificationUrl(payload?.url || "/review/");
  const tag = payload.tag || "sumalabo-review";

  const options = {
    body,
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    tag,
    renotify: true,
    requireInteraction: false,
    data: { url },
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = reviewNotificationUrl(event.notification.data?.url || "/review/");

  event.waitUntil((async () => {
    const allClients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    // Try to focus an existing tab on the same origin and navigate it
    for (const client of allClients) {
      try {
        const clientUrl = new URL(client.url);
        if (clientUrl.origin === self.location.origin) {
          await client.focus();
          if ("navigate" in client) {
            await client.navigate(url).catch(() => {});
          }
          return;
        }
      } catch {
        /* ignore */
      }
    }
    await self.clients.openWindow(url);
  })());
});
