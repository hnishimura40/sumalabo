import { button } from "./mobileReader";
import { rewardFor } from "./offerReward.mjs";

export function setupPhoneOffers(section: HTMLElement, saved: HTMLButtonElement, update: () => void) {
  const phone = matchMedia("(max-width:720px)");
  const lead = section.querySelector<HTMLElement>(".guide-lead")!;
  const filters = section.querySelector<HTMLElement>(".campaign-filters")!;
  const count = filters.querySelector<HTMLElement>(".campaign-count")!;
  const heading = lead.querySelector("h2")!;
  const field = filters.querySelector("fieldset")!;
  const labels: Record<string,string> = { all:"すべて", mnp:"乗り換え", new:"新規", return:"再契約" };
  const originals = new Map<Element,ChildNode[]>();
  function shorten(el: Element, label: string) {
    originals.set(el, [...el.childNodes]);
    el.setAttribute("aria-label", el.textContent.trim());
    el.textContent = label;
  }

  const entries = [...section.querySelectorAll<HTMLTableRowElement>(".campaign-table tbody tr")].map(row => {
    const id = row.querySelector<HTMLAnchorElement>(".offer-link")!.hash.slice(1);
    const offer = document.getElementById(id)!;
    const detail = [...offer.querySelectorAll("dt")].find(dt => dt.textContent.trim() === "特典")?.nextElementSibling?.textContent || "";
    const amount = row.querySelector("strong")!;
    const condition = row.cells[5];
    return {row, offer, amount, text: amount.textContent.trim(), detail,
      name:row.querySelector(".campaign-short-name")!.textContent,
      deadline:row.cells[4].textContent.trim(), note:condition.textContent.trim(),
      search:(row.textContent + " " + offer.textContent).normalize("NFKC").toLowerCase()};
  });
  const search = document.createElement("input");
  search.type = "search";
  search.placeholder = "特典名・条件を検索";
  search.setAttribute("aria-label", search.placeholder);
  search.hidden = true;
  search.id = "offer-search";
  const toggle = button("絞り込み", () => {
    search.hidden = !search.hidden;
    toggle.setAttribute("aria-expanded", String(!search.hidden));
    if (!search.hidden) search.focus();
    else { search.value = ""; update(); }
  });
  toggle.className = "offer-filter";
  toggle.setAttribute("aria-controls", search.id);
  toggle.setAttribute("aria-expanded", "false");
  search.addEventListener("input", update);
  function adapt() {
    if (phone.matches) {
      shorten(heading,"携帯キャンペーン");
      lead.append(count,saved);
      filters.append(toggle,search);
      filters.before(field);
      for (const b of field.querySelectorAll<HTMLButtonElement>("button")) shorten(b, labels[b.dataset.audienceFilter!] || b.textContent);
      for (const {row,note,amount} of entries) {
        for (const tag of row.querySelectorAll(".campaign-targets span")) {
          const key = Object.keys(labels).find(k => tag.classList.contains("target-"+k));
          if (key) shorten(tag, labels[key]);
        }
        const link = row.querySelector("th a");
        if (link) shorten(link, "料金");
        shorten(row.cells[5], note.split("。")[0].replace(/^専用紹介URLから申込、.+$/, "専用紹介URLから申込"));
        originals.set(amount, [...amount.childNodes]);
      }
    } else {
      for (const [el,nodes] of originals) {
        el.replaceChildren(...nodes);
        el.removeAttribute("aria-label");
      }
      originals.clear();
      filters.prepend(field);
      filters.append(saved,count);
      toggle.remove();
      search.remove();
      search.value = "";
      search.hidden = true;
      toggle.setAttribute("aria-expanded","false");
    }
    update();
  }
  function refresh() {
    if (!phone.matches) return;
    const audience = field.querySelector<HTMLElement>('[aria-pressed="true"]')?.dataset.audienceFilter || "all";
    const query = search.value.normalize("NFKC").trim().toLowerCase();
    for (const entry of entries) {
      if ((query && !entry.search.includes(query)) || (audience !== "all" && !entry.row.dataset.audiences)) {
        entry.row.hidden = entry.offer.hidden = true;
      }
      const value = rewardFor(entry.text,entry.detail,audience);
      if (entry.amount.textContent !== value) entry.amount.textContent = value;
    }
  }
  phone.addEventListener("change",adapt);
  field.addEventListener("click", e => {
    if (!phone.matches || !(e.target instanceof Element) || !e.target.closest("button")) return;
    if (lead.getBoundingClientRect().bottom < field.getBoundingClientRect().top) {
      heading.scrollIntoView({block:"start",behavior:"instant"});
    }
  });
  return {start:()=>{if(phone.matches) adapt();}, refresh, clear:()=>{search.value="";},
    get active(){return phone.matches;},
    find:(offer:HTMLElement)=>entries.find(e=>e.offer===offer)};
}
