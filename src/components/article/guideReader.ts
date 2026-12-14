import { button } from "./mobileReader";
import { prepareTables } from "./guideTables";

export function startGuide(root: HTMLElement) {
  const article = root.querySelector<HTMLElement>(".article-content")!;
  const entry = root.querySelector<HTMLElement>(".gr-launch")!;
  const room = root.querySelector<HTMLDialogElement>(".gr-room")!;
  const menu = root.querySelector<HTMLDialogElement>(".gr-index")!;
  const detail = root.querySelector<HTMLDialogElement>(".gr-detail")!;
  const page = room.querySelector<HTMLElement>(".gr-page")!;
  const prev = room.querySelector<HTMLButtonElement>("[data-prev]")!;
  const next = room.querySelector<HTMLButtonElement>("[data-next]")!;
  const progress = room.querySelector<HTMLElement>("[data-progress]")!;
  const chapters = [...article.querySelectorAll<HTMLElement>("h2:not(.summary-head,.r-visually-hidden,.r-claim)")];
  const lightbox=document.getElementById("article-lightbox");
  const lightboxMarker=document.createComment("guide lightbox");
  lightbox?.before(lightboxMarker);
  room.addEventListener("keydown",e=>{
    if(e.key==="Escape" && lightbox && !lightbox.hidden) e.preventDefault();
  });
  const marker = document.createComment("guide article");
  article.before(marker);
  const list = menu.querySelector(".gr-list")!;
  let index = 0;
  let origin = 0;

  // Keep the live controls, anchors, data freshness timers and forms in one DOM.
  function jump(position: number) {
    const node = chapters[position];
    if (!node) return;
    const section = node.closest<HTMLElement>(".guide-lead") || node;
    page.scrollTo({top: page.scrollTop + section.getBoundingClientRect().top - page.getBoundingClientRect().top - 10, behavior:"instant"});
    page.focus({preventScroll:true});
    track();
  }
  function track() {
    if (!room.open) return;
    const top = page.getBoundingClientRect().top + 30;
    let current = -1;
    for (const [i,heading] of chapters.entries()) {
      const anchor = heading.closest(".guide-lead") || heading;
      if (anchor.getBoundingClientRect().top <= top) current = i;
    }
    if (page.scrollTop > 0 && page.scrollTop + page.clientHeight >= page.scrollHeight - 2) current = chapters.length-1;
    index = current;
    progress.textContent = current < 0 ? "はじめに" : (current+1)+" / "+chapters.length;
    prev.disabled = current < 0;
    next.disabled = current >= chapters.length-1;
  }
  page.addEventListener("scroll", track, { passive:true });
  prev.onclick = () => { if(index === 0) page.scrollTop=0; else jump(index-1); };
  next.onclick = () => jump(index+1);

  // One Back step per open layer. Replacing the index with a chapter uses the same step.
  const stack: HTMLDialogElement[] = [];
  function show(dialog: HTMLDialogElement, replace = false) {
    if (dialog.open) return;
    if (!stack.length) origin = window.scrollY;
    stack.push(dialog);
    if (!replace) history.pushState({...history.state,guideLayer:stack.length},"");
    dialog.showModal();
  }
  function dismiss() {
    const dialog = stack.pop();
    if (!dialog) return;
    if (dialog === room) {
      if(lightbox){
        if(!lightbox.hidden) lightbox.querySelector<HTMLButtonElement>(".lightbox-close")?.click();
        lightboxMarker.after(lightbox);
      }
      marker.after(article);
    }
    dialog.close();
    if (!stack.length) window.scrollTo({top:origin,behavior:"instant"});
  }
  function back() {
    if (history.state?.guideLayer === stack.length) history.back();
    else dismiss();
  }
  window.addEventListener("popstate", () => { if (stack.length) dismiss(); });
  for (const dialog of [menu,room,detail]) {
    dialog.addEventListener("cancel", e => { e.preventDefault(); back(); });
    dialog.querySelector<HTMLButtonElement>("[data-back]")!.onclick = back;
    dialog.addEventListener("click", e => {
      if(e.target !== dialog) return;
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) back();
    });
  }
  function read(position = -1) {
    if (room.open) {
      if (menu.open) {
        window.addEventListener("popstate", () => jump(position), {once:true});
        back();
      } else jump(position);
      return;
    }
    const replace = menu.open;
    if (replace) dismiss();
    if(lightbox)room.append(lightbox);
    page.append(article);
    show(room,replace);
    page.scrollTop = 0;
    if(position>=0) jump(position);
    track();
  }
  chapters.forEach((node,i)=>{
    const item = button(node.innerText.trim() || node.textContent.trim(),()=>read(i));
    // Retain the heading's server-generated word boundaries in the chapter list.
    const label = node.querySelector(".article-reading-text");
    if (label && label.textContent.trim() === item.textContent) item.replaceChildren(label.cloneNode(true));
    const number = document.createElement("span");
    number.textContent=String(i+1);
    item.prepend(number);
    list.append(item);
  });
  for(const btn of root.querySelectorAll<HTMLButtonElement>("[data-index]")) btn.onclick=()=>{
    [...list.children].forEach((item,i)=>item.toggleAttribute("aria-current",room.open && index===i));
    show(menu);
    list.querySelector("[aria-current]")?.scrollIntoView({block:"center"});
  };
  entry.querySelector<HTMLButtonElement>("[data-read]")!.onclick=()=>read();
  root.querySelector(".article-section-links")?.addEventListener("click",e=>{
    if(!(e instanceof MouseEvent) || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !(e.target instanceof Element)) return;
    const link=e.target.closest("a");
    if(!link || !matchMedia("(max-width:959px)").matches) return;
    const i=chapters.findIndex(h=>h.id===decodeURIComponent(link.hash.slice(1)));
    if(i>=0){e.preventDefault();read(i);}
  });
  // In-page links must stay within the active scroller and not add phantom dialog history.
  page.addEventListener("click", e=>{
    if(!(e.target instanceof Element)||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
    const link=e.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if(!link) return;
    const target=document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if(!target) return;
    e.preventDefault();
    if(page.contains(target)) target.scrollIntoView({block:"start"});
    else { window.addEventListener("popstate",()=>target.scrollIntoView(),{once:true}); back(); }
  });
  if(chapters.length) {
    entry.hidden=false;
    root.classList.add("gr-active");
  }
  prepareTables(article, detail, () => show(detail), back);
}
