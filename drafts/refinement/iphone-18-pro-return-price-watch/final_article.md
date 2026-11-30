import PhoneReturnWatch from "../../src/components/article/PhoneReturnWatch.astro";
import Summary30 from "../../src/components/article/Summary30.astro";
import CharacterDialogue from "../../src/components/characters/CharacterDialogue.astro";

<PhoneReturnWatch modelName={"iPhone 18 Pro"} capacityGb={256}>
<p class="watch-scope" slot="scope">返却型購入は、分割で買った端末を期限内に返すことで、残りの支払いが免除される仕組みです。この比較は、今の電話番号を引き継いで携帯会社を替える手続き（MNP）で端末を買い、約2年後に返すケースを想定しています。</p>
<figure class="watch-device-photo" slot="device">
  <img src="/images/thumbnails/iphone-18-pro-return-price-watch.webp" alt="iPhone 18 Proの展示機の背面" width="150" height="200" loading="lazy" decoding="async" />
  <figcaption>
    <strong>iPhone 18 Proの実機と仕様</strong>
    <p>6.3インチ・211g・A20 Pro。<a href="https://browser.geekbench.com/ios_devices/iphone-18-pro">Geekbench 7</a>はシングル3,988、マルチ11,214。</p>
    <small>茅野ふたば撮影（縮小・WebP化） · <a href="https://commons.wikimedia.org/wiki/File:IPhone_18_Pro_rear.jpg">写真出典</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></small>
  </figcaption>
</figure>
<Summary30 slot="summary" title="次の買い替え先が決まっていないなら">
  <ol>
    <li data-summary-point="answer">まず「次は他社へ」の列を見ます。次回の買い替えで返却料が免除される前提を置かない金額です。</li>
    <li data-summary-point="context">次も販売先が指定する買い方をするつもりなら、「指定の買い替えあり」の列が目安になります。</li>
    <li data-summary-point="subject">比べるのは256GBモデルの端末代と、返却料・契約事務手数料など。回線料は別です。</li>
    <li data-summary-point="audience">返却せず手元に残すつもりなら、返却型の表示額より、買い切ったときの総額が参考になります。</li>
  </ol>
</Summary30>
</PhoneReturnWatch>

<p data-reader-scope="relevant">2年ほどで買い替える予定なら、価格が近い販売先ほど、いつ返せばいいのか、査定でいくら増えることがあるのかまで見ておくと選びやすくなります。</p>

<p data-reader-scope="unaffected">3年以上使うつもりだったり、使い終わった端末を家族に譲ったりするなら、買い切りも候補に。<a href="/articles/mnp-smartphone-price-comparison/">乗り換え時の一括価格</a>と、<a href="/articles/mnp-smartphone-price-comparison/#mnp-scatter-title">価格・性能・重さ・画面サイズの散布図</a>も載せています。</p>

<CharacterDialogue
  image="/images/characters/duo_talk_half.webp"
  lines={[
    { speaker: "ひまり", text: "ケースを付けて使ってるけど、外したときの擦れ跡でも追加料金がかかるの？" },
    { speaker: "らぼまる", text: "擦れ跡だけで金額は決められないよ。下の表で、外装の状態が判定に入るかを会社ごとに見ておこう。" }
  ]}
/>

## 回線料も含めるといくら違う？

たとえば、povo2.0の月額30GBは2,780円。auバリューリンクプランは割引前で月8,008円です。通信量や通話、割引条件の違うプランですが、仮にそれぞれ24カ月使うと、回線料の差だけで125,472円になります（月5,228円差）。auにはほかの対象プランもあります。同じ回線を24カ月維持する必要があるかは、割引と返却それぞれの条件を見てください。 [povo2.0公式](https://povo.jp/topping-list/detail/30G_subscription/) · [au公式](https://www.au.com/mobile/charge/smartphone/plan/auvaluelink/)

ahamoは2026年12月1日から段階制です。基本料金は40GBまで月3,135円、60GBまで月4,125円、120GBまで月5,115円です。回線料も含めて予算を立てるときは、普段使うデータ量に近い段階で比べてください。 [ahamo公式](https://ahamo.com/plan/)

<h2 id="return-scratches" style={{ scrollMarginTop: "116px" }}>返すときの傷はどこまで大丈夫？</h2>

査定結果によって追加負担が発生したり、残りの分割代金の免除を受けられなくなったりします。ケースの擦れ跡やバッテリーの劣化など、公式情報で一律の境界を確認できない項目は「要個別査定」としました。

| 状態 | ドコモ・ahamo | au | ソフトバンク | 楽天モバイル |
| --- | --- | --- | --- | --- |
| 画面の使用傷 | 深さ・程度は要個別査定 | 深さ・程度は要個別査定 | 傷の程度で査定ランクが変わる | 爪にかからない軽度の例あり。深い傷や複数の傷は画面損傷扱いになりうる |
| 側面・ケースの擦れ、塗装はがれ | 要個別査定 | 要個別査定 | 外装の状態で査定ランクが変わる | 傷の範囲・程度で判定。ケース跡や色落ちの許容は要個別査定 |
| レンズの傷・電池の消耗 | 要個別査定。カメラ・充電に不具合があれば事前確認 | 要個別査定。充電できない故障は所定基準に抵触しうる | 要個別査定。動作と外装の査定あり | 要個別査定。カメラや充電の機能不具合は判定項目 |
| 画面割れ・水濡れ | 状態により故障時利用料または特典対象外 | 画面割れなどで最大22,000円の追加負担または特典対象外 | 画面割れなどで故障時負担金または特典対象外。表示・タッチ異常では特典を使えない場合あり | 画面割れは画面損傷。明らかな水濡れなどは返却できない場合あり |
| 追加負担 | 補償なしでは故障時利用料22,000円の場合あり | 通常の返却料とは別に最大22,000円。対象外の場合もある | 対象機種・査定ランクにより最大44,000円または特典対象外 | 公式の故障費用一覧で機種・損傷別に確認。返却できない場合もある |

この表は公開されている規約・査定案内を基にしています。個人の体験談は、購入時期や査定時の状態が違うため、傷の許容ラインの根拠にはしていません。 [ドコモ公式](https://www.docomo.ne.jp/campaign_event/kaedoki_program/) · [au公式](https://www.au.com/mobile/tokusuru-program-plus/) · [ソフトバンク公式](https://www.softbank.jp/support/faq/view/26789) · [楽天モバイル公式](https://network.mobile.rakuten.co.jp/guide/replacement-program/loss/)

## 今買うか、待つか

今のスマホが故障しているなら、希望の色が買えるかと、回線料まで払って予算に収まるかを先に見ます。まだ使えて価格を優先するなら、次回の更新を待つのも手です。実際、この秋に追えたソフトバンクの同条件の負担額は、9月の掲示より2,664円上がりました。時期だけでは、安くなるか読めません。

前年のiPhone 17 Pro 256GBでは、楽天モバイルの一括価格は発売前の2025年9月12日の資料と年度末商戦中の2026年3月10日の資料で、どちらも207,900円でした。この2点で変わっていなかったのは一括価格です。返却の負担やポイントの条件は別に動きうるので、年度末に一律で下がる根拠にはできません。 [2025年9月の公式価格表](https://network.mobile.rakuten.co.jp/assets/pdf/information/250912-iphone.pdf) · [2026年3月の公式価格表](https://network.mobile.rakuten.co.jp/assets/pdf/product/iphone-price-comparison_iphone-17-pro.pdf)

年末年始・2〜3月・夏・次期iPhone発売前後は今後の確認時期です。夏や次期モデルの発表前後は、型落ちの値引きと同時に色や容量の在庫が減ることもあります。値下がり幅や時期は、同じ条件で比較できる公式記録が増えるまで確定できません。

### すまラボの買い時基準

次回は他社へ移る場合の端末関連の総負担額で、0〜1,000円は「超特価」、1,001〜5,000円は「非常にお得」、5,001〜10,000円は「お得」、10,001〜20,000円は「検討候補」、20,001〜40,000円は「慎重に判断」、40,001円以上は「安さ重視なら様子見」です。iPhone 18 Pro向けの編集部基準です。高額プランや複雑な還元条件が必要な場合は金額が低くても評価を保留します。

回線から先に選びたい場合は[携帯キャンペーン・料金比較](/articles/mobile-plan-cost-comparison/)を確認できます。
