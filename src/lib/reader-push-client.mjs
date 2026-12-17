const api = "/api/reader/subscribe";
const scope = "/reader-push/";
const enableText = "新着通知を受け取る";
const stopText = "通知を解除する";
const blocked = "通知がブロックされています。端末またはブラウザの設定で、すまラボの通知を許可してから開き直してください。";

async function request(method = "GET", sub) {
  const response = await fetch(api, {
    method, cache: "no-store", redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: sub ? JSON.stringify(sub.toJSON()) : undefined,
    signal: AbortSignal.timeout(12000),
  });
  const value = await response.json();
  if (!response.ok || !value.ok) throw new Error("registration");
  return value;
}

export async function setupReaderPush(panel) {
  if (location.origin !== "https://sumalabo.com") return;
  const message = panel.querySelector("[data-message]");
  const button = panel.querySelector("button");
  const initial = message.textContent;
  const allowAlerts = () => Notification.permission !== "denied";
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  function render(text, action = "") {
    panel.hidden = false;
    message.textContent = text;
    button.hidden = !action;
    button.textContent = action;
    button.disabled = false;
  }

  if (ios && !standalone) {
    render("iPhone・iPadでは、Safariの「共有」から「ホーム画面に追加」を選びます。「ウェブアプリとして開く」があればオンにして追加し、ホーム画面の「すまラボ」を開いてください。そこで通知を登録できます。");
    return;
  }
  if (!("serviceWorker" in navigator && "PushManager" in window && "Notification" in window)) {
    render("この環境では通知を利用できません。iPhone・iPadでは iOS・iPadOS 16.4 以降が必要です。");
    return;
  }

  let sub;
  try {
    // The root worker belongs to operators. Never read or cancel its subscription.
    const reg = await navigator.serviceWorker.getRegistration(scope);
    if (reg?.scope === location.origin + scope) sub = await reg.pushManager.getSubscription();
  } catch {
    render("通知の設定を確認できません。通常のブラウザで開き直してください。");
    return;
  }
  if (sub) render(Notification.permission === "granted" ? "この端末で新着通知を受け取っています。" : blocked, stopText);
  else if (Notification.permission === "denied") render(blocked);
  else render(initial, enableText);

  button.addEventListener("click", async () => {
    button.disabled = true;
    if (sub) {
      message.textContent = "通知を解除しています…";
      try {
        await request("DELETE", sub);
        await sub.unsubscribe();
        sub = null;
        render("新着通知を解除しました。", allowAlerts() ? enableText : "");
      } catch {
        render("解除を完了できませんでした。少し待ってからもう一度お試しください。", stopText);
      }
      return;
    }

    message.textContent = "通知を設定しています…";
    let pending;
    try {
      // Ask synchronously within the tap, before any network or worker operation.
      const permission = Notification.permission === "default"
        ? await Notification.requestPermission() : Notification.permission;
      if (permission === "denied") return render(blocked);
      if (permission !== "granted") return render("登録を見送りました。", enableText);

      const { publicKey } = await request();
      const applicationServerKey = Uint8Array.from(atob(publicKey.replace(/-/g, "+").replace(/_/g, "/") + "="), c => c.charCodeAt(0));
      const reg = await navigator.serviceWorker.register(scope + "sw.js", { scope });
      if (!reg.active) await waitForActivation(reg.installing || reg.waiting);
      pending = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey });
      await request("POST", pending);
      sub = pending;
      render("新着通知を登録しました。次の記事からこの端末に届きます。", stopText);
    } catch {
      if (pending) await pending.unsubscribe().catch(() => {});
      if (Notification.permission === "denied") return render(blocked);
      render("登録できませんでした。通信環境を確認し、少し待ってからもう一度お試しください。", enableText);
    }
  });
}

function waitForActivation(worker) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => finish(false), 15000);
    function finish(active) {
      clearTimeout(timer);
      worker?.removeEventListener("statechange", check);
      if (active) resolve();
      else reject(new Error("worker"));
    }
    function check() {
      if (!worker || worker.state === "redundant") finish(false);
      else if (worker.state === "activated") finish(true);
    }
    worker?.addEventListener("statechange", check);
    check();
  });
}
