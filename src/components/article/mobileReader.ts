// One history entry per visit. Switching offers or tabs must not create a Back-button trap.
export function createReader() {
  const dialog = document.querySelector<HTMLDialogElement>("#mobile-reader")!;
  const find = (selector: string) => dialog.querySelector<HTMLElement>(selector)!;
  const content = find(".reader-content");
  const navigation = find("[data-navigation]");
  const heading = find("#reader-title");
  const benefit = find("[data-benefit]");
  const counter = find("[data-counter]");
  const save = find("[data-save]");
  let returnTo: HTMLElement | null = null;
  let position = 0;
  let direct = false;
  let previousURL = "";
  let savedState: unknown;
  function show(mode: "offers" | "plans" | "carrier", hash: string, linked = false) {
    if (!dialog.open) {
      returnTo = document.activeElement as HTMLElement;
      position = window.scrollY;
      previousURL = location.href;
      savedState = history.state;
      direct = linked;
      if (!linked) history.pushState({ reader: mode }, "", hash || location.href);
      dialog.showModal();
      document.documentElement.classList.add("reading-offer");
    } else if (hash || history.state?.reader !== mode) {
      history.replaceState({ ...history.state, reader: mode }, "", hash || location.href);
    }
    dialog.dataset.mode = mode;
    content.scrollTop = 0;
  }
  function hide() {
    if (!dialog.open) return;
    dialog.close();
    document.documentElement.classList.remove("reading-offer");
    returnTo?.focus({ preventScroll: true });
    window.scrollTo({ top: position, behavior: "instant" });
  }
  function exit() {
    if (!direct && history.state?.reader) {
      history.back();
    } else {
      history.replaceState(savedState, "", direct ? "#mobile-campaigns" : previousURL);
      hide();
      if (direct) document.getElementById("mobile-campaigns")?.scrollIntoView();
    }
  }
  dialog.addEventListener("cancel", event => { event.preventDefault(); exit(); });
  for (const close of dialog.querySelectorAll("[data-close]")) close.addEventListener("click", exit);
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) exit();
  });
  window.addEventListener("popstate", hide);
  return { dialog, find, content, navigation, heading, benefit, counter, save, show };
}

export type Reader = ReturnType<typeof createReader>;

export function button(label: string, action: () => void) {
  const node = document.createElement("button");
  node.type = "button";
  node.textContent = label;
  node.addEventListener("click", action);
  return node;
}

export function swipe(area: HTMLElement, change: (direction: number) => void) {
  let start: Touch | undefined;
  area.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : undefined;
  }, { passive: true });
  area.addEventListener("touchend", event => {
    if (!start || !window.getSelection()?.isCollapsed) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = undefined;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.7) change(dx < 0 ? 1 : -1);
  }, { passive: true });
}

export function tabKeys(container: HTMLElement) {
  container.addEventListener("keydown", event => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    const tabs = [...container.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([hidden])')];
    const i = tabs.indexOf(event.target as HTMLButtonElement);
    if (i < 0) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 :
      (i + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].focus({ preventScroll: true });
    tabs[next].click();
  });
}
