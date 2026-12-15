// Tiny in-line illustrations. These are decorative, so names, fragment links
// and the text used by the comparison and full-screen readers stay intact.
const art = {
  switch: ["mint", "M3 8h17l-5-5M21 16H4l5 5"],
  idea: ["gold", "M9 18h6m-5 3h4M8 15C8 12 5 12 5 8a7 7 0 0 1 14 0c0 4-3 4-3 7M10 9l2 2 2-2m-2 2v4"],
  alert: ["peach", "M10.2 4a2 2 0 0 1 3.6 0l8 14a2 2 0 0 1-1.8 3H4a2 2 0 0 1-1.8-3z M12 9v5m0 3h.01"],
  sparkle: ["violet", "M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9z M19 2v6m-3-3h6"],
  scuff: ["mint", "M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M9 12l5-5m-3 8 4-4m-4 8h2"],
  case: ["violet", "M14 2H6a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h8q3 0 3-3v-5M6 6h4v4H6z M18 3q.4 4 4 4.5-3.6.5-4 4.5-.5-4-4-4.5Q17.5 7 18 3M7 18h6"],
  camera: ["gold", "M4 7h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2M8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0M18.5 10h.1"],
  damage: ["rose", "M16 9V4q0-2-2-2H5Q3 2 3 4v16q0 2 2 2h8M11 2 8 8l4 2-4 5m11-4c-1 2-4 5-4 7a3.5 3.5 0 0 0 7 0c0-2-2-5-3-7z"],
  yen: ["peach", "M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M8 7l4 5 4-5m-8 5h8m-8 3h8m-4-3v6"],
  ticket: ["mint", "M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4z M8 5v2m0 4v2m0 4v2m5-8 2-2v6m-2 0h4"],
  wallet: ["peach", "M20 8V6H6a2 2 0 0 1 0-4h10v4M4 4v14q0 3 3 3h13v-5m1-6h-6a3 3 0 1 0 0 6h6z M15 13h.1"],
  phone: ["violet", "M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M10 5h4m-3 14h2"],
  mail: ["rose", "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2m-1 2 8 6q1 1 2 0l8-6"],
  id: ["gold", "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M6 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0m-1 6q3-6 6 0m3-7h5m-5 4h5m-5 4h3"],
  price: ["rose", "M2 12 12 2h8q2 0 2 2v8L12 22z M18 6h.1 M9 11h.2m3.6 4h.2m-4 0 4-4"],
  points: ["mint", "M2 6c0-5 15-5 15 0S2 11 2 6v11q0 3 8 3M2 10q3 4 10 2m-10 2q1 2 7 2m8-10v2m0 2 1.9 3.6 4.1.6-3 2.9.7 4.1-3.7-2-3.7 2 .7-4.1-3-2.9 4.1-.6z"],
  back: ["violet", "M9 4 3 10l6 6M4 10h11a5 5 0 0 1 0 10h-3"],
  check: ["violet", "M8 5H6q-2 0-2 2v13q0 2 2 2h12q2 0 2-2V7q0-2-2-2h-2M8 3h8v4H8z M8 14l3 3 5-6"],
  book: ["mint", "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"],
  chart: ["mint", "M10 3a9 9 0 1 0 11 11H10z M14 2v8h8q-1-7-8-8z"],
  power: ["gold", "M4 5h15v14H4q-2 0-2-2V7q0-2 2-2M22 10v4M11 8l-3 4h5l-3 4"],
  lock: ["peach", "M12 2q5 3 9 3v5q0 8-9 12-9-4-9-12V5q4 0 9-3 M8 12l3 3 5-6"],
  gift: ["gold", "M2 8h20v4H2zM4 12v9h16v-9M12 8v13m0-13C1 9 5-3 12 8c7-11 11 1 0 0"],
  chat: ["violet", "M5 3h14q3 0 3 3v10q0 3-3 3h-8l-6 3v-3q-3 0-3-3V6q0-3 3-3 M9 9a3 3 0 1 1 4 3l-1 1m0 3h.1"],
  compare: ["mint", "M3 4h18v16H3zM3 9h18m-9-5v16M6 13h3m6 0h3m-12 3h3m6 0h3"],
  date: ["peach", "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M8 2v6m8-6v6M3 11h18m-13 5 2 2 5-5"],
} as const;

type Mark = keyof typeof art;
function symbol(text: string): Mark {
  if (/よくある|疑問|質問|FAQ/.test(text)) return "chat";
  if (/注意|対策|流出|安全|被害|守る|防ぐ|危険|リスク|対象外/.test(text)) return "lock";
  if (/出典|参考|用語|とは|基本/.test(text)) return "book";
  if (/期限|時期|いつ|タイミング|期間/.test(text)) return "date";
  if (/対象者|本人|向いて/.test(text)) return "id";
  if (/ポイント|還元/.test(text)) return "points";
  if (/特典|キャンペーン|受取/.test(text)) return "gift";
  if (/比較|違い|比べ|一覧/.test(text)) return "compare";
  if (/割引|値引|安く/.test(text)) return "price";
  if (/費用|支払|料金|額|価格|予算|手数料/.test(text)) return "wallet";
  if (/バッテリー|充電|電源/.test(text)) return "power";
  if (/スマホ|端末|SIM|iPhone|機種/.test(text)) return "phone";
  return "check";
}

export function decorate(node: Element, mark: Mark = symbol(node.textContent || "")) {
  if (node.querySelector(":scope > .guide-mark")) return;
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns,"svg");
  const path = document.createElementNS(ns,"path");
  svg.setAttribute("viewBox","0 0 24 24");
  svg.setAttribute("width","24");
  svg.setAttribute("height","24");
  svg.setAttribute("aria-hidden","true");
  svg.setAttribute("class","guide-mark mark-" + mark);
  svg.dataset.ink = art[mark][0];
  path.setAttribute("d",art[mark][1]);
  svg.append(path);
  node.prepend(svg);
}

// Key by meaning so sorting or switching carriers never changes an icon.
export function decorateAssessment(node: Element) {
  const text = node.textContent || "";
  decorate(node, /使用傷/.test(text) ? "scuff" : /側面|塗装/.test(text) ? "case" :
    /レンズ|電池/.test(text) ? "camera" : /画面割れ|水濡れ/.test(text) ? "damage" :
    /追加負担/.test(text) ? "yen" : symbol(text));
}

// A mark belongs to the explanation, not to every number in a price column.
function decorateEmphasis(content: HTMLElement) {
  for (const node of content.querySelectorAll("mark.guide-key, mark.guide-warning")) {
    if (node.closest(".guide-lead, table, .character-dialogue")) continue;
    const text = node.textContent || "";
    // Bind the icon to the first phrase. Later wbrs remain available on narrow screens.
    const first = node.firstChild;
    if (!(first instanceof Text)) continue;
    const start = document.createElement("span");
    start.className = "lab-mark-start";
    start.append(first);
    node.prepend(start);
    decorate(start, node.matches(".guide-warning") ? "alert" :
      /開通|期限/.test(text) ? "date" : /予算|端末代|支払い|有料/.test(text) ? "wallet" :
      /型番/.test(text) ? "phone" : /手続き|予約番号/.test(text) ? "ticket" : "sparkle");
  }
  for (const label of content.querySelectorAll("li > strong:first-child, .article-content > p > strong:first-child")) {
    if (label.closest("table,.watch-history,.watch-pending,.character-dialogue,.mobile-campaigns") ||
        label.parentElement?.querySelector(":scope > svg") || label.querySelector("svg")) continue;
    const text = label.textContent.trim();
    const mark = /^次は他社へ|^移行元/.test(text) ? "switch" :
      /^指定の買い替え/.test(text) ? "ticket" : /^返却時期/.test(text) ? "date" :
      /^返却する/.test(text) ? "back" : /^手元に残すなら/.test(text) ? "compare" :
      /^(手元に残す場合|機種と在庫|SIMフリー端末)/.test(text) ? "phone" :
      /^プランとオプション/.test(text) ? "check" : /^端末代 ＋/.test(text) ? "yen" : null;
    if (mark) {
      label.classList.add("lab-emphasis");
      decorate(label,mark);
    }
  }
  for (const [selector,mark] of [
    [".watch-rating strong","date"], [".watch-formula-total small","switch"],
    [".lab-hint","idea"], [".watch-device-photo figcaption strong","phone"],
  ] as const) {
    content.querySelectorAll(selector).forEach(node => decorate(node,mark));
  }
}

const comparisonMarks: Record<string, Mark> = {
  "return-breakdown":"yen", "return-carrier-terms":"id", "return-price-history":"chart",
  "return-device-scope":"phone", "return-plan-cost":"wallet", "return-scratches":"damage",
  "return-buy-timing":"date", "mnp-scatter-title":"chart", "mnp-total-cost":"yen",
  "mnp-cost-keep-title":"phone", "mnp-cost-return-title":"back", "campaign-details":"gift",
};

export function decorateGuide(content: HTMLElement) {
  if (content.closest(".article-shell--comparison.mobile-guide")) {
    decorateEmphasis(content);
    content.querySelectorAll(".watch-assessment .cc-title, .watch-assessment tbody tr > :first-child")
      .forEach(decorateAssessment);
    for (const heading of content.querySelectorAll("h2,h3,h4")) {
      if (Object.hasOwn(comparisonMarks,heading.id) && !heading.querySelector("svg,img,button")) {
        decorate(heading,comparisonMarks[heading.id]);
      }
    }
  }
  for (const heading of content.querySelectorAll("h2.chapter-heading, h3")) {
    if (heading.closest(".sim-guide,.plan-help,.mobile-campaigns,.character-dialogue,.campaign-reader-checks,.r-pick,table") ||
        heading.querySelector("svg,img,button")) continue;
    decorate(heading);
  }
  const hero = content.querySelector(".sim-hero h2");
  if (!hero) return;
  decorate(hero,"chart");
  const checks: Mark[] = ["ticket","wallet","phone","mail","id"];
  content.querySelectorAll(".campaign-reader-checks section:first-child .reader-faq summary")
    .forEach((node,i) => decorate(node,checks[i]));
  const title = content.querySelector("#campaign-switch-checklist");
  if (title) decorate(title,"check");
  for (const head of content.querySelectorAll(".campaign-table tbody th")) {
    const name = head.querySelector(".campaign-short-name")?.textContent || "";
    decorate(head, /再契約|おかえり|ただいま/.test(name) ? "back" :
      /手数料|クーポン/.test(name) ? "ticket" : /割引|値引き|半額|セール/.test(name) ? "price" :
      /ポイント|紹介|還元/.test(name) ? "points" : /購入|機種|GB|iPhone/.test(name) ? "phone" : "gift");
  }
}
