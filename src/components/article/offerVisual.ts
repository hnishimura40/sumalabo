import { picker, amountMarks, type Art, type PickerItem } from "../../lib/visual-choices";

const labels: Record<string,[string,Art]> = {
  "向いている人":["向く人","search"], "特典":["特典","gift"], "月額料金":["月額","cost"], "手数料":["手数料","sim"],
  "対象者":["対象者","phone"], "必須条件":["必須条件","apply"], "対象外・併用条件":["対象外","caution"], "注意点":["注意点","alert"],
  "申込経路・エントリー":["申込先","apply"], "受取時期・方法":["受取方法","gift"], "申込期限":["期限","time"]
};

// Only chart a verified point breakdown; if the source changes, keep the supplied text.
function applePoints(dd:HTMLElement){
  const text=dd.textContent;
  if(!text.includes("122ポイント／月")||!text.includes("61ポイント／月")||!text.includes("25カ月目")||!text.includes("1,350円"))return;
  const figure=document.createElement("figure");
  figure.className="vc-points";
  const caption=document.createElement("figcaption");
  caption.textContent="月1,350円・割引なしの例";
  figure.append(caption);
  for(const [term,amount] of [["初回24カ月",122],["25カ月目〜",61],["再加入",61]] as const){
    const row=document.createElement("div"),bar=document.createElement("i"),n=document.createElement("b");
    n.textContent=amount+" pt/月";
    bar.style.setProperty("--ratio",amount/122*100+"%");
    const label=document.createElement("span");label.textContent=term;
    row.append(label,bar,n);figure.append(row);
  }
  if(text==="初回加入は1〜24カ月目に、割引後の税抜月額（消費税を含める前の料金）の10％相当。割引なしの月1,350円なら122ポイント／月。25カ月目以降・同じ回線での再加入は5％相当で、通常61ポイント／月です。PayPayポイントでの付与で、請求の値引きや現金還元ではありません。"&&!dd.querySelector("a")){
    dd.textContent="割引後の税抜額に対し、初回24カ月は10％、以降と同じ回線での再加入は5％。PayPayポイントで付与（値引き・現金還元なし）。";
    amountMarks(dd);
  }
  dd.prepend(figure);
}

function rewardSchedule(dd:HTMLElement){
  if(dd.querySelector("a"))return;
  const schedules:Record<string,[string,number[],string]>={
    "期間・用途限定dポイント4,000ポイントを5カ月、合計20,000ポイント。現金の一括還元ではありません。":["期間・用途限定dポイント",[4000,4000,4000,4000,4000],"5カ月に分けて付与。現金の一括還元なし。"],
    "楽天ポイント合計10,000ポイント。現在は4,000・3,000・3,000ポイントの3回に分けて受け取ります。":["楽天ポイント",[4000,3000,3000],"3回に分けて付与。"]
  };
  const reward=schedules[dd.textContent.trim()];
  if(!reward)return;
  const [name,values,note]=reward;
  const fig=document.createElement("figure");
  fig.className="vc-schedule";
  fig.style.setProperty("--parts",String(values.length));
  const caption=document.createElement("figcaption");
  caption.textContent=name+"　計"+values.reduce((a,b)=>a+b,0).toLocaleString("ja-JP")+" pt";
  fig.append(caption);
  for(const [i,value] of values.entries()){
    const col=document.createElement("span"),n=document.createElement("b"),bar=document.createElement("i");
    bar.style.height=value/Math.max(...values)*44+"px";
    n.textContent=value.toLocaleString("ja-JP");
    col.append(n,bar,(i+1)+"回目");
    fig.append(col);
  }
  dd.replaceChildren(fig,note);
}

export function illustrateOffer(content:HTMLElement,list:HTMLElement,id:string){
  const choices:PickerItem[]=[];
  for(const block of list.querySelectorAll<HTMLElement>(":scope > div")){
    const title=block.querySelector("dt")!.textContent.trim();
    const [short,art]=labels[title]||[title,"book"];
    const body=block.querySelector("dd")!;
    if(title==="特典")rewardSchedule(body);
    amountMarks(body);
    if(title==="特典"&&id==="offer-linemo-appleone-points-20261118")applePoints(body);

    choices.push({title:short,art,nodes:[block]});
  }
  const gift=choices.findIndex(item=>item.title==="特典"||item.title==="受取方法");
  if(gift>0)choices.unshift(...choices.splice(gift,1));
  picker(content,"確認する項目",choices);
}
