import { button, type Reader } from "./mobileReader";
import { carrierName as name, carrierView, price, fee } from "./carrierView";
import { followCampaign } from "./guideSections";
import { compactIntro } from "./compactIntro";

export function setupPlans(reader: Reader, guide: HTMLElement) {
  const cards = [...guide.querySelectorAll<HTMLElement>("[data-sim-carrier]")];
  const results = guide.querySelector<HTMLElement>("[data-sim-results]")!;
  const mobile = matchMedia("(max-width:959px)");
  const links = compactIntro(guide);
  const track = followCampaign(guide.closest<HTMLElement>(".article-shell")!, guide, links);
  const shops = guide.querySelector(".sim-shop-filter")!;
  const status = guide.querySelector<HTMLElement>("[data-sim-status]")!;
  const amount = (c: HTMLElement) => Number(c.querySelector<HTMLElement>("[data-sim-tier][aria-current]")?.dataset.yen);
  const available = () => cards.filter(c => !c.hidden).sort((a,b) => amount(a)-amount(b));
  const limit = () => mobile.matches ? 2 : 3;
  let chosen: HTMLElement[] = [];
  let expanded = false;
  let upfront = false;
  const overview = document.createElement("div");
  overview.className = "plan-overview";
  // A fixed zero-based scale keeps the same length for the same price after filtering.
  const tiers = Array.from(results.querySelectorAll<HTMLElement>("[data-sim-tier]"), node => Number(node.dataset.yen));
  const ceiling = Math.max(1, Math.ceil(Math.max(...tiers) / 1000)) * 1000;
  overview.style.setProperty("--yen-step", 100000 / ceiling + "%");
  const legend = guide.querySelector<HTMLElement>("[data-sim-legend]")!;
  const otherPeriod = legend.querySelector<HTMLElement>("[data-sim-period-key]")!;
  let showTable = false;
  const tableToggle = button("", () => { showTable = !showTable; refresh(); });
  tableToggle.className = "plan-table-switch";
  tableToggle.setAttribute("aria-controls", results.id);
  legend.append(tableToggle);
  const more = button("", () => { expanded = !expanded; refresh(); });
  more.className = "plan-more";
  const action = button("", () => compare(false));
  action.className = "plan-compare";
  const reset = button("選択解除", () => { chosen = []; refresh(); });
  reset.className = "plan-clear";
  const actions = document.createElement("div");
  actions.className = "plan-actions";
  actions.append(action, reset);
  const tools = document.createElement("div");
  tools.className = "plan-tools";
  tools.append(shops, actions);
  results.before(overview, more, tools);

  function toggle(card: HTMLElement) {
    if (chosen.includes(card)) chosen = chosen.filter(c => c !== card);
    else if (chosen.length < limit()) chosen.push(card);
    refresh();
  }
  const showCard = carrierView(reader, available, () => chosen, toggle, () => compare(false), limit);
  const stars = cards.map(card => {
    const star = button("", () => toggle(card));
    star.className = "plan-star";
    card.querySelector(".sim-name")!.append(star);
    return star;
  });
  const rows = new Map(cards.map(card => {
    const row = button("", () => showCard(card));
    row.className = "plan-row";
    row.setAttribute("aria-haspopup","dialog");
    return [card, row] as const;
  }));
  function refresh() {
    const list = available();
    const compact = mobile.matches || upfront || !showTable;
    tableToggle.hidden = mobile.matches;
    tableToggle.textContent = showTable ? "グラフに戻る" : "内訳・出典を一覧で見る";
    tableToggle.setAttribute("aria-expanded", String(!compact));
    legend.hidden = upfront || !list.length;
    legend.classList.toggle("is-table", !compact);
    const exceptions = list.filter(card => card.dataset.period !== "月");
    otherPeriod.hidden = !exceptions.length;
    otherPeriod.textContent = exceptions.map(card => name(card) + "は" + card.dataset.period + "分").join("、");
    results.hidden = compact;
    overview.hidden = !compact;
    overview.classList.toggle("upfront", upfront);
    guide.dataset.tone = upfront ? "peach" : "mint";
    guide.querySelector<HTMLElement>(".monthly-label")!.hidden = upfront;
    guide.querySelector<HTMLElement>(".fee-label")!.hidden = !upfront;
    more.hidden = !compact || list.length <= 4 || !mobile.matches;
    more.textContent = expanded ? "4社に戻す" : "残り"+Math.max(0,list.length-4)+"社を見る";
    more.setAttribute("aria-expanded", String(expanded));
    if (list.length) status.textContent = list.length+"社・税込";
    chosen = chosen.filter(c => list.includes(c)).slice(0, limit());
    overview.replaceChildren();
    if (compact) list.forEach((card,i) => {
      const row = rows.get(card)!;
      const label = document.createElement("span");
      label.textContent = (chosen.includes(card) ? "★ " : "") + name(card);
      const value = document.createElement("span");
      if (upfront) {
        const [base] = fee(card).split(/[＋（／]/u, 1);
        const suffix = fee(card).slice(base.length);
        value.append(base);
        if (suffix) {
          const note = document.createElement("small");
          // Preserve the qualification from the source even when the amount changes.
          const exception = suffix.match(/^（(.+?累計)(\d+回線目から[\d,]+円)）$/u);
          if (exception) {
            const warning = document.createElement("strong");
            warning.className = "guide-warning";
            warning.textContent = exception[2];
            note.append(warning, document.createElement("br"), exception[1].replace("で過去","・過去"));
          } else for (const part of suffix.split(/(（eSIM発行[\d,]+円）|[\d,.]+(?:〜[\d,.]+)?円|\d+回線目)/u)) {
            const span = document.createElement("span");
            span.textContent = part;
            note.append(/^(?:\d|（eSIM)/.test(part) ? span : part);
          }
          value.append(note);
        }
      } else {
        value.append(price(card));
        row.style.setProperty("--price-width", 100 * amount(card) / ceiling + "%");
        row.classList.toggle("plan-fixed-days", card.dataset.period !== "月");
      }
      row.replaceChildren(label, value);
      row.hidden = mobile.matches && !expanded && i >= 4;
      overview.append(row);
    });
    actions.hidden = list.length < 2;
    reset.hidden = !chosen.length;
    const count = Math.min(limit(), list.length);
    action.textContent = chosen.length > 1 ? "選んだ" + chosen.length + "社を比較　›" :
      chosen.length ? name(chosen[0])+"と比較　›" : count + "社を並べて比較　›";
    cards.forEach((card,i) => {
      const added = chosen.includes(card);
      const star = stars[i];
      star.setAttribute("aria-pressed", String(added));
      star.textContent = added ? "★ 比較中" : "☆ 比較に追加";
      star.setAttribute("aria-label", name(card) + (added ? "を比較から外す" : "を比較に追加"));
      star.hidden = list.length < 2;
      star.disabled = !added && chosen.length >= limit();
    });
    track();
  }
  links.slice(0,2).forEach((link,i) => link.addEventListener("click", e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    upfront = i === 1;
    refresh();
    if (guide.getBoundingClientRect().top < link.getBoundingClientRect().bottom - 5) guide.scrollIntoView({block:"start",behavior:"instant"});
    track();
  }));
  const { navigation, heading, content, dialog } = reader;
  function compare(linked: boolean) {
    const list = available();
    if (list.length < 2) return;
    if (chosen.length < 2) {
      chosen = [...new Set([...chosen, ...list])].slice(0,limit());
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
    if (results.hidden) {
      expanded = true;
      refresh();
      rows.get(card)!.scrollIntoView({ block:"center", behavior:"instant" });
      showCard(card);
    } else card.scrollIntoView({ block:"start" });
  }
  window.addEventListener("hashchange", event => {
    if (!new URL(event.oldURL).hash.startsWith("#offer-")) reveal(location.hash);
  });
  document.addEventListener("click", event => {
    if (!(event.target instanceof Element) || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#sim-plan-"]');
    if (link) { event.preventDefault(); reveal(link.hash); }
  });
  mobile.addEventListener("change", () => {
    refresh();
    if (dialog.open && dialog.dataset.mode === "plans") compare(false);
  });
  window.addEventListener("popstate", event => { if (event.state?.reader === "plans") compare(true); });
  guide.addEventListener("plans-updated", () => { expanded = false; refresh(); });
  refresh();
  reveal(location.hash);
}
