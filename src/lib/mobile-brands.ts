import "../styles/mobile-brands.css";

// Editorial text treatments only. Keep original labels, capitalization and link targets.
const brands: Record<string,string> = {
  "楽天モバイル":"rakuten", "Rakuten Mobile":"rakuten", "ahamo":"ahamo",
  "ドコモ":"docomo", "docomo":"docomo", "NTTドコモ":"docomo",
  "au":"au", "KDDI":"kddi", "povo":"povo", "povo2.0":"povo",
  "UQ mobile":"uq", "UQモバイル":"uq", "ソフトバンク":"softbank", "SoftBank":"softbank",
  "Y!mobile":"ymobile", "ワイモバイル":"ymobile", "LINEMO":"linemo", "mineo":"mineo",
  "IIJmio":"iij", "日本通信SIM":"nihon", "日本通信":"nihon", "HISモバイル":"his",
  "Apple":"apple", "アップル":"apple", "iPhone":"apple", "Google":"google", "Pixel":"google",
  "Samsung":"samsung", "サムスン":"samsung", "Galaxy":"samsung", "OPPO":"oppo",
  "Xiaomi":"xiaomi", "シャオミ":"xiaomi", "REDMI":"xiaomi", "POCO":"xiaomi",
  "motorola":"moto", "Motorola":"moto", "モトローラ":"moto", "moto":"moto",
  "Nothing":"nothing", "nubia":"nubia", "ZTE":"zte", "AQUOS":"sharp", "SHARP":"sharp",
  "シャープ":"sharp", "arrows":"arrows", "FCNT":"arrows", "Xperia":"sony", "Sony":"sony",
  "ソニー":"sony", "SONY":"sony", "ASUS":"asus", "京セラ":"kyocera",
};
const escaped = Object.keys(brands).sort((a,b)=>b.length-a.length).map(s=>s.replaceAll(".", "\\."));
const word = new RegExp("(?<![a-zA-Z0-9])(?:"+escaped.join("|")+")(?![a-zA-Z0-9])","gu");

// Price rows are replaced on filtering. Only inspect structured names, never body
// copy, native controls, affiliate creatives, or the coordinates on the plot.
const names = [
  ".lab-carrier",".mnp-carrier",".lab-model",".mnp-model",".mnp-reference-model",
  ".mnp-finder [data-model] > strong",".mnp-finder [data-model] > strong + span",
  ".scatter-selection strong",".plan-row > span:first-child",".sim-name > span:first-child",
  ".campaign-company",".watch-result-source strong",".watch-pending strong",".watch-history li > a",
  ".watch-carrier-heading h3",".watch-table tbody th > a",".watch-assessment :is(dt,th)",
  "#reader-title","#gr-title",".gr-results button:not(.lab-offer) > span:first-child",
  ".watch-device-photo figcaption strong",
].join(",");
const labels = ".article-content :is(th,td:first-child,dt,.cc-title,strong,h2,h3,h4)";
const ignore = ".sl-brand,svg,script,style,select,option,code,pre,textarea,[contenteditable],.lab-spec,.lab-flag,.plan-star,.guide-mark,.mobile-carrier-cta,.mnp-carrier-ads,a[rel~=sponsored],[data-ad-slot]";
function applyLabel(el: Element) {
  if (el.closest(ignore) || el.querySelector(".sl-brand")) return;
  // Some labels are divided by wbr into several text nodes (日本 / 通信 / SIM).
  const single = el.querySelector<HTMLElement>(":scope > .article-reading-text:only-child");
  if (single && Object.hasOwn(brands,single.textContent.trim()) && !single.querySelector(":not(wbr)")) {
    single.classList.add("sl-brand");
    single.dataset.brand=brands[single.textContent.trim()];
    return;
  }
  // General articles: only short labels in comparisons, not sentences or inline links.
  if (!el.matches(names)) {
    const label = el.textContent.trim();
    if (el.closest("a,button,.campaign-table,.watch-table,.mnp-table,.sim-name,.watch-carrier-heading") ||
        label.length>38 || /[、。]/u.test(label) ||
        ![...label.matchAll(word)].some(m=>m.index===0 && /^(?:$|[ \u3000（(・／/0-9ぁ-ん])/u.test(label.slice(m[0].length)))) return;
  }
  const walker = document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
  const parts: Text[] = [];
  while(walker.nextNode()) {
    const part=walker.currentNode as Text;
    if (!part.parentElement?.closest(ignore) && part.data.trim()) parts.push(part);
  }
  for (const part of parts) {
    let start=0;
    const fragment=document.createDocumentFragment();
    for (const match of part.data.matchAll(word)) {
      if (match.index>start) fragment.append(part.data.slice(start,match.index));
      const name=document.createElement("span");
      name.className="sl-brand";
      name.dataset.brand=brands[match[0]];
      if (el.id==="gr-title" && part.data[match.index+match[0].length]==="　") {
        name.classList.add("sl-brand-carrier");
      }
      name.textContent=match[0];
      fragment.append(name);
      start=match.index+match[0].length;
      if (name.classList.contains("sl-brand-carrier")) {
        const gap=document.createElement("span");
        gap.className="sl-brand-gap";
        gap.textContent=part.data[start++];
        fragment.append(gap);
      }
    }
    if (start) {
      if(start<part.length) fragment.append(part.data.slice(start));
      part.replaceWith(fragment);
    }
  }
}

export function initMobileBrands(article: HTMLElement) {
  article.querySelectorAll(names+","+labels).forEach(applyLabel);
  if (!article.matches(".mobile-guide,.reading-guide")) return;
  const updates=new MutationObserver(records=>{
    const changed=new Set<Element>();
    for(const record of records) {
      for (const added of record.addedNodes) {
        if (!added.isConnected || added.parentElement?.closest(".sl-brand")) continue;
        if (added instanceof Element) {
          if (added.matches(".sl-brand")) continue;
          if (added.matches(names)) changed.add(added);
          added.querySelectorAll(names).forEach(el=>changed.add(el));
        } else if (added instanceof Text && added.parentElement?.matches(names)) {
          changed.add(added.parentElement);
        }
      }
    }
    changed.forEach(applyLabel);
  });
  updates.observe(article,{subtree:true,childList:true});
}
