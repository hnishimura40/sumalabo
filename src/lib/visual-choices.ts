import "../styles/visual-choices.css";

const icons = {
  movie: "details/0", cost: "details/1", japan: "details/2", caution: "details/3",
  book: "details/4", time: "details/5", sim: "mobile/0", phone: "mobile/1",
  search: "mobile/3", apply: "mobile/4", gift: "mobile/5",
  compare: "use/3", clock: "ai/3", alert: "ai/4", approve: "ai/5",
};
export type Art = keyof typeof icons;
export type PickerItem = {title:string; art:Art; nodes:Element[]};

export function picture(art:Art) {
  const [sheet,k]=icons[art].split("/");
  const tile=document.createElement("span");
  tile.className="vc-art";
  tile.setAttribute("aria-hidden","true");
  tile.style.backgroundImage="url(/images/home/visual-guide/"+sheet+".webp)";
  tile.style.backgroundPosition=(Number(k)%3*50)+"% "+(Math.floor(Number(k)/3)*100)+"%";
  return tile;
}

// Keep original markup, links and no-script reading order. Only one topic at a time on screen.
export function picker(host:Element, label:string, choices:PickerItem[], first=0) {
  const items=choices.filter(item=>item.nodes.length);
  if(items.length<2)return;
  const bar=document.createElement("div");
  bar.className="vc-choices";
  bar.setAttribute("role","group");
  bar.setAttribute("aria-label",label);
  bar.style.setProperty("--vc-count",String(items.length===4?4:Math.min(3,items.length)));
  const buttons=items.map(item=>{
    const button=document.createElement("button");
    button.type="button";
    const name=document.createElement("span");
    name.textContent=item.title;
    button.append(picture(item.art),name);
    bar.append(button);
    return button;
  });
  function select(index:number) {
    items.forEach((item,i)=>{
      buttons[i].setAttribute("aria-pressed",String(i===index));
      item.nodes.forEach(el=>el.toggleAttribute("data-vc-off",i!==index));
    });
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i));
  host.prepend(bar);
  select(first);
  return select;
}

// Sentence boundaries only. No truncation or copied paragraphs.
export function steps(element:HTMLElement){
  if(element.childElementCount || element.textContent.length<65)return;
  const parts=element.textContent.split(/(?<=。)\s*/u).filter(Boolean);
  if(parts.length<2)return;
  element.classList.add("vc-lines");
  element.replaceChildren(...parts.map(text=>{
    const span=document.createElement("span");
    span.textContent=text;
    return span;
  }));
}

export function amountMarks(container:Element){
  const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT);
  const nodes:Text[]=[];
  while(walker.nextNode())nodes.push(walker.currentNode as Text);
  for(const node of nodes){
    if(node.parentElement?.closest("strong,b,a,button,code,.vc-number"))continue;
    const parts=node.data.split(/([¥$][\d,]+(?:\.\d+)?|\d[\d,]*(?:\.\d+)?(?:円相当|円|ポイント|％|%|日以内|カ月目|カ月|GB|秒))/gu);
    if(parts.length<=1)continue;
    node.replaceWith(...parts.map((value,i)=>{
      if(i%2===0)return value;
      const n=document.createElement("strong");
      n.className="vc-number";n.textContent=value;return n;
    }));
  }
}
