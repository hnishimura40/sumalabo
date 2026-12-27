import { picker, steps, type Art, type PickerItem } from "./visual-choices";

// Anchor the sections to the actual copy. If a boundary changes, retain the full original.
type Section = [title:string, art:Art, start?:string];
const topics:Record<string,Section[]>={
  "任せられる仕事":[["仕事の例","book"],["注意点","caution","ただし、どんなAI"],["読み方","search","この記事で分かる"]],
  "3つの違い":[["比較表","compare"],["相談","search","チャット型AI"],["作業代行","apply","作業エージェント型AI"],["AI秘書","clock","常時動くAI秘書型"]],
  "4つの仕組み":[["比較表","compare"],["通知の違い","alert","毎週チェックと"]],
  "PCの起動":[["クラウド","clock"],["自分のPC","apply","自己運用型"]],
  "各サービスの管理":[["比較表","compare"],["ChatGPT","clock","ChatGPTのスケジュール"],["Dots","alert","Dots："],["Muse","movie","Muse："],["Duet","book","Claude Duet："],["OpenClaw","apply","OpenClaw："],["選び方","search","結局、どれから"]],
  "ステップ1":[["ログイン","apply"],["利用上限","cost","公式ヘルプでは、次"]],
  "ステップ2":[["依頼文","book"],["回答の確認","search","回答が表示"],["注意点","caution","ページを読み取れ"]],
  "ステップ3":[["登録","apply"],["登録確認","approve","登録されたことを"]],
  "ステップ4":[["初回の実行","clock"],["履歴の確認","search","確認したいのは"]],
  "ステップ5":[["通知設定","alert"],["テスト","approve","通知の受信を"],["届く例","book","通知は、こんな"]],
  "ステップ6":[["停止方法","clock"],["注意点","caution","なお、すでに実行"]],
  "実習の設定例":[["設定例","apply"],["完了確認","approve","実習の完了チェック"]],
  "任せる範囲":[["権限","approve"],["注意点","caution","Webページに書かれた"],["止め方","clock","停止方法は3種類"]],
  "通知がない":[["原因","alert"],["確認手順","search","確認するときは"],["注意点","caution","また、今回の実習"]],
  "実践1":[["登録","approve"],["保存先","book","2. 作品の"],["開く","search","3. GitHub"]],
  "実践2":[["ChatGPT","book"],["Codex","apply","Codex Cloudで"]],
  "実践3":[["見本","search"],["素材","book","サンプルファイルを"],["プレビュー","compare","一般公開せずに"],["反映","approve","修正案を確認"]],
  "READMEを編集":[["準備","book"],["手順","apply","ol"]]
};
for(const fold of document.querySelectorAll<HTMLDetailsElement>(".assistant-fold,.github-disclosure")){
  const summary=fold.querySelector(":scope > summary");
  const key=Object.keys(topics).find(k=>summary?.textContent.trim().startsWith(k));
  if(!key||!summary)continue;
  const children=Array.from(fold.children).filter(n=>!n.matches("summary,script,style"));
  const starts=topics[key].map(([,,start])=>!start?0:children.findIndex(el=>start==="ol"?el.matches("ol"):el.textContent.trim().startsWith(start)));
  if(starts.some((v,i)=>v<0||(i>0&&v<=starts[i-1])))continue;
  const choices:PickerItem[]=topics[key].map(([title,art],i)=>({title,art,nodes:children.slice(starts[i],starts[i+1])}));
  const host=document.createElement("div");
  summary.after(host);
  const select=picker(host,"読む項目",choices);
  fold.dataset.visualReady="";
  fold.querySelectorAll<HTMLElement>(":scope > p").forEach(steps);
  function reveal(){
    if(!location.hash)return;
    const target=document.getElementById(location.hash.slice(1));
    const index=choices.findIndex(c=>c.nodes.some(el=>el.contains(target)));
    if(index<0||!target)return;
    fold.open=true;select?.(index);target.scrollIntoView();
  }
  window.addEventListener("hashchange",reveal);
  reveal();
}
