// The feed is a lead only. No article text, embedded images or feed HTML are republished.
const device = /スマホ|スマートフォン|ケータイ|携帯|通信|回線|タブレット|Android|iOS\b|iPhone|iPad|Pixel|Xperia|Galaxy|AQUOS|OPPO|Xiaomi|Redmi|POCO|モトローラ|シャオミ|ドコモ|ソフトバンク|ワイモバイル|楽天モバイル|KDDI|au\b|UQモバイル|povo|ahamo|格安SIM|eSIM|[456]G\b|Wi-Fi|ワイヤレス充電|Snapdragon|Dimensity|スマートウォッチ|イヤホン/i;
const review = /レビュー|ハンズオン|実機|試用|実測|実写|開封|使ってみ|使い込|使い続けて|装着してみ|実際に使|使い勝手を検証|購入してみ|試してみ|体験記|検証してみ|使った|使って感じ|試し[たて]|試す|触[っれ]て|触った|撮ってみ|インプレッション|使用感|使用レポ|買ってみ|購入記|hands[- ]?on|review|unboxing/i;
const uncertain = /リーク|うわさ|噂|流出|予想|未発表|可能性|という説|関係者|報じ|報道|独自取材|スクープ|独自情報|【独自】|か[?？。！!]*$|ず[?？]$|と[^\s]{1,5}紙$|と判明か|[？?]$/;
const signal = /料金|値上げ|値下げ|月額|一括|円|割引|発表|発売|提供|公開|変更|追加|対応|終了|改定|開始|更新|搭載|アプデ|アップデート|配信|改善|解禁|新機能|新型|設定|サポート|延長|拡大|廃止|導入/;
export function mobileAngle(item, seen, now, maxAgeHours) {
  const age = (now - Date.parse(item.pubDate))/3600000;
  if (!(age>=0 && age<=maxAgeHours) || !/^https:\/\/smhn\.info\/[\w-]/.test(item.link) || seen.includes(item.link)) return null;
  const title=item.title.normalize('NFKC').trim();
  const summary=(item.description || '').normalize('NFKC');
  if (!device.test(title) || !signal.test(title) || review.test(title+' '+summary) || uncertain.test(title) ||
      /(?:^|[\s【[(])PR\b|広告|提供記事|タイアップ|スポンサー|アフィリエイト|クーポン|セール|投げ売り/i.test(title)) return null;
  if (/料金|月額|割引|一括|値上げ|値下げ|改定/.test(title))
    return {priority:3,question:'誰の支払総額が変わるか。契約期間、割引終了後の額、返却条件も確認する。'};
  if (/終了|設定|配信|更新|アプデ|アップデート|サポート/.test(title))
    return {priority:3,question:'自分の端末は対象か。対象外の人と、期限までに必要な操作を分ける。'};
  return {priority:2,question:'現行機との差が生活のどこで出るか。国内の対応状況と買い替え不要の条件を示す。'};
}
