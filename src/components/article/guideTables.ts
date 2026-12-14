import { button, swipe } from "./mobileReader";

type Row = HTMLTableRowElement;
function label(row:Row) {
  const head=row.cells[0];
  const model = head.querySelector(".mnp-model");
  if (model) return head.querySelector(".mnp-carrier")!.textContent + "　" + model.textContent;
  return (head.querySelector("a[href^='#product-']") || head.querySelector("a") || head).textContent.trim();
}
function copy(cell:Element) {
  const value = document.createElement("div");
  value.className="gr-value";
  for (const n of cell.childNodes) value.append(n.cloneNode(true));
  value.querySelectorAll("[id]").forEach(n=>n.removeAttribute("id"));
  value.querySelectorAll(".mnp-mobile-label, [hidden]").forEach(n=>n.remove());
  return value;
}

export function prepareTables(article:HTMLElement, dialog:HTMLDialogElement, show:()=>void, back:()=>void) {
  const fields=dialog.querySelector<HTMLElement>(".gr-fields")!;
  const title=dialog.querySelector<HTMLElement>("#gr-title")!;
  const progress=dialog.querySelector<HTMLElement>("[data-progress]")!;
  const choices=dialog.querySelector<HTMLElement>(".gr-choices")!;
  const pair=dialog.querySelector<HTMLButtonElement>("[data-pair]")!;
  const prev=dialog.querySelector<HTMLButtonElement>("[data-prev]")!;
  const next=dialog.querySelector<HTMLButtonElement>("[data-next]")!;
  const narrow=matchMedia("(max-width:959px)");
  let current:HTMLTableElement;
  let selected:Row[]=[];
  let options:Row[]=[];
  function open(table:HTMLTableElement,row:Row,compare=false) {
    current=table;
    options=rowsOf(table);
    if(!options.includes(row)) return;
    selected=[row];
    if(compare && options.length>1) selected.push(options.find(r=>r!==row)!);
    render();
    show();
  }
  function render() {
    const dual=selected.length>1;
    dialog.classList.toggle("gr-dual",dual);
    progress.textContent=dual?"":(options.indexOf(selected[0])+1)+" / "+options.length;
    title.textContent=dual?(current.matches(".watch-table")?"2社を比較":current.matches(".mnp-table")?"2機種を比較":current.matches(".r-table")?"2製品を比較":"2件を比較"):label(selected[0]);
    prev.disabled=next.disabled=options.length<=selected.length;
    pair.disabled=options.length<2;
    pair.textContent=dual?"1件ずつ見る":"並べて比較";
    choices.replaceChildren();
    if(dual) selected.forEach((row,i)=>{
      const select=document.createElement("select");
      select.setAttribute("aria-label",(i+1)+"件目の選択");
      options.forEach((candidate,j)=>{
        const opt=new Option(label(candidate),String(j),false,candidate===row);
        opt.disabled=candidate===selected[1-i];
        select.append(opt);
      });
      select.onchange=()=>{
        selected[i]=options[Number(select.value)];
        render();
        choices.querySelectorAll("select")[i].focus({preventScroll:true});
      };
      choices.append(select);
    });
    fields.replaceChildren();
    const heads=[...current.rows[0].cells];
    const isPhone=current.matches(".mnp-table");
    const pricePair=isPhone && !dual ? document.createElement("div") : null;
    if(pricePair)pricePair.className="gr-price-pair";
    const order=heads.map((_,i)=>i);
    for(const index of order){
      const line=document.createElement("section");
      line.dataset.field=String(index);
      const key=document.createElement("h3");
      key.textContent=heads[index].textContent.trim();
      line.append(key);
      for(const row of selected){
        const value=copy(row.cells[index]);
        if(isPhone){
          if(!dual && index===0) {
            value.querySelectorAll(".mnp-carrier,.mnp-model").forEach(n=>n.remove());
            key.textContent="公式仕様・写真";
          }
          // The compact table labels are already shown above the field.
          if(index>=4 && index<=7) value.querySelector("dt")?.remove();
          value.querySelectorAll("[class^='mnp-']").forEach(node=>node.className=node.className.replaceAll("mnp-","gr-device-"));
        }
        if(index===0 && current.matches(".mnp-table")){
          for(const flag of article.querySelectorAll(".mnp-common-flags:not([hidden]) .mnp-flag:not([hidden])")) value.append(flag.cloneNode(true));
        }
        if(index===0 && current.matches(".r-table")) {
          value.querySelector("figure")?.remove();
        }
        line.append(value);
      }
      if(index===0 && !line.querySelector("a,img,.mnp-flag,small") && !dual) continue;
      if(pricePair && (index===1 || index===2)) {
        pricePair.append(line);
        if(index===2) fields.append(pricePair);
      } else fields.append(line);
    }
    if(current.matches(".watch-table")) {
      const line=document.createElement("section");
      for(const row of selected) {
        const source=article.querySelector<HTMLElement>('[data-watch-ranked="'+row.dataset.watchOffer+'"]:not([hidden])');
        const value=document.createElement("div");
        value.className="gr-value";
        if(source) for(const node of source.querySelectorAll(".watch-carrier-prices,.watch-carrier-conditions,.watch-sources")) {
          const part=node.cloneNode(true) as HTMLElement;
          if(part instanceof HTMLDetailsElement) part.open=true;
          value.append(part);
        }
        line.append(value);
      }
      if(line.textContent.trim()) fields.append(line);
    }
    fields.scrollTop=0;
  }
  function step(d:number){
    if(options.length<=selected.length)return;
    const other=selected[1];
    let i=options.indexOf(selected[0]);
    do { i=(i+d+options.length)%options.length; } while(options[i]===other);
    selected[0]=options[i];render();
  }
  prev.onclick=()=>step(-1);
  next.onclick=()=>step(1);
  pair.onclick=()=>open(current,selected[0],selected.length===1);
  swipe(fields,step);
  fields.addEventListener("click",event=>{
    if(!(event.target instanceof Element))return;
    const link=event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if(!link||event.ctrlKey||event.metaKey||event.shiftKey)return;
    const target=document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if(!target)return;
    event.preventDefault();
    window.addEventListener("popstate",()=>target.scrollIntoView({block:"start"}),{once:true});
    back();
  });

  const rowsOf=(table:HTMLTableElement)=>[...table.tBodies[0].rows].filter(r=>!r.hidden);
  for (const table of article.querySelectorAll<HTMLTableElement>("table")) {
    if(!table.tHead || !table.tBodies.length || !table.tBodies[0].rows.length) continue;
    const headers=[...table.rows[0].cells].map(c=>c.textContent.trim());
    if([...table.tBodies[0].rows].some(row=>row.cells.length!==headers.length))continue;
    if(headers.length<=4){
      table.classList.add("gr-simple","gr-cols-"+headers.length);
      continue;
    }
    const mnp=table.matches(".mnp-table");
    const watch=table.matches(".watch-table");
    const product=table.matches(".r-table");
    const frame=table.closest<HTMLElement>(".mnp-table-frame,.guide-scroll,.r-tablewrap,.tbl-scroll")||table;
    const panel=document.createElement("div");
    panel.className="gr-panel";
    panel.dataset.pagefindIgnore="all";
    const bar=document.createElement("div");
    bar.className="gr-switch";
    const compact=button("項目別",()=>mode(true));
    const full=button("一覧表",()=>mode(false));
    const compare=button(product?"2製品を比較":mnp?"2機種を比較":watch?"2社を比較":"2件を比較",()=>{
      const rows=rowsOf(table); if(rows.length>1)open(table,rows[0],true);
    });
    bar.append(compact,full,compare);
    const body=document.createElement("div");
    const tabs=document.createElement("div");
    tabs.className="gr-metrics";
    const results=document.createElement("div");
    results.className="gr-results";
    let metric=mnp?2:1;
    const columns=mnp?[2,3,1]:headers.map((_,i)=>i).slice(1);
    if(watch||mnp){
      for(const i of columns) {
        const b=button(headers[i],()=>{metric=i;refresh()});
        if (watch && (i===1 || i===2)) {
          b.replaceChildren(i===1?"返却までの":"指定の",document.createElement("br"),i===1?"端末代":"買い替えあり");
        }
        b.dataset.column=String(i);tabs.append(b);
      }
    } else {
      const select=document.createElement("select");
      select.setAttribute("aria-label","比較する項目");
      for(const i of columns)select.append(new Option(headers[i],String(i)));
      select.onchange=()=>{metric=Number(select.value);refresh()};
      tabs.append(select);
    }
    body.append(tabs,results);
    panel.append(bar,body);
    frame.before(panel);
    function mode(useItems:boolean) {
      compact.setAttribute("aria-pressed",String(useItems));
      full.setAttribute("aria-pressed",String(!useItems));
      frame.classList.toggle("gr-original-hidden",useItems);
      body.hidden=!useItems;
      refresh();
    }
    function refresh(){
      const rows=rowsOf(table);
      panel.hidden=!rows.length||table.hidden;
      compare.disabled=rows.length<2;
      if(body.hidden)return;
      for(const b of tabs.querySelectorAll("button")) b.setAttribute("aria-pressed",String(Number(b.dataset.column)===metric));
      results.replaceChildren();
      rows.forEach(row=>{
        const control=button("",()=>open(table,row));
        const name=document.createElement("span");
        const model=row.querySelector(".mnp-model");
        if(model){
          const carrier=document.createElement("small");
          carrier.textContent=row.querySelector(".mnp-carrier")!.textContent;
          name.append(carrier,model.textContent);
        } else name.textContent=label(row);
        for(const flag of row.cells[0].querySelectorAll(".mnp-flag:not([hidden]),small:not([hidden])"))name.append(flag.cloneNode(true));
        const value=document.createElement("strong");
        const cell=row.cells[metric];
        value.textContent=(cell.querySelector(".mnp-yen,.mnp-return-note")||cell).textContent.trim();
        if(mnp && metric===3 && !cell.querySelector(".mnp-yen"))value.className="gr-note";
        if(value.textContent.length>18)value.className="gr-note";
        const arrow=document.createElement("span");
        arrow.textContent="›";
        arrow.setAttribute("aria-hidden","true");
        control.append(name,value,arrow);
        results.append(control);
      });
    }
    function sync(){
      refresh();
      if(dialog.open && current===table){
        options=rowsOf(table);
        if(selected.some(row=>!options.includes(row)))back();
        else {
          const top=fields.scrollTop;
          render();
          fields.scrollTop=top;
        }
      }
    }
    if(mnp)table.closest("[data-mnp-prices]")!.addEventListener("mnp-catalog-refresh",sync);
    if(watch || product)new MutationObserver(sync).observe(table,{subtree:true,attributes:true,attributeFilter:["hidden"]});
    narrow.addEventListener("change",()=>mode(narrow.matches));
    mode(narrow.matches);
  }
}
