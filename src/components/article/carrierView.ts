import { button, swipe, type Reader } from "./mobileReader";

export const carrierName = (card: HTMLElement) => card.querySelector(".sim-name")!.firstElementChild!.textContent;
export const fee = (card: HTMLElement) => card.querySelector("[data-sim-fee]")!.textContent;
export const price = (card: HTMLElement) => card.querySelector(".sim-cost > span:last-child")!.cloneNode(true);

export function carrierView(reader: Reader, list: () => HTMLElement[], selection: () => HTMLElement[],
  toggle: (card: HTMLElement) => void, compare: () => void, limit: () => number) {
  const { dialog, content, heading, benefit, navigation, counter } = reader;
  let current: HTMLElement;
  const footer = document.createElement("div");
  footer.className = "carrier-footer";
  const star = button("☆", () => { toggle(current); update(); });
  star.className = "carrier-star";
  const add = button("", () => {
    if (selection().length >= 2) compare();
    else { toggle(current); update(); }
  });
  const next = button("次の会社 ›", () => step(1));
  const prev = button("‹", () => step(-1));
  prev.setAttribute("aria-label", "前の会社");
  counter.after(star);
  footer.append(prev, add, next);
  dialog.append(footer);
  function update() {
    const count = selection().length;
    const added = selection().includes(current);
    star.textContent = added ? "★" : "☆";
    star.setAttribute("aria-pressed", String(added));
    star.setAttribute("aria-label", added ? "比較から外す" : "比較に追加");
    star.disabled = !added && count >= limit();
    add.textContent = count >= 2 ? count+"社を比較 ›" : added ? "比較から外す" : "比較に追加 ＋";
    next.hidden = prev.hidden = add.hidden = star.hidden = list().length < 2;
    footer.hidden = list().length < 2;
  }
  function step(delta: number) {
    const rows = list();
    if (dialog.dataset.mode === "carrier" && rows.length > 1) {
      open(rows[(rows.indexOf(current) + delta + rows.length) % rows.length]);
    }
  }
  swipe(content, step);
  function open(card: HTMLElement, linked = false) {
    current = card;
    delete heading.dataset.carrier;
    heading.textContent = carrierName(card);
    counter.textContent = (list().indexOf(card)+1)+" / "+list().length;
    const plan = document.createElement("span");
    plan.textContent = card.querySelector("[data-sim-plan]")!.textContent;
    benefit.replaceChildren(plan, price(card));
    navigation.replaceChildren();
    navigation.removeAttribute("role");
    content.removeAttribute("role");
    content.removeAttribute("aria-labelledby");
    content.replaceChildren();
    const info = document.createElement("dl");
    function field(key: string, value: string, icon: string) {
      const row = document.createElement("div");
      const dt = document.createElement("dt");
      const glyph = document.querySelector<HTMLTemplateElement>("#carrier-icons")!.content.querySelector("."+icon)!;
      dt.append(glyph.cloneNode(true),key);
      if (value.length > 18) row.className = "long-field";
      const dd = document.createElement("dd");
      dd.textContent = value;
      row.append(dt, dd);
      info.append(row);
    }
    const fees = fee(card).split("＋");
    field(fees.length > 1 ? "事務手数料" : "初期費用", fees[0], "coins");
    if (fees.length > 1) field("SIM発行料", fees.slice(1).join("＋").replace(/^SIM(?:カード)?発行/,""), "phone");
    const support = card.querySelector("[data-sim-support]")!.textContent;
    const parts = support.split("。契約後");
    if (parts.length === 2) {
      field("申し込み", parts[0], "wallet");
      field("契約後", parts[1].replace(/^の問い合わせは|^は/,""), "person");
    } else field("サポート", support, "person");
    const note = card.querySelector(".sim-note");
    if (note) field("注意点", note.textContent, "wallet");
    const tiers = document.createElement("details");
    tiers.className = "carrier-tiers";
    tiers.open = true;
    const summary = document.createElement("summary");
    summary.textContent = "料金内訳";
    tiers.append(summary);
    const all = [...card.querySelectorAll<HTMLElement>("[data-sim-tier]")];
    const start = Math.max(0, Math.min(all.length - 3, all.findIndex(t => t.hasAttribute("aria-current")) - 1));
    const rows = all.map((tier, i) => {
      const row = tier.cloneNode(true) as HTMLElement;
      row.hidden = i < start || i >= start + 3;
      tiers.append(row);
      return row;
    });
    if (rows.length > 3) {
      const more = button("全"+rows.length+"プランを見る ›", () => {
        rows.forEach(row => row.hidden = false);
        more.remove();
        summary.focus({preventScroll:true});
      });
      tiers.append(more);
    }
    const sources = card.querySelector(".sim-official > div")!.cloneNode(true) as HTMLElement;
    sources.className = "carrier-sources";
    const checked = sources.querySelector("time")!;
    checked.append("確認");
    content.append(info, tiers, sources);
    update();
    reader.show("carrier", "", linked);
    heading.parentElement!.scrollTop = 0;
  }
  window.addEventListener("popstate", e => {
    if (e.state?.reader === "carrier" && list().includes(current)) open(current, true);
  });
  return open;
}
