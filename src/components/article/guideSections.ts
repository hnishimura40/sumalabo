// Theme existing blocks in place. Tables, headings, links and their fragment IDs
// must survive moving the article into the full-screen reader.
const tones = ["mint", "blue", "gold", "violet"] as const;
type Tone = typeof tones[number];

function topic(label: string, index: number): Tone {
  if (/注意|リスク|特典|割引|対象だったら|被害|傷|違約/.test(label)) return "gold";
  if (/手続|乗り換え|向いている|公開する|買い時|まとめ|処分|対策|守る|よくある質問/.test(label)) return "violet";
  if (/比較|違い|条件|内訳|選び方|調べ方|対応|確認/.test(label)) return "blue";
  if (/月額|料金|メリット|使い方|総額|とは何/.test(label)) return "mint";
  return tones[index % tones.length];
}

// Match reviewed phrases only. Keep the server's wbr nodes and text intact.
const keyPhrase = /予約番号なし|分割払い中の端末代がなくなるわけではありません|支払い名義|対応端末|型番を調べ|有料サービス|割引が終わる月|端末代・補償・通話定額|受取手続き|翌月末までに開通|毎月の通信料金|スマホ本体に通信契約の情報を入れて使うSIM|役割は物理SIMと同じ|通信速度の安定感|自分の使い方に合うか|ネットワーク利用制限|保証や返品条件|分かりやすくまとまっている|選択肢が多い|予算は端末代|他社に移るかで総額が変わります|共有する相手|公開先と閲覧範囲|権限のない人|利用通知をオン|本体のWh表示|同時充電|型番とシリアルナンバー/u;
const caution = /予約番号には有効期限がある|契約解除料が発生する条件|預け入れはできません|直ちに使用を中止|身に覚えのない決済・送金/u;

function highlight(block: Element, pattern: RegExp, kind: string) {
  for (const span of block.querySelectorAll(".article-reading-text")) {
    if (span.closest("a,button,code,pre,summary,mark") || span.querySelector(":scope > :not(wbr,mark)")) continue;
    const match = pattern.exec(span.textContent);
    if (!match) continue;
    const range = document.createRange();
    let offset = 0;
    for (const node of span.childNodes) {
      if (!(node instanceof Text)) {
        offset += node.textContent?.length ?? 0;
        continue;
      }
      const end = match.index + match[0].length;
      if (offset <= match.index && match.index < offset + node.length) range.setStart(node,match.index-offset);
      if (offset < end && end <= offset + node.length) {
        range.setEnd(node,end-offset);
        const mark = document.createElement("mark");
        mark.className = kind;
        range.surroundContents(mark);
        return;
      }
      offset += node.length;
    }
  }
}

export function themeGuide(root: HTMLElement) {
  const content = root.querySelector<HTMLElement>(".article-content")!;
  const campaign = root.classList.contains("article-shell--campaign-guide");
  const jumps = [...root.querySelectorAll<HTMLAnchorElement>(".article-section-links a")];
  const chapters = [...content.querySelectorAll<HTMLElement>("h2:not(.r-visually-hidden,.r-claim,.summary-head)")];
  const menu = root.querySelectorAll<HTMLElement>(".gr-list button");
  let previous: Tone | undefined;
  chapters.forEach((heading,i) => {
    if (heading.closest(".plan-help,.summary,.campaign-reader-checks,.sim-guide,.mobile-campaigns")) return;
    const section = heading.closest<HTMLElement>(".feature-section,.article-slide-section,.watch-device-notes,.guide-lead,.mnp-finder,.scatter,.r-summary,.offer-faq") || heading;
    const n = jumps.findIndex(link => heading.id && decodeURIComponent(link.hash.slice(1)) === heading.id);
    let tone = topic(heading.textContent, i);
    if (campaign) {
      if (heading.closest(".offer-faq")) tone = "gold";
      else if (heading.id === "mobile-activation") tone = "violet";
      else if (heading.nextElementSibling?.matches(".mobile-carrier-cta")) tone = "blue";
      else if (heading.nextElementSibling?.matches(".bill-example") || heading.id.startsWith("料金を見直す")) tone = "mint";
    } else if (tone === previous) tone = tones[(tones.indexOf(tone)+1) % tones.length];
    previous = tone;
    if (n >= 0 && !campaign) jumps[n].dataset.tone = tone;
    if (menu[i]) menu[i].dataset.tone = tone;
    section.dataset.tone = tone;
    heading.classList.add("chapter-heading");
    if (section === heading || section.matches(".guide-lead")) {
      let node = section.nextElementSibling as HTMLElement | null;
      while (node && !node.matches("h2,section,.campaign-reader-checks,.feature-section,.guide-lead,.character-dialogue,.plan-help,.sim-guide")) {
        if (node.matches("p,ul,ol,table,dl,.bill-example,.mobile-carrier-cta,.point-grid,.check-box,.gr-panel,.watch-formula,.watch-carriers,.guide-scroll")) node.dataset.tone = tone;
        node = node.nextElementSibling as HTMLElement | null;
      }
    }
  });
  for (const p of content.querySelectorAll("p, .campaign-table td:nth-child(6)")) {
    if (p.closest(".character-dialogue,.campaign-offer,pre,.plan-help")) continue;
    highlight(p, caution, "guide-warning");
    highlight(p, keyPhrase, "guide-key");
  }
}

// Keep section links below the actual header, including wrapped menus and zoom.
export function followCampaign(root: HTMLElement, guide: HTMLElement, links: HTMLAnchorElement[]) {
  const header = document.querySelector<HTMLElement>(".site-header")!;
  const nav = links[0].parentElement!;
  const offers = root.querySelector<HTMLElement>(".mobile-campaigns")!;
  const checks = root.querySelector<HTMLElement>(".campaign-reader-checks")!;
  const faq = root.querySelector<HTMLElement>(".offer-faq")!;
  offers.dataset.tone = "gold";
  checks.dataset.tone = "violet";
  links.forEach((link,i) => link.dataset.tone = tones[i]);
  for (const [heading,i] of [["#mobile-campaigns",2],["#campaign-switch-checklist",3]] as const) {
    const icon = links[i].querySelector("svg");
    if (icon) root.querySelector(heading)?.prepend(icon.cloneNode(true));
  }
  // A sticky link bar's current position cannot serve as its own return target.
  root.querySelectorAll<HTMLAnchorElement>(".plan-back").forEach(link => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      guide.scrollIntoView({block:"start",behavior:"instant"});
      links[guide.dataset.tone === "blue" ? 1 : 0].focus({preventScroll:true});
    });
  });
  let active = -1;
  let edge = 0;
  let frame = 0;
  function track() {
    frame = 0;
    let index = guide.dataset.tone === "blue" ? 1 : 0;
    if (offers.getBoundingClientRect().top <= edge) {
      index = offers.getBoundingClientRect().bottom > edge ? 2 : 0;
      if (checks.getBoundingClientRect().top <= edge) index = 3;
      if (faq.getBoundingClientRect().top <= edge && faq.getBoundingClientRect().bottom > edge) index = 2;
    }
    if (index === active) return;
    active = index;
    links.forEach((link,i) => {
      if (i === index) link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    });
  }
  function measure() {
    const top = header.offsetHeight;
    root.style.setProperty("--tabs-top", top+"px");
    root.style.setProperty("--tabs-offset", (top + nav.offsetHeight + 12)+"px");
    edge = top + nav.offsetHeight + Math.min(100,innerHeight*.13);
    track();
  }
  const observer = new ResizeObserver(measure);
  observer.observe(header);
  observer.observe(nav);
  observer.observe(guide);
  observer.observe(offers);
  window.addEventListener("scroll", () => { if (!frame) frame = requestAnimationFrame(track); }, {passive:true});
  measure();
  return track;
}
