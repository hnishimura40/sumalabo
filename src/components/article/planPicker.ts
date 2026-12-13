import { button, swipe, tabKeys, type Reader } from "./mobileReader";

export function setupPlans(reader: Reader, guide: HTMLElement) {
  const cards = [...guide.querySelectorAll<HTMLElement>("[data-sim-carrier]")];
  const results = guide.querySelector<HTMLElement>("[data-sim-results]")!;
  const mobile = matchMedia("(max-width:959px)");
  const available = () => cards.filter(card => !card.hidden);
  const name = (card: HTMLElement) => card.querySelector(".sim-name")!.firstElementChild!.textContent;
  const limit = () => mobile.matches ? 2 : 3;
  let chosen: HTMLElement[] = [];
  let active = cards[0];
  const strip = document.createElement("div");
  strip.className = "plan-picker";
  const tabs = document.createElement("div");
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "携帯会社を切り替え");
  tabKeys(tabs);
  const action = button("料金を比較", () => compare(false));
  action.className = "plan-compare";
  const reset = button("選択解除", () => { chosen = []; refresh(); });
  reset.className = "plan-clear";
  const actions = document.createElement("div");
  actions.className = "plan-actions";
  actions.append(action, reset);
  const next = button("›", () => step(1));
  next.setAttribute("aria-label", "次の会社");
  strip.append(tabs, next);
  const comparison = document.createElement("div");
  comparison.className = "plan-comparison";
  results.before(comparison);
  comparison.append(strip, results);
  function placeActions() {
    if (mobile.matches) results.after(actions);
    else results.before(actions);
  }
  placeActions();
  const stars = cards.map((card, i) => {
    const tab = button(name(card), () => activate(card));
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", card.id);
    tab.id = "plan-tab-" + i;
    tabs.append(tab);
    const star = button("", () => {
      chosen = chosen.includes(card) ? chosen.filter(c => c !== card) : [...chosen, card];
      refresh();
    });
    star.className = "plan-star";
    card.querySelector(".sim-name")!.append(star);
    return star;
  });
  function activate(card: HTMLElement) {
    active = card;
    cards.forEach((c,i) => {
      const tab = tabs.children[i] as HTMLButtonElement;
      tab.hidden = c.hidden;
      tab.tabIndex = c === active ? 0 : -1;
      tab.setAttribute("aria-selected", String(c === active));
      c.classList.toggle("inactive-plan", c !== active);
      if (mobile.matches) c.setAttribute("role", "tabpanel");
      else c.removeAttribute("role");
      if (c === active && mobile.matches) tabs.scrollLeft = tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2;
    });
  }
  function step(direction: number) {
    const list = available();
    if (mobile.matches && list.length > 1) activate(list[(list.indexOf(active) + direction + list.length) % list.length]);
  }
  swipe(results, step);
  function refresh() {
    const list = available();
    chosen = chosen.filter(c => list.includes(c)).slice(0, limit());
    strip.hidden = !list.length;
    next.hidden = list.length < 2;
    actions.hidden = list.length < 2;
    reset.hidden = !chosen.length;
    const count = Math.min(limit(), list.length);
    action.textContent = chosen.length > 1 ? "選んだ" + chosen.length + "社を比較　›" :
      chosen.length ? "比較する会社を選ぶ　›" : count + "社を並べて比較　›";
    cards.forEach((card,i) => {
      const added = chosen.includes(card);
      const star = stars[i];
      star.setAttribute("aria-pressed", String(added));
      star.textContent = added ? "★ 比較中" : "☆ 比較に追加";
      star.setAttribute("aria-label", name(card) + (added ? "を比較から外す" : "を比較に追加"));
      star.hidden = list.length < 2;
      star.disabled = !added && chosen.length >= limit();
    });
    activate(list.includes(active) ? active : list[0]);
  }
  const { navigation, heading, content, dialog } = reader;
  function compare(linked: boolean) {
    const list = available();
    if (list.length < 2) return;
    if (chosen.length < 2) {
      chosen = [...new Set([...chosen, ...(mobile.matches ? [active] : []), ...list])].slice(0,limit());
    }
    refresh();
    reader.show("plans", "", linked);
    delete heading.dataset.carrier;
    heading.textContent = guide.querySelector("[data-sim-question]")!.textContent + "で" + chosen.length + "社を比較";
    navigation.removeAttribute("role");
    navigation.setAttribute("aria-label", "比較する会社を変更");
    navigation.replaceChildren();
    content.removeAttribute("role");
    content.removeAttribute("aria-labelledby");
    content.replaceChildren();
    dialog.style.setProperty("--columns", String(chosen.length));
    chosen.forEach((card, index) => {
      const select = document.createElement("select");
      select.setAttribute("aria-label", (index + 1) + "社目");
      for (const other of list) {
        const option = new Option(name(other),other.id,false,card === other);
        option.disabled = other !== card && chosen.includes(other);
        select.append(option);
      }
      select.onchange = () => {
        chosen[index] = list.find(c => c.id === select.value)!;
        compare(false);
        navigation.querySelectorAll("select")[index].focus({ preventScroll: true });
      };
      navigation.append(select);
    });
    for (const key of chosen[0].querySelectorAll(".sim-key")) {
      const row = document.createElement("section");
      const label = document.createElement("h3");
      label.textContent = key.textContent;
      row.append(label);
      const index = [...chosen[0].children].indexOf(key.parentElement!);
      for (const card of chosen) {
        const item = card.children[index].cloneNode(true) as HTMLElement;
        item.querySelector(".sim-key")!.remove();
        row.append(item);
      }
      content.append(row);
    }
  }
  function reveal(hash: string) {
    const card = cards.find(c => "#" + c.id === hash);
    if (!card) return;
    if (card.hidden) {
      const usage = guide.querySelector<HTMLSelectElement>("[data-sim-usage]")!;
      usage.value = Array.from(usage.options).find(o => o.defaultSelected)!.value;
      guide.querySelector<HTMLInputElement>("[data-sim-shop]")!.checked = false;
      usage.dispatchEvent(new Event("change"));
    }
    activate(card);
    card.scrollIntoView({ block: "start" });
  }
  window.addEventListener("hashchange", event => {
    const eventFromReader = new URL(event.oldURL).hash.startsWith("#offer-");
    if (location.hash !== "#" + active?.id && !eventFromReader) reveal(location.hash);
  });
  document.addEventListener("click", event => {
    if (!(event.target instanceof Element) || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#sim-plan-"]');
    if (link) reveal(link.hash);
  });
  mobile.addEventListener("change", () => {
    placeActions();
    refresh();
    if (dialog.open && dialog.dataset.mode === "plans") compare(false);
  });
  window.addEventListener("popstate", event => { if (event.state?.reader === "plans") compare(true); });
  guide.addEventListener("plans-updated", refresh);
  refresh();
  reveal(location.hash);
}
