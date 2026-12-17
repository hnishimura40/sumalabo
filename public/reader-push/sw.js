// Separate registration and PushManager from the operator's /sw.js.
function articlePath(slug) {
  return typeof slug === "string" && /^[a-z0-9][a-z0-9-]{0,199}$/.test(slug)
    ? "/articles/" + slug + "/" : "/articles/";
}

self.addEventListener("push", event => {
  let item;
  try { item = event.data?.json(); } catch { /* use the public list */ }
  const path = articlePath(item?.slug);
  event.waitUntil(self.registration.showNotification("すまラボ｜新着記事", {
    body: typeof item?.title === "string" ? item.title : "新しい記事を公開しました。",
    icon: "/icon-192.png",
    tag: "reader-" + path,
    data: { slug: item?.slug },
  }));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const url = new URL(articlePath(event.notification.data?.slug), self.location.origin).href;
  event.waitUntil((async () => {
    const tabs = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const article = tabs.find(tab => tab.url === url);
    if (article) return article.focus();
    return self.clients.openWindow(url);
  })());
});
