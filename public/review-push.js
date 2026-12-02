let previousEndpoint;

async function apiJson(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "通知設定の取得・保存に失敗しました（HTTP " + response.status + "）。");
  return data;
}

export async function enableReviewPush(notifications, getRegistration, reviewFetch) {
  // Safari must receive the permission request directly from the button's click.
  const permission = notifications.permission === "default" ? await notifications.requestPermission() : notifications.permission;
  if (permission !== "granted") throw new Error("通知が許可されていません。必要に応じて端末の通知設定を確認してください。");

  const api = "/api/push/subscribe";
  const { publicKey } = await apiJson(await reviewFetch(api));
  if (typeof publicKey !== "string" || !/^[A-Za-z0-9_-]{87}$/.test(publicKey)) throw new Error("通知の公開鍵を確認できません。");
  const key = Uint8Array.from(atob(publicKey.replace(/-/g, "+").replace(/_/g, "/") + "="), c => c.charCodeAt(0));
  const registration = await getRegistration();
  let sub = await registration.pushManager.getSubscription();
  if (sub) {
    const old = new Uint8Array(sub.options?.applicationServerKey || []);
    const same = old.length === key.length && old.every((byte, index) => byte === key[index]);
    if (!same || (sub.expirationTime != null && sub.expirationTime <= Date.now())) {
      if (!await sub.unsubscribe()) throw new Error("以前の購読を更新できませんでした。もう一度お試しください。");
      previousEndpoint = sub.endpoint;
      sub = null;
    }
  }
  if (!sub) sub = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
  await apiJson(await reviewFetch(api, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subscription: sub.toJSON(), previousEndpoint }),
  }));
  previousEndpoint = undefined;
}
