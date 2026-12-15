// Shared by the three comparison pages and their client-rendered rows.
// Keep units intact without attaching an entire sentence to a number.
export const mobilePhrases = [
  /(?:\d{4}年)?\d{1,2}月(?:\d{1,2}日)?|\d{1,2}:\d{2}(?::\d{2})?|\d{1,2}時(?:\d+分)?/gu,
  /(?:月|最大|約|計)?\d[\d,]*(?:\.\d+)?(?:[〜～]\d[\d,]*)?(?:万(?:ポイント|点)|万(?:\d+千)?円|千円|円(?:相当|引き|分)?|ポイント|カ月(?:間|目|後)?|か月|日(?:間|以内)?|歳|年|月|人|台|件|企画|点|倍|分|秒|回(?:線|払い)?|％(?:相当)?|インチ|[GMT]B|mAh|g|W)/gu,
  /\d[\d,]*×\d+回|[0-9]+[〜～][0-9]+時|[0-9]+回線目/gu,
  /Rakuten最強(?:プラン|U-NEXT)|Rakuten Link|PayPayポイント|楽天ポイント|dポイント|Apple (?:One|Arcade|Store)|au ID|My Menu|BIC SIM|バリューリンク|物理SIM|音声SIM|音声プラン|シンプル3 [SML](?:\/L)?|トクトクプラン2|コミコミプランバリュー/gu,
  /iPhone \d{2}(?: Pro|e)?|Galaxy [AS]\d+(?: 5G)?|Reno\d+ 5G|moto g\w+|Phone \(\w+\)|edge \d+ fusion/gu,
  /不具合があれば|あれば|なりうる|しうる|場合あり|場合もある|査定ランク|特典対象外|画面割れ|ケース跡|色落ち|レンズの傷|電池の消耗/gu,
  /回線料金|端末代|回線代|期限内|事前確認|要?個別査定|画面の使用傷|故障時(?:利用料|負担金)|塗装はがれ|擦れ|不具合|追加負担|画面損傷|水濡れ|対象外|端末負担額|定点観測|請求割引|国内通話|利用上限|利用停止|無料対象|通話込み|支払い|切り替わります|申し込み|オンライン|含みません|下がって|使うなら|見ておこう|などに|その後|ほかの/gu,
];

// WBR keeps textContent, including newlines used by the campaign filter, unchanged.
export function setMobileText(el: HTMLElement, value: string) {
  const ranges = mobilePhrases.flatMap(re => [...value.matchAll(re)].map(m => [m.index, m.index + m[0].length]));
  const cuts = new Set(ranges.flat());
  for (const m of value.matchAll(/または|なら|[、。／：×]|[（【]/gu)) cuts.add(m.index + (/^[（【]/u.test(m[0]) ? 0 : m[0].length));
  for (const m of value.matchAll(/または|ほかの|使うなら|下がって|返却までの|費用込み/gu)) cuts.add(m.index);
  for (const m of value.matchAll(/返却までの/gu)) cuts.add(m.index + m[0].length);
  // Keep a short monthly rate and its duration together when possible.
  const monthly=value.match(/^月[\d,]+円引き × \d+カ月/u);
  if (monthly) {
    const first=document.createElement("span");
    first.className="article-reading-unit";
    first.textContent=monthly[0];
    el.replaceChildren(first,document.createElement("wbr"),value.slice(monthly[0].length));
    return;
  }
  el.replaceChildren();
  let last=0;
  for (const i of [...cuts].sort((a,b)=>a-b)) {
    if (!i || i===value.length || ranges.some(([a,b])=>a<i && i<b)) continue;
    if (/[（【「\s]$/u.test(value.slice(0,i)) || /^[、。）」】・：／×のにがをはでともや\s]/u.test(value.slice(i))) continue;
    el.append(value.slice(last,i),document.createElement("wbr"));
    last=i;
  }
  el.append(value.slice(last));
}
