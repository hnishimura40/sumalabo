import { decorateAssessment } from "./guideMarks";
import { setMobileText } from "../../lib/mobile-guide-wrap";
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
    if (!dual && current.closest(".watch-assessment")) decorateAssessment(title);
    prev.disabled=next.disabled=options.length<=selected.length;
    pair.disabled=options.length<2;
    pair.textContent=dual?"1件ずつ見る":"並べて比較";
    choices.replaceChildren();
    if(dual) selected.forEach((row,i)=>{
      const select=document.createElement("select");
      select.setAttribute("aria-label",(i+1)+"件目の選択");
      options.forEach((candidate,j)=>{
        const name = current.matches(".mnp-table")
          ? candidate.querySelector(".mnp-model")!.textContent + " " + candidate.dataset.storage + " ／ " + candidate.querySelector(".mnp-carrier")!.textContent
          : label(candidate);
        const opt=new Option(name,String(j),false,candidate===row);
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
          if (dual && index===0) {
            const phone=value.querySelector(".mnp-device")!;
            const photo=phone.querySelector("figure");
            if (photo) {
              phone.append(photo);
              const credit=photo.querySelector("figcaption");
              if(credit){
                const details=document.createElement("details");
                const summary=document.createElement("summary");
                summary.textContent="写真の出典";
                details.append(summary,...credit.childNodes);
                credit.append(details);
              }
            }
          }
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
    const lab = mnp || watch;
    const frame=table.closest<HTMLElement>(".mnp-table-frame,.guide-scroll,.r-tablewrap,.tbl-scroll")||table;
    const panel=document.createElement("div");
    panel.className="gr-panel" + (lab ? " lab-panel " + (mnp ? "lab-devices" : "lab-watch") : "");
    panel.dataset.pagefindIgnore="all";
    const bar=document.createElement("div");
    bar.className="gr-switch";
    const compact=button(lab ? "早見表" : "項目別",()=>mode(true));
    const full=button(lab ? "全項目" : "一覧表",()=>mode(false));
    const compare=button(product?"2製品を比較":mnp?"2機種を比較":watch?"2社を比較":"2件を比較",()=>{
      const rows=rowsOf(table); if(rows.length>1)open(table,rows[0],true);
    });
    bar.append(compact,full,compare);
    const body=document.createElement("div");
    const tabs=document.createElement("div");
    tabs.className="gr-metrics";
    const results=document.createElement("div");
    results.className="gr-results";
    let metric = watch ? 3 : mnp ? 2 : 1;
    const heading = document.createElement("div");
    heading.className="lab-columns";
    const text = (cls:string, value:string) => {
      const s=document.createElement("span");
      s.className="lab-"+cls;
      if (cls==="plan" || cls==="column" || cls==="spec" || cls==="model") setMobileText(s,value);
      else s.textContent=value;
      return s;
    };
    const addHeading = (...items:string[]) => heading.replaceChildren(...items.map(h=>text("column",h)));
    if (lab) {
      body.classList.add("lab-body");
      if (watch) {
        for (const i of [2,3]) {
          const b = button(i===2 ? "指定の買い替え" : "次は他社へ",()=>{metric=i;refresh()});
          b.dataset.column=String(i);
          tabs.append(b);
        }
      } else {
        tabs.hidden=true;
      }
    }
    if (!lab) {
      const select=document.createElement("select");
      select.setAttribute("aria-label","比較する項目");
      headers.slice(1).forEach((name,i)=>select.append(new Option(name,String(i+1))));
      select.onchange=()=>{metric=Number(select.value);refresh()};
      tabs.append(select);
    } else {
      body.append(tabs,heading);
    }
    body.append(...(lab ? [results] : [tabs, results]));
    if (lab) {
      const note=document.createElement("p");
      note.className="lab-key";
      const phrases=mnp
        ? ["機種を選ぶと条件・仕様・出典を表示。","回線料と手数料は別。","「―」は返却額の掲載なし。"]
        : ["費用込みは","返却料・契約料などを","含む端末負担額です。","回線料金は別です。"];
      for (const phrase of phrases) {
        if(note.childNodes.length)note.append(document.createElement("wbr"));
        note.append(phrase);
      }
      body.insertBefore(note,heading);
    }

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
      if (watch) panel.classList.toggle("lab-renew",metric===2);
      if(mnp) addHeading("機種・容量","携帯会社","値引き前","乗り換え一括","返却時の負担額","対象プラン");
      if(watch) addHeading("携帯会社","返却までの端末代","返却料（通常）","契約料",metric===2?"買い替え・費用込み":"他社へ・費用込み");
      results.replaceChildren();
      rows.forEach((row,index)=>{
        const control=button("",()=>open(table,row));
        const model=row.querySelector(".mnp-model");
        if(lab){
          control.className="lab-offer";
          const amount=(i:number)=>row.cells[i].querySelector(".mnp-yen")?.textContent.trim() ?? row.cells[i].textContent.trim();
          if (mnp) {
            const first = row.cells[0];
            const photo=first.querySelector<HTMLImageElement>(".mnp-photo img");
            const device=text("model",model!.textContent.trim());
            const info=row.querySelector(".mnp-specs")!;
            const spec=info.querySelectorAll("dd");
            device.append(text("spec",[row.dataset.storage,spec[2]?.textContent].filter(Boolean).join("・")));
            if(photo){
              const thumb=photo.cloneNode() as HTMLImageElement;
              thumb.alt="";
              thumb.className="lab-thumb";
              device.prepend(thumb);
            }
            const carrier=text("carrier",first.querySelector(".mnp-carrier")!.textContent.trim());
            const buy=text("buy",amount(2));
            buy.prepend(text("mini","乗換一括"));
            const returning=text("return",row.dataset.return==="1"?amount(3):"―");
            returning.prepend(text("mini","返却時負担"));
            if(row.dataset.installments) returning.append(text("sub",row.dataset.installments+"回払い・要返却"));
            // Keep the full eligibility terms in the detail dialog and accessible name.
            const terms=row.cells[5].querySelector("dd")!.textContent.trim();
            const plan=text("plan",terms
              .replace(/^ギガプランの音声SIMまたは音声eSIM$/u,"ギガプラン（音声SIM／音声eSIM）")
              .replace(/^楽天の標準音声プランまたはU-NEXT付きの音声プラン$/u,"楽天の音声プラン（標準／U-NEXT付き）")
              .replace(/^シンプル3 MまたはL/u,"シンプル3 M/L")
              .replace(/^コミコミプランバリューまたはトクトクプラン2$/u,"コミコミプランバリュー／トクトクプラン2"));
            plan.prepend(text("mini","対象"));
            for(const flag of first.querySelectorAll(".mnp-flag:not([hidden])"))device.append(text("flag",flag.textContent));
            const before=text("before",amount(1));
            before.prepend(text("mini","値引き前"));
            control.append(device,carrier,before,buy,returning,plan);
            control.setAttribute("aria-label",[carrier.textContent,device.textContent,"値引き前"+amount(1),"乗り換え一括"+amount(2),row.dataset.return==="1"?"返却時の負担額"+amount(3):"返却額の掲載なし","対象プラン"+terms,"詳細を見る"].join("、"));
          } else {
            const carrier=text("carrier",label(row));
            const stale=row.querySelector("[data-watch-stale]:not([hidden])");
            if(stale) carrier.append(text("flag",stale.textContent));
            control.append(carrier,text("cost",amount(1)),text("fee",amount(4)),text("admin",amount(5)),text("total",amount(metric)));
            control.setAttribute("aria-label",carrier.textContent+"、返却までの端末代"+amount(1)+"、"+(metric===2?"指定の買い替え":"次は他社へ")+"、費用込み"+amount(metric)+"。条件を見る");
          }
          const arrow=text("arrow","›");
          arrow.setAttribute("aria-hidden","true");
          control.append(arrow);
          results.append(control);
          if (mnp && rows.length>=5 && ((index+1)%6===0 || index===rows.length-1)) {
            const checkpoint=document.createElement("div");
            checkpoint.className="lab-checkpoint";
            const resetView=button("↑ 絞り込みに戻る",()=>{
              const toolbar=table.closest("[data-mnp-prices]")!.querySelector<HTMLElement>(".mnp-toolbar")!;
              toolbar.scrollIntoView({block:"start"});
              toolbar.querySelector<HTMLElement>("button")?.focus({preventScroll:true});
            });
            resetView.className="lab-back";
            const progress=document.createElement("progress");
            progress.max=rows.length;
            progress.value=index+1;
            progress.setAttribute("aria-label","一覧の現在位置");
            checkpoint.append(text("progress",(index+1)+" / "+rows.length+"件"), progress, resetView);
            results.append(checkpoint);
          }
          return;
        }
        const name=document.createElement("span");
        name.textContent=label(row);
        for(const flag of row.cells[0].querySelectorAll("small:not([hidden])"))name.append(flag.cloneNode(true));
        const value=document.createElement("strong");
        const cell=row.cells[metric];
        value.textContent=(cell.querySelector(".mnp-yen,.mnp-return-note")||cell).textContent.trim();
        if(value.textContent.length>18)value.className="gr-note";
        if (article.closest(".article-shell--price-watch")) {
          // Retain the line breaks from the original assessment table without copying links.
          for (const [source,dest] of [[row.cells[0],name],[cell,value]] as const) {
            const wrapped=source.querySelector(":scope > .article-reading-text");
            if (wrapped && wrapped.textContent===dest.textContent) dest.replaceChildren(wrapped.cloneNode(true));
            else setMobileText(dest,dest.textContent);
          }
        }
        if (table.closest(".watch-assessment")) decorateAssessment(name);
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
    if (!lab) narrow.addEventListener("change",()=>mode(narrow.matches));
    mode(lab || narrow.matches);
  }
}
