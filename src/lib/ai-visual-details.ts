import {picker,picture,steps,amountMarks,type PickerItem,type Art} from "./visual-choices";

function entry(title:string,art:Art,...nodes:(Element|null|undefined)[]):PickerItem{
  return {title,art,nodes:nodes.filter((node):node is Element=>!!node)};
}

function clip(host:Element){
  const graphic=document.createElement("div");
  graphic.className="vc-clip";
  const data:[Art,string,string][]=[["cost","無料枠","上限あり"],["movie","音声付き","動画を生成"],["time","最長30秒","1クリップ"]];
  for(const [art,title,note] of data){
    const cell=document.createElement("span"),value=document.createElement("b");
    value.textContent=title;
    cell.append(picture(art),value,note);
    graphic.append(cell);
  }
  host.prepend(graphic);
}

// Keep every condition and primary source available even if JavaScript is disabled.
for(const box of document.querySelectorAll<HTMLElement>(".ai-detail-body")){
  const list=box.querySelector("dl")!;
  const pairs=Array.from(list.querySelectorAll("dt")).map(dt=>[dt,dt.nextElementSibling]);
  if(pairs.length!==7)continue;
  box.querySelectorAll<HTMLElement>("dd").forEach(dd=>{steps(dd);amountMarks(dd)});
  picker(box,"知りたい条件",[
    entry("特徴","search",...pairs[0]),
    entry("料金","cost",...pairs[1]),
    entry("日本対応","japan",...pairs[2]),
    entry("注意点","caution",...pairs[5]),
    entry("提供元","approve",...pairs[3],...pairs[4]),
    entry("出典","book",...pairs[6],box.querySelector(".ai-source-links"))
  ]);
  if(box.closest("#detail-muse"))clip(box);
}

for(const holder of document.querySelectorAll<HTMLElement>(".terms-key-grid")){
  const nodes=holder.querySelectorAll(":scope > .terms-key-block");
  if(nodes.length!==4)continue;
  holder.classList.add("vc-enabled");
  picker(holder,"プランと利用条件",[
    entry("無料枠","gift",nodes[2]),entry("有料版","apply",nodes[3]),
    entry("料金","cost",nodes[0]),entry("日本対応","japan",nodes[1])
  ]);
  if(holder.closest("#major-detail-muse"))clip(holder);
}

for(const ev of document.querySelectorAll<HTMLElement>(".terms-evidence-body")){
  const info=ev.querySelector("dl"), sources=ev.querySelector(".terms-source-links"), negatives=ev.querySelector(".terms-negative-list");
  if(!info||!sources||!negatives)continue;
  picker(ev,"根拠の種類",[
    entry("提供元","japan",info),
    entry("公式資料","book",sources.previousElementSibling,sources),
    entry("非対応","caution",negatives.previousElementSibling,negatives)
  ]);
}

for(const box of document.querySelectorAll<HTMLElement>(".service-explanation,.service-faq")){
  const content=box.querySelector<HTMLElement>(":scope > p");
  if(!content)continue;
  steps(content);amountMarks(content);
  const links=box.querySelector(":scope > .service-sources");
  if(!links)continue;
  const wrap=document.createElement("div");
  content.before(wrap);
  const sourceTitle=box.closest(".service-feature")?.querySelector("h3")?.textContent||"";
  const isMovie=sourceTitle.includes("動画");
  const art:Art=isMovie?"movie":/料金|有料|費用|上限|課金/.test(sourceTitle)?"cost":/設定|承認|確認/.test(sourceTitle)?"approve":/通知|定期/.test(sourceTitle)?"alert":"search";
  picker(wrap,"説明と出典",[entry(box.matches(".service-faq")?"回答":"利用条件",art,content),entry("公式資料","book",links)]);
  if(isMovie&&location.pathname.includes("/services/muse/"))clip(wrap);
}

for(const fold of document.querySelectorAll<HTMLElement>(".type-explanation,.type-note,.model-disclosure .evidence-row-body,.benchmark-explainer,.plan-prices")){
  const items=Array.from(fold.children).filter(n=>!n.matches("summary"));
  if(items.length<2)continue;
  const host=document.createElement("div");
  items[0].before(host);
  const choices=fold.matches(".type-explanation")?
    [entry("会話","search",items[0]),entry("依頼文","apply",items[1]),entry("使えるAI","book",...items.slice(2))]:
    fold.matches(".type-note")?[entry("分類","book",items[0]),entry("条件","caution",...items.slice(1))]:
    fold.matches(".plan-prices")?[entry("料金一覧","cost",items[0],items[1]),entry("確認日・換算","time",...items.slice(2))]:
    fold.matches(".benchmark-explainer")?[entry("指数の見方","compare",items[0]),entry("注意点","caution",...items.slice(1))]:
    [entry("使い分け","compare",items[0]),entry("条件・出典","book",...items.slice(1))];
  picker(host,"詳しく見る項目",choices);
}
for(const list of document.querySelectorAll<HTMLOListElement>(".update-archive .update-timeline")){
  const entries=Array.from(list.children);
  const host=document.createElement("div");
  list.before(host);
  const groups:PickerItem[]=[];
  for(let i=0;i<entries.length;i+=5){
    const nodes=entries.slice(i,i+5);
    const date=(el:Element)=>el.querySelector("time")!.textContent.slice(5).replace(".","/");
    groups.push(entry(date(nodes[0])+"〜"+date(nodes[nodes.length-1]),"time",...nodes));
  }
  picker(host,"更新日",groups);
}
