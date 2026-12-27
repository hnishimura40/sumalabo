import { illustrateOffer } from "./offerVisual";
import { decorate } from "./guideMarks";
import { setupPhoneOffers } from "./phoneOffers";
import { button, swipe, tabKeys, type Reader } from "./mobileReader";

// Leave the original HTML intact for indexing, no-script clients and annual updates.
export function setupOffers(reader: Reader, section: HTMLElement, update: () => void, reset: () => void) {
  const { content, counter, navigation, heading, benefit, save, dialog, find } = reader;
  const offers = [...section.querySelectorAll<HTMLDetailsElement>(".campaign-offer")];
  const table = section.querySelector<HTMLTableElement>(".campaign-table")!;
  const saved = new Set<string>();
  const storage = "sumalabo:campaigns";
  try {
    const ids = JSON.parse(localStorage.getItem(storage) || "[]");
    for (const offer of offers) if (ids.includes(offer.id)) saved.add(offer.id);
  } catch { /* Storage is optional. */ }
  let onlySaved = false;
  const showSaved = button("", () => { onlySaved = !onlySaved; update(); });
  showSaved.className = "reader-saved";
  section.querySelector(".campaign-count")!.before(showSaved);
  const phone = setupPhoneOffers(section, showSaved, update);
  // Limit only the mobile overview. All matching details remain in the reader.
  const rows = [...table.querySelectorAll("tbody tr")];
  let shown = 6;
  const more = button("", () => { shown += 6; paginate(); });
  more.className = "reader-more";
  table.closest(".guide-scroll")!.after(more);
  function paginate() {
    const results = rows.filter(row => !row.hasAttribute("hidden"));
    results.forEach((row,i) => row.classList.toggle("out-of-page", i >= shown));
    more.hidden = results.length <= shown;
    more.textContent = "さらに" + Math.max(0, Math.min(6, results.length - shown)) + "件を見る（全" + results.length + "件）";
  }
  function refreshSaved() {
    phone.refresh();
    const count = offers.filter(o => !o.closest(".campaign-history") && saved.has(o.id)).length;
    showSaved.textContent = (onlySaved ? "★ " : "☆ ") + (phone.active ? "保存 " : "保存済み ") + count;
    showSaved.setAttribute("aria-pressed", String(onlySaved));
    for (const link of table.querySelectorAll<HTMLAnchorElement>(".offer-link")) {
      const row = link.closest("tr")!;
      const id = link.hash.slice(1);
      row.classList.toggle("is-saved", saved.has(id));
      const target = document.getElementById(id)!;
      if (onlySaved && !saved.has(id)) row.hidden = target.hidden = true;
    }
    shown = 6;
    paginate();
  }

  let current: HTMLDetailsElement;
  let group: HTMLDetailsElement[] = [];
  let tab = 0;
  const tabs = ["概要", "適用条件", "受取方法", "出典"];
  const categories = new Map([
    ["対象者", 1], ["必須条件", 1], ["対象外・併用条件", 1], ["注意点", 1],
    ["申込経路・エントリー", 2], ["受取時期・方法", 2], ["申込期限", 2],
  ]);
  function select(index: number) {
    tab = index;
    navigation.querySelectorAll("button").forEach((node, i) => {
      node.setAttribute("aria-selected", String(index === i));
      node.tabIndex = index === i ? 0 : -1;
    });
    content.replaceChildren();
    content.setAttribute("role", "tabpanel");
    content.setAttribute("aria-labelledby", "offer-tab-" + tab);
    const entry = phone.active ? phone.find(current) : undefined;
    if (tab === 3) {
      if (entry) {
        const title = document.createElement("strong");
        title.textContent = current.querySelector(".campaign-offer-title")!.textContent;
        content.append(title);
      }
      for (const node of current.querySelectorAll(".campaign-verified,.campaign-sources")) content.append(node.cloneNode(true));
    } else {
      if (entry && tab === 0) {
        const note = document.createElement("aside");
        note.className = "offer-note";
        const label = document.createElement("strong");
        label.textContent = "先に確認する条件";
        note.append(label,entry.note);
        content.append(note);
      }
      const list = document.createElement("dl");
      for (const pair of current.querySelectorAll<HTMLElement>("dl > div")) {
        const key = pair.querySelector("dt")!.textContent.trim();
        if ((categories.get(key) ?? 0) !== tab) continue;
        const item = pair.cloneNode(true) as HTMLElement;
        if (key === "対象外・併用条件" || key === "注意点") item.classList.add("caution");
        if (key === "特典" && current.dataset.carrier === "povo") showRewards(item.querySelector("dd")!);
        if (key !== "特典" || current.dataset.carrier !== "povo") {
          const dd = item.querySelector("dd")!;
          const prose = dd.querySelector(":scope > .article-reading-text:only-child");
          if (prose && prose.textContent === dd.textContent && /。./.test(prose.textContent)) {
            // Move the cloned words (including wbr and inline units) into the bullets.
            const bullets = document.createElement("ul");
            let li = document.createElement("li");
            for (const word of [...prose.childNodes]) {
              if (!li.hasChildNodes() && word.nodeName === "WBR") continue;
              li.append(word);
              if (word.textContent.endsWith("。")) {
                bullets.append(li);
                li = document.createElement("li");
              }
            }
            if (li.hasChildNodes()) bullets.append(li);
            bullets.className = "article-reading-text";
            dd.replaceChildren(bullets);
          }
        }
        decorate(item.querySelector("dt")!);
        list.append(item);
      }
      content.append(list);
      illustrateOffer(content,list,current.id);
    }
    content.scrollTop = 0;
  }
  function mark() {
    const active = saved.has(current.id);
    save.setAttribute("aria-pressed", String(active));
    save.textContent = active ? "★" : "☆";
    save.setAttribute("aria-label", active ? "保存を解除" : "この特典を保存");
  }
  save.onclick = () => {
    if (saved.has(current.id)) saved.delete(current.id);
    else saved.add(current.id);
    try { localStorage.setItem(storage, JSON.stringify([...saved])); } catch { /* in-memory only */ }
    mark();
    const limit = shown;
    update();
    shown = limit;
    paginate();
  };
  function render(item: HTMLDetailsElement, linked = false) {
    current = item;
    const i = group.indexOf(item);
    heading.textContent = item.querySelector(".campaign-company")!.textContent + "　" +
      item.querySelector(".campaign-heading,.campaign-offer-title:not(:has(+ .campaign-heading))")!.textContent;
    heading.dataset.carrier = item.dataset.carrier;
    benefit.replaceChildren();
    const entry = phone.active ? phone.find(item) : undefined;
    if (entry) {
      heading.textContent = item.querySelector(".campaign-company")!.textContent + "　" + entry.name;
      const amount = document.createElement("strong");
      amount.textContent = entry.amount.textContent;
      const expiry = document.createElement("span");
      expiry.textContent = entry.deadline;
      benefit.append(amount,expiry);
    } else {
      const highlight = item.querySelector(".campaign-benefit");
      if (highlight) benefit.append(highlight.cloneNode(true));
    }
    if(item.id==="offer-linemo-appleone-points-20261118") heading.textContent="LINEMO　Apple One";
    const status = item.querySelector(".campaign-status")!.cloneNode(true);
    benefit.append(status);
    counter.textContent = (i + 1) + " / " + group.length;
    save.hidden = !!item.closest(".campaign-history");
    mark();
    for (const sel of ["[data-prev]", "[data-next]"]) (find(sel) as HTMLButtonElement).disabled = group.length < 2;
    select(tab);
    heading.parentElement!.scrollTop = 0;
    reader.show("offers", "#" + item.id, linked);
  }
  function step(delta: number) {
    if (dialog.dataset.mode !== "offers" || group.length < 2) return;
    render(group[(group.indexOf(current) + delta + group.length) % group.length]);
  }
  find("[data-prev]").onclick = () => step(-1);
  find("[data-next]").onclick = () => step(1);
  swipe(content, step);
  tabKeys(navigation);
  function open(item: HTMLDetailsElement, linked: boolean) {
    if (item.hidden) { onlySaved = false; phone.clear(); reset(); }
    group = offers.filter(o => !o.hidden && o.parentElement === item.parentElement);
    tab = 0;
    navigation.replaceChildren();
    navigation.setAttribute("role", "tablist");
    navigation.setAttribute("aria-label", "特典の詳細");
    content.id = "offer-panel";
    tabs.forEach((title, i) => {
      const control = button(title, () => select(i));
      control.id = "offer-tab-" + i;
      control.setAttribute("role", "tab");
      control.setAttribute("aria-controls", content.id);
      navigation.append(control);
    });
    render(item, linked);
  }
  section.addEventListener("click", event => {
    if (!(event.target instanceof Element) || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!window.getSelection()?.isCollapsed && !event.target.closest("a,summary")) return;
    const link = event.target.closest<HTMLAnchorElement>("a") ??
      event.target.closest(".campaign-table tbody tr")?.querySelector<HTMLAnchorElement>(".offer-link");
    if (link && !link.matches(".offer-link")) return;
    const offer = link ? document.getElementById(link.hash.slice(1)) :
      event.target.closest("summary")?.closest(".campaign-offer");
    if (!(offer instanceof HTMLDetailsElement)) return;
    event.preventDefault();
    open(offer, false);
  });
  const linkedOffer = () => {
    const offer = document.getElementById(location.hash.slice(1));
    if (offer instanceof HTMLDetailsElement && offers.includes(offer)) open(offer, true);
  };
  window.addEventListener("hashchange", linkedOffer);
  // Native disclosure still gives a second, compact index by title.
  const list = section.querySelector(".campaign-detail-list")!;
  const index = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = "特典名から探す";
  index.className = "offer-index";
  index.append(summary);
  list.before(index);
  index.append(list);
  section.classList.add("with-reader");
  phone.start();
  refreshSaved();
  linkedOffer();
  return refreshSaved;
}

// Only format a recognized pair of cash-back examples. Any new wording stays verbatim.
function showRewards(dd: HTMLElement) {
  const match = dd.textContent.trim().match(/^対象のデータ追加(.+?)（([\d,]+円)）ならau PAY残高([\d,]+円相当)。(.+?)（([\d,]+円)）なら([\d,]+円相当)。(.+)$/);
  if (!match) return;
  dd.textContent = "対象のデータ追加でau PAY残高に還元";
  for (const i of [1, 4]) {
    const row = document.createElement("div");
    row.className = "reader-reward";
    const plan = document.createElement("span");
    plan.append(match[i], document.createElement("br"), match[i+1]);
    const amount = document.createElement("strong");
    const suffix = document.createElement("small");
    suffix.textContent = "相当";
    amount.append(match[i+2].slice(0,-2), suffix);
    row.append(plan, "→", amount);
    dd.append(row);
  }
  dd.append(match[7]);
}
