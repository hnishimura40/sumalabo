
import Summary30 from "../../src/components/article/Summary30.astro";
import Callout from "../../src/components/article/Callout.astro";
import CharacterDialogue from "../../src/components/characters/CharacterDialogue.astro";
import MobileCarrierCTA from "../../src/components/article/MobileCarrierCTA.astro";
import GuideIcon from "../../src/components/article/GuideIcon.astro";
import MobileSimPlanComparison from "../../src/components/article/MobileSimPlanComparison.astro";

<div class="editorial-opening">
<div>
  <h2>今のスマホを使い続けるなら、<br />回線の支払いを比べる</h2>
  <p>今のスマホを使い続ける場合は、SIMだけを契約して携帯会社を替えられます。携帯キャンペーンとは、契約方法などの条件を満たすとポイントや料金割引を受けられる仕組みです。MNPとは、現在の電話番号を変えずに携帯会社を乗り換える仕組みです。</p>
  <p data-reader-scope="relevant">毎月のデータ使用量から、9社の通常料金・契約時の費用・サポートを比べられます。料金割引が終わる月と、その後の支払いも確認しましょう。</p>
  <p data-reader-scope="unaffected">回線と一緒にスマホを買う人は、<a href="/articles/mnp-smartphone-price-comparison/">乗り換え時のスマホ価格比較</a>で、一括購入と返却時の負担額を確認できます。</p>
</div>
<Summary30 title="申し込む前に比べること">
  <ul>
    <li data-summary-point="answer"><GuideIcon icon="coins" /><strong>毎月の支払い</strong>直近3カ月の使用量を見て、<a href="#plan-diagnosis">必要な容量と通常料金</a>を確認します。</li>
    <li data-summary-point="subject"><GuideIcon icon="wallet" /><strong>契約時の費用</strong>事務手数料、SIM発行料、店舗での有料サポートを確認します。</li>
    <li data-summary-point="audience"><GuideIcon icon="phone" /><strong>今のスマホ</strong>乗り換え先の対応端末と、店舗で相談できる範囲を確認します。</li>
    <li data-summary-point="context"><GuideIcon icon="gift" /><strong>特典の条件</strong><a href="#mobile-campaigns">キャンペーン早見表</a>で、MNP・新しい番号・再契約から選べます。PayPayポイント（PayPayの支払いなどに使える特典）は受け取り方も確認します。</li>
  </ul>
</Summary30>
</div>

<MobileSimPlanComparison />

## 料金割引が終わった後の支払いも見る

上の通常料金が、期間限定の値引きが終わった後の目安です。

<div class="bill-example">
  <strong><GuideIcon icon="phone" /> 例　通常月額1,600円の回線</strong>
  <dl>
    <div><dt><GuideIcon icon="calendar" />最初の3カ月</dt><dd>月<strong>800</strong>円</dd></div>
    <div><dt><GuideIcon icon="calendar" />4カ月目から</dt><dd>月<strong>1,600</strong>円</dd></div>
    <div><dt><GuideIcon icon="coins" />1年目の回線料金</dt><dd>合計<strong>16,800</strong>円</dd></div>
  </dl>
</div>

初期費用や有料オプションは別に足してください。

家族・固定回線・カードの割引は、条件を満たす間の月額を各社で確認します。ポイント特典は進呈時期、受取手続き、有効期限を確認しましょう。

{/* mobile-campaigns:start */}
<section class="mobile-campaigns" aria-labelledby="mobile-campaigns" data-campaign-version="5fde3a579fd7dc8209d56a6a">
<div class="guide-lead">
<span>すまラボ　｜　乗り換えガイド</span>
<h2 id="mobile-campaigns">携帯キャンペーンの早見表</h2>
<p>特典の金額と一緒に、申込期限と受取条件もチェック。</p>
</div>
<div class="campaign-filters" hidden>
<fieldset><legend>契約方法で絞る</legend><div class="campaign-options"><button type="button" data-audience-filter="all" aria-pressed="true">すべて</button><button type="button" data-audience-filter="mnp" aria-pressed="false">他社から乗り換え</button><button type="button" data-audience-filter="new" aria-pressed="false">新しい番号</button><button type="button" data-audience-filter="return" aria-pressed="false">以前使った会社に戻る</button></div></fieldset>
<div class="campaign-carrier-label"><label for="campaign-carrier">携帯会社</label><select id="campaign-carrier" data-carrier-filter><option value="all">すべての会社</option><option value="linemo">LINEMO</option><option value="ahamo">ahamo</option><option value="povo">povo</option><option value="rakuten">楽天モバイル</option><option value="uq">UQ mobile</option><option value="ymobile">Y!mobile</option><option value="au">au</option><option value="softbank">ソフトバンク</option><option value="iijmio">IIJmio</option><option value="mineo">mineo</option></select></div>
<p class="campaign-count" role="status" aria-live="polite">48件を表示</p>
</div>
<div class="guide-scroll" tabindex="0" role="region" aria-label="携帯キャンペーンの比較表">
<table class="campaign-table"><caption>開催中の携帯キャンペーン比較</caption><thead><tr><th scope="col">携帯会社</th><th scope="col" data-jump="先頭">特典名</th><th scope="col" class="guide-focus" data-jump="特典">特典</th><th scope="col" data-jump="対象">対象</th><th scope="col" data-jump="期限">申込期限</th><th scope="col" data-jump="条件">先に確認する条件</th><th scope="col" data-jump="詳細">詳細</th></tr></thead><tbody><tr data-carrier="linemo" data-audiences="mnp new"><th scope="row"><span class="campaign-company">LINEMO</span><span class="campaign-short-name">初めての契約・増額込み</span> <a href="#sim-plan-linemo">通常料金へ</a></th><td class="campaign-row-label">初めての契約・増額込み</td><td class="guide-focus"><strong>他社からの乗り換えは14,000円相当、Vは20,000円相当</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>2027年1月11日まで</td><td>新しい番号は7,000円相当、Vは14,000円相当。Vは6カ月後の判定月まで維持</td><td><a class="offer-link" href="#offer-linemo-standard-paypay-20261207" aria-label="LINEMO 初めての契約・増額込みの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="linemo" data-audiences="mnp new"><th scope="row"><span class="campaign-company">LINEMO</span><span class="campaign-short-name">契約中の人の追加申込</span> <a href="#sim-plan-linemo">通常料金へ</a></th><td class="campaign-row-label">契約中の人の追加申込</td><td class="guide-focus"><strong>10,000円相当、Vは14,000円相当</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>2027年1月11日まで</td><td>専用ページで追加。Vは6カ月後の判定月まで維持</td><td><a class="offer-link" href="#offer-linemo-add-order-20220422" aria-label="LINEMO 契約中の人の追加申込の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="linemo" data-audiences="mnp new"><th scope="row"><span class="campaign-company">LINEMO</span><span class="campaign-short-name">家族で同時申込の2回線目</span> <a href="#sim-plan-linemo">通常料金へ</a></th><td class="campaign-row-label">家族で同時申込の2回線目</td><td class="guide-focus"><strong>10,000円相当、Vは14,000円相当</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>2027年1月11日まで</td><td>同時申込はSIMカードのみ。Vは6カ月後の判定月まで維持</td><td><a class="offer-link" href="#offer-linemo-double-20250220" aria-label="LINEMO 家族で同時申込の2回線目の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="linemo" data-audiences="mnp return"><th scope="row"><span class="campaign-company">LINEMO</span><span class="campaign-short-name">再契約で乗り換え</span> <a href="#sim-plan-linemo">通常料金へ</a></th><td class="campaign-row-label">再契約で乗り換え</td><td class="guide-focus"><strong>6,000円相当、Vは14,000円相当</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-return">以前使った会社に戻る</span></td><td>2027年1月11日まで</td><td>専用ページから他社の番号を引き継ぐ。Vは6カ月後の判定月まで維持</td><td><a class="offer-link" href="#offer-linemo-return-base-20261207" aria-label="LINEMO 再契約で乗り換えの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="linemo" data-audiences="mnp new return"><th scope="row"><span class="campaign-company">LINEMO</span><span class="campaign-short-name">契約事務手数料</span> <a href="#sim-plan-linemo">通常料金へ</a></th><td class="campaign-row-label">契約事務手数料</td><td class="guide-focus"><strong>請求から3,850円引き</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span><span class="target-return">以前使った会社に戻る</span></td><td>2027年1月11日まで</td><td>ソフトバンク・ワイモバイル・LINEモバイルからは開通月末までに申請</td><td><a class="offer-link" href="#offer-linemo-fee-20261225" aria-label="LINEMO 契約事務手数料の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="linemo" data-audiences="mnp new"><th scope="row"><span class="campaign-company">LINEMO</span><span class="campaign-short-name">紹介専用リンク</span> <a href="#sim-plan-linemo">通常料金へ</a></th><td class="campaign-row-label">紹介専用リンク</td><td class="guide-focus"><strong>乗り換え14,000円相当、新規10,000円相当</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>終了日未定</td><td>初回限定。年末年始の増額と手数料割引は併用不可</td><td><a class="offer-link" href="#offer-linemo-referral-standard-20261123" aria-label="LINEMO 紹介専用リンクの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="linemo" data-audiences="mnp new return"><th scope="row"><span class="campaign-company">LINEMO</span><span class="campaign-short-name">有料オプション・既存利用者も</span> <a href="#sim-plan-linemo">通常料金へ</a></th><td class="campaign-row-label">有料オプション・既存利用者も</td><td class="guide-focus"><strong>初回24カ月：税抜料金の10％（通常122ポイント／月）</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span><span class="target-return">以前使った会社に戻る</span></td><td>11/18開始・終了日未定</td><td>Apple One月1,350円が別途。利用登録とPayPay連携が必要</td><td><a class="offer-link" href="#offer-linemo-appleone-points-20261118" aria-label="LINEMO 有料オプション・既存利用者もの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="ahamo" data-audiences="mnp"><th scope="row"><span class="campaign-company">ahamo</span><span class="campaign-short-name">SIMのみ乗り換え</span> <a href="#sim-plan-ahamo">通常料金へ</a></th><td class="campaign-row-label">SIMのみ乗り換え</td><td class="guide-focus"><strong>dポイント20,000ポイント（4,000×5回）</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>終了日未定</td><td>端末購入なし。同じdアカウントで開通の前月か当月にエントリー</td><td><a class="offer-link" href="#offer-ahamo-dpoint-ah00004" aria-label="ahamo SIMのみ乗り換えの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="ahamo" data-audiences="return"><th scope="row"><span class="campaign-company">ahamo</span><span class="campaign-short-name">おかえり・再契約</span> <a href="#sim-plan-ahamo">通常料金へ</a></th><td class="campaign-row-label">おかえり・再契約</td><td class="guide-focus"><strong>dポイント10,000（2,000×5回）</strong></td><td class="campaign-targets"><span class="target-return">以前使った会社に戻る</span></td><td>終了日未定</td><td>過去の対象SIM乗り換え実績・ドコモ提供プラン解約から2年、SIMのみで再び他社から乗り換え</td><td><a class="offer-link" href="#offer-ahamo-return-ah00057" aria-label="ahamo おかえり・再契約の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="ahamo" data-audiences="mnp new"><th scope="row"><span class="campaign-company">ahamo</span><span class="campaign-short-name">認定中古のiPhone 15・16と各Pro</span> <a href="#sim-plan-ahamo">通常料金へ</a></th><td class="campaign-row-label">認定中古のiPhone 15・16と各Pro</td><td class="guide-focus"><strong>対象機種が44,000円引き</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>終了日未公表</td><td>新規・乗り換えと同時購入。各128GB・256GBのA+／A／B。JALオプション同時申込は対象外</td><td><a class="offer-link" href="#offer-ahamo-certified-welcome-20261217" aria-label="ahamo 認定中古のiPhone 15・16と各Proの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="povo" data-audiences="mnp"><th scope="row"><span class="campaign-company">povo</span><span class="campaign-short-name">本気割</span> <a href="#sim-plan-povo">通常料金へ</a></th><td class="campaign-row-label">本気割</td><td class="guide-focus"><strong>対象年間データ代の50％相当をau PAY残高に還元</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>終了日未定</td><td>年間分を先払い。開通7日後までの対象購入とau ID連携が必要</td><td><a class="offer-link" href="#offer-povo-honkivari-202505" aria-label="povo 本気割の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="povo" data-audiences="mnp new"><th scope="row"><span class="campaign-company">povo</span><span class="campaign-short-name">開通直後に使うデータ</span> <a href="#sim-plan-povo">通常料金へ</a></th><td class="campaign-row-label">開通直後に使うデータ</td><td class="guide-focus"><strong>1GB（3日間）＋使い放題の抽選</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>終了日未定</td><td>契約開始時に2MAIMEを入力して開通。抽選は同じ名義の最初の1回線のみ</td><td><a class="offer-link" href="#offer-povo-2maime-20250204" aria-label="povo 開通直後に使うデータの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="povo" data-audiences=""><th scope="row"><span class="campaign-company">povo</span><span class="campaign-short-name">海外データ・契約中の人も対象</span> <a href="#sim-plan-povo">通常料金へ</a></th><td class="campaign-row-label">海外データ・契約中の人も対象</td><td class="guide-focus"><strong>購入分と同じ海外データをもう1回分</strong></td><td class="campaign-targets">詳細の対象条件を確認</td><td>1/13 9:30まで</td><td>通話＋データでアプリ購入。購入分の利用後にコードを入力。国内利用不可</td><td><a class="offer-link" href="#offer-povo-overseas-data-20261215" aria-label="povo 海外データ・契約中の人も対象の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="povo" data-audiences=""><th scope="row"><span class="campaign-company">povo</span><span class="campaign-short-name">月額トッピングの初回購入</span> <a href="#sim-plan-povo">通常料金へ</a></th><td class="campaign-row-label">月額トッピングの初回購入</td><td class="guide-focus"><strong>0.5GBは1時間、5GB・30GBは24時間使い放題</strong></td><td class="campaign-targets">詳細の対象条件を確認</td><td>1/5 9:30まで</td><td>通話＋データ限定。毎月自動購入。メールのコードをアプリで入力</td><td><a class="offer-link" href="#offer-povo-subscription-debut-20251216" aria-label="povo 月額トッピングの初回購入の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="rakuten" data-audiences="mnp"><th scope="row"><span class="campaign-company">楽天モバイル</span><span class="campaign-short-name">iPhone 18 Proと回線を同時に購入</span> <a href="#sim-plan-rakuten">通常料金へ</a></th><td class="campaign-row-label">iPhone 18 Proと回線を同時に購入</td><td class="guide-focus"><strong>期間限定の楽天ポイント計20,000ポイントを5カ月に分けて進呈</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>終了日未定</td><td>他社MNPの例。事前エントリーと同月に購入、翌月末までに開通・Linkで10秒以上の発信通話。他特典との併用不可</td><td><a class="offer-link" href="#offer-rakuten-iphone-mnp-3419" aria-label="楽天モバイル iPhone 18 Proと回線を同時に購入の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="rakuten" data-audiences="mnp"><th scope="row"><span class="campaign-company">楽天モバイル</span><span class="campaign-short-name">通常の初回乗り換え</span> <a href="#sim-plan-rakuten">通常料金へ</a></th><td class="campaign-row-label">通常の初回乗り換え</td><td class="guide-focus"><strong>楽天ポイント10,000ポイント（分割）</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>終了日未定</td><td>初回利用。Webは申込前エントリーと指定通話。毎回受取が必要</td><td><a class="offer-link" href="#offer-rakuten-mnp-2091-202610" aria-label="楽天モバイル 通常の初回乗り換えの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="rakuten" data-audiences="mnp new"><th scope="row"><span class="campaign-company">楽天モバイル</span><span class="campaign-short-name">楽天銀行と連携して初契約</span> <a href="#sim-plan-rakuten">通常料金へ</a></th><td class="campaign-row-label">楽天銀行と連携して初契約</td><td class="guide-focus"><strong>銀行連携分は3,000ポイント</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>2027年1月31日まで</td><td>専用Web申込と銀行連携が必要。翌月末までに開通し、指定アプリで10秒以上発信</td><td><a class="offer-link" href="#offer-rakuten-bank-member-2660" aria-label="楽天モバイル 楽天銀行と連携して初契約の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="rakuten" data-audiences="mnp"><th scope="row"><span class="campaign-company">楽天モバイル</span><span class="campaign-short-name">対象Galaxy購入＋初回MNP</span> <a href="#sim-plan-rakuten">通常料金へ</a></th><td class="campaign-row-label">対象Galaxy購入＋初回MNP</td><td class="guide-focus"><strong>楽天ポイント最大28,000（3企画の合計）</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>Web1/8 8:59／店頭1/7閉店</td><td>最大額はZ Flip8／Fold8／Fold8 Ultra。対象プラン、開通後の指定通話が必要</td><td><a class="offer-link" href="#offer-rakuten-galaxy-3303-20261126" aria-label="楽天モバイル 対象Galaxy購入＋初回MNPの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="rakuten" data-audiences=""><th scope="row"><span class="campaign-company">楽天モバイル</span><span class="campaign-short-name">契約中のGalaxy機種変更</span> <a href="#sim-plan-rakuten">通常料金へ</a></th><td class="campaign-row-label">契約中のGalaxy機種変更</td><td class="guide-focus"><strong>楽天ポイント7,000〜12,000（3回）</strong></td><td class="campaign-targets">詳細の対象条件を確認</td><td>Web1/8 8:59／店頭1/7閉店</td><td>6/9 23:59時点で対象回線を利用。Webはエントリー後、同月に端末のみ購入</td><td><a class="offer-link" href="#offer-rakuten-galaxy-3304-20261126" aria-label="楽天モバイル 契約中のGalaxy機種変更の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="rakuten" data-audiences="new"><th scope="row"><span class="campaign-company">楽天モバイル</span><span class="campaign-short-name">通常の初回・新規番号</span> <a href="#sim-plan-rakuten">通常料金へ</a></th><td class="campaign-row-label">通常の初回・新規番号</td><td class="guide-focus"><strong>楽天ポイント9,000ポイント（分割）</strong></td><td class="campaign-targets"><span class="target-new">新しい番号</span></td><td>終了日未定</td><td>初回利用。Webは申込前エントリー、翌月末までの開通と指定通話</td><td><a class="offer-link" href="#offer-rakuten-new-2142-202610" aria-label="楽天モバイル 通常の初回・新規番号の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="rakuten" data-audiences="mnp new"><th scope="row"><span class="campaign-company">楽天モバイル</span><span class="campaign-short-name">紹介を受けて初回契約</span> <a href="#sim-plan-rakuten">通常料金へ</a></th><td class="campaign-row-label">紹介を受けて初回契約</td><td class="guide-focus"><strong>MNP 13,000／新規12,000楽天ポイント</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>終了日未定</td><td>初回利用。公式の紹介URL・QRから申込前ログイン。開通・指定通話と端末特価の併用条件を確認</td><td><a class="offer-link" href="#offer-rakuten-referral-1784-202609" aria-label="楽天モバイル 紹介を受けて初回契約の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="rakuten" data-audiences="mnp return"><th scope="row"><span class="campaign-company">楽天モバイル</span><span class="campaign-short-name">ただいまキャンペーン</span> <a href="#sim-plan-rakuten">通常料金へ</a></th><td class="campaign-row-label">ただいまキャンペーン</td><td class="guide-focus"><strong>楽天ポイント2,162ポイント（1,081×2回）</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-return">以前使った会社に戻る</span></td><td>終了日未定</td><td>解約から2カ月超。他社から番号を戻し、クーポンと指定通話</td><td><a class="offer-link" href="#offer-rakuten-return-2207" aria-label="楽天モバイル ただいまキャンペーンの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="uq" data-audiences="mnp"><th scope="row"><span class="campaign-company">UQ mobile</span><span class="campaign-short-name">オンライン・SIMのみ</span> <a href="#sim-plan-uq">通常料金へ</a></th><td class="campaign-row-label">オンライン・SIMのみ</td><td class="guide-focus"><strong>au PAY残高20,000円相当</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>終了日未定</td><td>au・povoからは対象外。対象プランと増量オプションⅡ同時加入</td><td><a class="offer-link" href="#offer-uq-sim-debut-20260917" aria-label="UQ mobile オンライン・SIMのみの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="uq" data-audiences="mnp"><th scope="row"><span class="campaign-company">UQ mobile</span><span class="campaign-short-name">MNPおトク割・iPhone 17e</span> <a href="#sim-plan-uq">通常料金へ</a></th><td class="campaign-row-label">MNPおトク割・iPhone 17e</td><td class="guide-focus"><strong>256GBのみ44,000円引き（対象条件で一括88,800円）</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>12月4日開始・終了日未定</td><td>au・povo以外のMNP、対象プランと増量オプションⅡ</td><td><a class="offer-link" href="#offer-uq-mnp-otokuwari-20261204" aria-label="UQ mobile MNPおトク割・iPhone 17eの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="uq" data-audiences="mnp"><th scope="row"><span class="campaign-company">UQ mobile</span><span class="campaign-short-name">対象iPhoneの下取り・機種変更も対象</span> <a href="#sim-plan-uq">通常料金へ</a></th><td class="campaign-row-label">対象iPhoneの下取り・機種変更も対象</td><td class="guide-focus"><strong>15 Proの例で19,800円増額</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>12/17改定・終了日未定</td><td>対象機種を購入し旧端末を下取り。査定あり。オンラインは後日ポイント、返却特典との併用不可</td><td><a class="offer-link" href="#offer-uq-iphone-trade-in-20261217" aria-label="UQ mobile 対象iPhoneの下取り・機種変更も対象の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="uq" data-audiences="mnp"><th scope="row"><span class="campaign-company">UQ mobile</span><span class="campaign-short-name">SIMのみ・手数料相当クーポン</span> <a href="#sim-plan-uq">通常料金へ</a></th><td class="campaign-row-label">SIMのみ・手数料相当クーポン</td><td class="guide-focus"><strong>3,850円相当を後日の請求から減算</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>終了日未定</td><td>申込時にクーポンコード。au・povoからの移行も可。手数料がすでに減額されている契約は対象外</td><td><a class="offer-link" href="#offer-uq-fee-coupon-20261120" aria-label="UQ mobile SIMのみ・手数料相当クーポンの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="ymobile" data-audiences="mnp new"><th scope="row"><span class="campaign-company">Y!mobile</span><span class="campaign-short-name">SIMのみ・他社から乗り換え</span> <a href="#sim-plan-ymobile">通常料金へ</a></th><td class="campaign-row-label">SIMのみ・他社から乗り換え</td><td class="guide-focus"><strong>S・M・Lとも15,000ポイント</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>1/12 14:59まで</td><td>データ増量オプション必須。新しい番号はM・Lで5,000ポイントから</td><td><a class="offer-link" href="#offer-ymobile-sim-5-20261218" aria-label="Y!mobile SIMのみ・他社から乗り換えの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="ymobile" data-audiences="mnp new"><th scope="row"><span class="campaign-company">Y!mobile</span><span class="campaign-short-name">オンラインの新規・乗り換え</span> <a href="#sim-plan-ymobile">通常料金へ</a></th><td class="campaign-row-label">オンラインの新規・乗り換え</td><td class="guide-focus"><strong>契約事務手数料3,850円を免除</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>1/12 14:59まで</td><td>シンプル3を開通。番号移行も対象。初回請求額の確定まで維持</td><td><a class="offer-link" href="#offer-ymobile-online-fee-20261218" aria-label="Y!mobile オンラインの新規・乗り換えの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="au" data-audiences="mnp new"><th scope="row"><span class="campaign-company">au</span><span class="campaign-short-name">オンライン・SIMデビュー</span></th><td class="campaign-row-label">オンライン・SIMデビュー</td><td class="guide-focus"><strong>MNP 20,000／新規10,000円相当のau PAY残高</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>終了日未定</td><td>UQ・povoからは対象外。対象プランとau PAY設定。5～12歳の新規は20,000円相当</td><td><a class="offer-link" href="#offer-au-sim-debut-20260917" aria-label="au オンライン・SIMデビューの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="au" data-audiences="mnp"><th scope="row"><span class="campaign-company">au</span><span class="campaign-short-name">MNPおトク割・対象iPhone</span></th><td class="campaign-row-label">MNPおトク割・対象iPhone</td><td class="guide-focus"><strong>17e 256GBは44,000円、17 256GBは39,600円引き</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>12月4日開始・終了日未定</td><td>対象の他社MNPと同時購入。オンラインでpovo2.0も対象。スマホミニプラン＋は対象外</td><td><a class="offer-link" href="#offer-au-mnp-otokuwari-20261204" aria-label="au MNPおトク割・対象iPhoneの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="au" data-audiences="mnp"><th scope="row"><span class="campaign-company">au</span><span class="campaign-short-name">対象iPhoneの下取り・機種変更も対象</span></th><td class="campaign-row-label">対象iPhoneの下取り・機種変更も対象</td><td class="guide-focus"><strong>15 Proの例で19,800円増額</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>12/17改定・終了日未定</td><td>対象機種を購入し旧端末を下取り。査定あり。オンラインは後日ポイント、返却特典との併用不可</td><td><a class="offer-link" href="#offer-au-iphone-trade-in-20261217" aria-label="au 対象iPhoneの下取り・機種変更も対象の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="softbank" data-audiences="mnp new"><th scope="row"><span class="campaign-company">ソフトバンク</span><span class="campaign-short-name">専用ページ・SIMのみ</span></th><td class="campaign-row-label">専用ページ・SIMのみ</td><td class="guide-focus"><strong>PayPayポイント12,000円相当</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>終了日未定</td><td>対象プラン・専用Web経由とPayPay連携。同系列からの移行は対象外</td><td><a class="offer-link" href="#offer-softbank-sim-paypay-202606" aria-label="ソフトバンク 専用ページ・SIMのみの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="iijmio" data-audiences="mnp new"><th scope="row"><span class="campaign-company">IIJmio</span><span class="campaign-short-name">音声ギガプラン半額</span> <a href="#sim-plan-iijmio">通常料金へ</a></th><td class="campaign-row-label">音声ギガプラン半額</td><td class="guide-focus"><strong>15GBなら月800円・最大20GB（最大3カ月）</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>5GBの月額割引は2027年1月20日まで。ほかの対象容量は終了日未定</td><td>対象の音声SIM。申込時の容量を維持、初月日割り・終了後は通常料金</td><td><a class="offer-link" href="#offer-iijmio-gigaplan-half-20261105" aria-label="IIJmio 音声ギガプラン半額の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="mineo" data-audiences="mnp new return"><th scope="row"><span class="campaign-company">mineo</span><span class="campaign-short-name">OPPO対象機種・機種変更も</span> <a href="#sim-plan-mineo">通常料金へ</a></th><td class="campaign-row-label">OPPO対象機種・機種変更も</td><td class="guide-focus"><strong>電子マネーギフト3,000〜5,000円分</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span><span class="target-return">以前使った会社に戻る</span></td><td>1/31申込、2/28承諾まで</td><td>Reno15 Aは容量で金額が変わります。お試し200MBは対象外</td><td><a class="offer-link" href="#offer-mineo-oppo-gift-20261102" aria-label="mineo OPPO対象機種・機種変更もの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="au" data-audiences="mnp"><th scope="row"><span class="campaign-company">au</span><span class="campaign-short-name">UQ mobileからauへ</span></th><td class="campaign-row-label">UQ mobileからauへ</td><td class="guide-focus"><strong>翌月から12カ月間、月2,640円引き</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>受付期限なし</td><td>利用開始月から6カ月経過後に同じ番号で対象プランへ移行</td><td><a class="offer-link" href="#offer-au-from-uq-number-transfer" aria-label="au UQ mobileからauへの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="au" data-audiences=""><th scope="row"><span class="campaign-company">au</span><span class="campaign-short-name">自宅回線とのセット割</span></th><td class="campaign-row-label">自宅回線とのセット割</td><td class="guide-focus"><strong>月1,650円を1年間割引</strong></td><td class="campaign-targets">詳細の対象条件を確認</td><td>終了日未定</td><td>対象ネットの新規登録とauスマートバリューの申込、マネ活2系への加入</td><td><a class="offer-link" href="#offer-au-smart-value-start-20261201" aria-label="au 自宅回線とのセット割の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="au" data-audiences=""><th scope="row"><span class="campaign-company">au</span><span class="campaign-short-name">10年以上利用者の機種変更</span></th><td class="campaign-row-label">10年以上利用者の機種変更</td><td class="guide-focus"><strong>オンライン5,500円相当還元／対象店舗で最大5,500円割引</strong></td><td class="campaign-targets">詳細の対象条件を確認</td><td>2027年3月31日まで</td><td>契約10年1カ月目以上・直近機種4カ月目以上・対象機種</td><td><a class="offer-link" href="#offer-au-long-use-20261201" aria-label="au 10年以上利用者の機種変更の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="au" data-audiences="mnp"><th scope="row"><span class="campaign-company">au</span><span class="campaign-short-name">オンライン端末割引・移行元別</span></th><td class="campaign-row-label">オンライン端末割引・移行元別</td><td class="guide-focus"><strong>iPhone 17e／18 Proは対象経路で44,000円引き</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>在庫限り。UQからの移行は一部対象外</td><td>17e・17の256GBはUQからの移行。18 Pro 256GBは他社・povo2.0からの乗り換え</td><td><a class="offer-link" href="#offer-au-online-otokuwari-iphone-20261202" aria-label="au オンライン端末割引・移行元別の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="iijmio" data-audiences="mnp"><th scope="row"><span class="campaign-company">IIJmio</span><span class="campaign-short-name">期限付き端末セール</span> <a href="#sim-plan-iijmio">通常料金へ</a></th><td class="campaign-row-label">期限付き端末セール</td><td class="guide-focus"><strong>OPPO Reno16 5G 一括59,800円</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>1月4日21:59まで</td><td>他社MNP・音声SIMと端末の同時購入。過去の特価利用歴に条件</td><td><a class="offer-link" href="#offer-iijmio-device-sale-20261201" aria-label="IIJmio 期限付き端末セールの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="softbank" data-audiences=""><th scope="row"><span class="campaign-company">ソフトバンク</span><span class="campaign-short-name">既存回線向けNetflixセット</span></th><td class="campaign-row-label">既存回線向けNetflixセット</td><td class="guide-focus"><strong>セット料金を最大2カ月、月最大890円引き</strong></td><td class="campaign-targets">詳細の対象条件を確認</td><td>1月31日まで</td><td>個人回線で新規加入。各月末まで継続、初月日割り</td><td><a class="offer-link" href="#offer-softbank-netflix-set-winter-20261201" aria-label="ソフトバンク 既存回線向けNetflixセットの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="softbank" data-audiences=""><th scope="row"><span class="campaign-company">ソフトバンク</span><span class="campaign-short-name">Apple Gift Card｜ワイモバイル・LINEMOも対象</span></th><td class="campaign-row-label">Apple Gift Card｜ワイモバイル・LINEMOも対象</td><td class="guide-focus"><strong>最大10％のPayPayポイント（上限3,000円相当）</strong></td><td class="campaign-targets">詳細の対象条件を確認</td><td>1月5日23:59まで・早期終了あり</td><td>個人のスマホ回線でエントリーと専用店での購入。付与までブランド変更不可</td><td><a class="offer-link" href="#offer-softbank-apple-giftcard-20261223" aria-label="ソフトバンク Apple Gift Card｜ワイモバイル・LINEMOも対象の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="ymobile" data-audiences="mnp new"><th scope="row"><span class="campaign-company">Y!mobile</span><span class="campaign-short-name">PayPayカード割増額特典（子ども・家族）</span> <a href="#sim-plan-ymobile">通常料金へ</a></th><td class="campaign-row-label">PayPayカード割増額特典（子ども・家族）</td><td class="guide-focus"><strong>月220円割引・最大13カ月</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span><span class="target-new">新しい番号</span></td><td>終了日未定</td><td>シンプル3 S/M/L。5〜18歳、または子ども向け特典の適用回線と同一家族割引グループの家族。通常PayPayカード払い・申込が必要。</td><td><a class="offer-link" href="#offer-ymobile-paypaycard-family-20261118" aria-label="Y!mobile PayPayカード割増額特典（子ども・家族）の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="ymobile" data-audiences=""><th scope="row"><span class="campaign-company">Y!mobile</span><span class="campaign-short-name">PayPay決済で翌月増量</span> <a href="#sim-plan-ymobile">通常料金へ</a></th><td class="campaign-row-label">PayPay決済で翌月増量</td><td class="guide-focus"><strong>対象決済1回で翌月にSは1GB、M・Lは5GB</strong></td><td class="campaign-targets">詳細の対象条件を確認</td><td>2027年1月から3月の決済。12月は10回から</td><td>シンプル3で1回200円以上。本人確認・回線連携と翌月の受取が必要</td><td><a class="offer-link" href="#offer-ymobile-paypay-giga-20251101" aria-label="Y!mobile PayPay決済で翌月増量の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="ahamo" data-audiences="mnp"><th scope="row"><span class="campaign-company">ahamo</span><span class="campaign-short-name">motorola razr 60dの乗り換え値引き</span> <a href="#sim-plan-ahamo">通常料金へ</a></th><td class="campaign-row-label">motorola razr 60dの乗り換え値引き</td><td class="guide-focus"><strong>端末代16,500円割引</strong></td><td class="campaign-targets"><span class="target-mnp">他社から乗り換え</span></td><td>終了日未公表</td><td>他社からの乗り換え＋ahamo公式サイトで対象機種を同時購入。過去の適用歴などに条件。</td><td><a class="offer-link" href="#offer-ahamo-razr60d-mnp-welcome-20261212" aria-label="ahamo motorola razr 60dの乗り換え値引きの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="uq" data-audiences=""><th scope="row"><span class="campaign-company">UQ mobile</span><span class="campaign-short-name">家族や友人を紹介</span> <a href="#sim-plan-uq">通常料金へ</a></th><td class="campaign-row-label">家族や友人を紹介</td><td class="guide-focus"><strong>紹介者に1回線5,000円分のau PAY残高</strong></td><td class="campaign-targets">詳細の対象条件を確認</td><td>終了日未定</td><td>月4回線まで。紹介ごとに登録し、相手は翌月初も対象プランを利用</td><td><a class="offer-link" href="#offer-uq-referral-20261001" aria-label="UQ mobile 家族や友人を紹介の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="uq" data-audiences="new mnp"><th scope="row"><span class="campaign-company">UQ mobile</span><span class="campaign-short-name">コミコミおトク割</span> <a href="#sim-plan-uq">通常料金へ</a></th><td class="campaign-row-label">コミコミおトク割</td><td class="guide-focus"><strong>35GBで月3,168円（最大13カ月）</strong></td><td class="campaign-targets"><span class="target-new">新しい番号</span><span class="target-mnp">他社から乗り換え</span></td><td>終了日未定</td><td>初めて対象プランに加入。14カ月目以降はゴールドカードの条件あり</td><td><a class="offer-link" href="#offer-uq-komikomi-20260625" aria-label="UQ mobile コミコミおトク割の条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="au" data-audiences=""><th scope="row"><span class="campaign-company">au</span><span class="campaign-short-name">周辺機器・年末年始セール</span></th><td class="campaign-row-label">周辺機器・年末年始セール</td><td class="guide-focus"><strong>対象の時計は最大16,500円引き</strong></td><td class="campaign-targets">詳細の対象条件を確認</td><td>1/12まで</td><td>オンライン限定の時計の例。回線にひも付くau IDで注文</td><td><a class="offer-link" href="#offer-au-accessory-sale-20261218" aria-label="au 周辺機器・年末年始セールの条件・受取方法へ">条件・受取方法</a></td></tr>
<tr data-carrier="rakuten" data-audiences=""><th scope="row"><span class="campaign-company">楽天モバイル</span><span class="campaign-short-name">対象のApple Watchを購入</span> <a href="#sim-plan-rakuten">通常料金へ</a></th><td class="campaign-row-label">対象のApple Watchを購入</td><td class="guide-focus"><strong>番号共有の新規加入で3,300ポイント</strong></td><td class="campaign-targets">詳細の対象条件を確認</td><td>加入は購入の翌月末まで</td><td>オンラインは購入前にエントリー。購入後に月550円のサービスへ新規加入</td><td><a class="offer-link" href="#offer-rakuten-watch-2602" aria-label="楽天モバイル 対象のApple Watchを購入の条件・受取方法へ">条件・受取方法</a></td></tr></tbody></table>
</div>
<p class="campaign-empty" hidden>この組み合わせの掲載特典はありません。契約方法か携帯会社を変えてください。</p>
<p class="campaign-filter-note">移行元・年齢・過去の特典利用などで対象外になる場合があります。最大額だけで決めず、月額料金と手数料も確認してください。</p>
<p>自分の契約方法を選び、特典と必要な条件を比べてください。MNPは、電話番号を変えずに携帯会社を乗り換える手続きです。ポイントの有効期限や受取操作は「条件・受取方法」で確認できます。</p>
<h3 id="campaign-details">キャンペーンごとの詳しい条件</h3>
<p>気になる特典を開くと、対象外の条件、月額料金、受取時期と公式の出典を確認できます。</p>
<div class="campaign-detail-list">

<details class="campaign-offer" id="offer-linemo-standard-paypay-20261207" data-campaign-id="linemo-standard-paypay-20261207" data-carrier="linemo" data-audiences="mnp new">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">初めてのLINEMO｜乗り換えと新規でいくら違う？</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>今の番号を引き継ぐなら、ベストプランでも14,000円相当です。月3GB以内の人は、Vに上げたときの月額差も比べてください。</dd></div>
<div><dt>特典</dt><dd>他社から乗り換えると、ベストプランは通常10,000円相当に4,000円相当を加えて計14,000円相当、Vは12,000円相当に8,000円相当を加えて計20,000円相当です。新しい番号ならベストプランは計7,000円相当、Vは計14,000円相当。いずれもPayPayポイントです。</dd></div>
<div><dt>対象者</dt><dd>初めてLINEMOを利用し、対象の他社から番号を引き継ぐか、新しい番号でベストプランまたはVを契約する人。</dd></div>
<div><dt>必須条件</dt><dd>申し込んだ月の翌月末までに開通。Vの特典額は開通月の6カ月後の判定月までVを維持する条件があり、プラン変更時はベストプランの特典額になります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ソフトバンク、ワイモバイル、LINEモバイルからの移行や、過去に乗り換え・新規契約でLINEMOを開通した人は対象外。同一名義では1回線目のみです。8日間キャンセルや付与前の契約譲渡でも受け取れません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式の年末年始特典ページからオンラインで申し込みます。現在の携帯会社を正しく選び、紹介専用URLは使いません。対象の他社からの乗り換えと新規契約なら手数料割引のエントリーは不要です。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通月の7カ月後の上旬にMy Menu登録メールへPayPayポイントコードを送付予定。受取日を含め30日以内にチャージします。ポイントは出金・譲渡不可。</dd></div>
<div><dt>申込期限</dt><dd>増額と手数料割引は2026年12月25日から2027年1月11日までの申し込みが対象。開通は申込月の翌月末までです。</dd></div>
<div><dt>月額料金</dt><dd>ベストプランは3GBまで月990円、3GB超〜10GBは月2,090円。ベストプランVは30GBで月2,970円、1回5分以内の国内通話付き。いずれも税込で一部通話・オプションは別料金。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は通常3,850円。期間内に手数料が発生する対象契約なら、同額を請求から差し引きます。反映は案内ページでは開通月、提供条件書では翌月と記載が異なるため、請求明細で確認してください。</dd></div>
<div><dt>注意点</dt><dd>表示額は通常分と期間限定の増額分の合計です。紹介特典との併用はできません。手数料割引は別枠で、ポイントの額には含めていません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/paypaycpn_2025/pdf/paypaycpn_2025.pdf?20260715" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/pdf/syukakusai_1225.pdf?20261225" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/pdf/activationfee-free_202612.pdf?20261225" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件5</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-add-order-20220422" data-campaign-id="linemo-add-order-20220422" data-carrier="linemo" data-audiences="mnp new">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">契約中の人の追加申込｜プラン別の増額分</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>すでに契約があり、家族用などに回線を増やす人。新しい番号でも対象です。</dd></div>
<div><dt>特典</dt><dd>通常のPayPayポイント6,000円相当に、ベストプランなら4,000円相当を加えて計10,000円相当、Vなら8,000円相当を加えて計14,000円相当です。新規と対象の他社からの乗り換えで同額です。</dd></div>
<div><dt>対象者</dt><dd>すでにLINEMOを契約している人が、ベストプランかベストプランVでもう1回線を申し込む場合。新しい番号でも他社からの乗り換えでも対象です。</dd></div>
<div><dt>必須条件</dt><dd>申し込んだ月の翌月末までに開通してください。新しい番号でSIMカードを使う場合は通信設定を済ませ、実際に通信した日が開通日です。eSIMは審査完了の翌日から5日後の19時までに開通しないと申し込みが取り消されます。Vの増額分は、開通月の6カ月後の判定月までVを継続するのが条件です。途中でプランを変えると増額分は4,000円相当になります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ソフトバンク、ワイモバイル、LINEモバイルからの番号移行、8日間キャンセル、付与までの契約譲渡は対象外です。1回線につき1回、同じPayPayアカウントで受け取れるのは5回までです。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式の追加申込キャンペーンのページから手続きを始めます。最初の1回線を申し込む人や、2回線を同時に申し込む人向けの窓口とは別です。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通の翌月を1カ月目として7カ月目の上旬に、My Menuに登録したメールアドレスへコードが届きます。PayPayアプリとアカウントが必要です。受取日を含めて30日以内にチャージしてください。期限を過ぎると再発行されません。</dd></div>
<div><dt>申込期限</dt><dd>増額と手数料割引は2026年12月25日から2027年1月11日までの申し込みが対象。開通は申込月の翌月末までです。</dd></div>
<div><dt>月額料金</dt><dd>ベストプランは3GBまで月990円、3GB超〜10GBは月2,090円。ベストプランVは30GBで月2,970円、1回5分以内の国内通話付き。いずれも税込で一部通話・オプションは別料金。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は通常3,850円。期間内に手数料が発生する対象契約なら、同額を請求から差し引きます。反映は案内ページでは開通月、提供条件書では翌月と記載が異なるため、請求明細で確認してください。</dd></div>
<div><dt>注意点</dt><dd>表示額は通常分と期間限定の増額分の合計です。紹介特典との併用はできません。手数料割引は別枠で、ポイントの額には含めていません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/add_order/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/campaign/add_order/pdf/add_order_20260715.pdf" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/pdf/syukakusai_1225.pdf?20261225" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/pdf/activationfee-free_202612.pdf?20261225" rel="noopener noreferrer">公式の条件5</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件6</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-double-20250220" data-campaign-id="linemo-double-20250220" data-carrier="linemo" data-audiences="mnp new">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">家族で同時申込の2回線目｜プラン別の増額分</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>親子で同時に申し込む人。2回線目の特典です。1回線目の特典はその人の契約歴で変わります。</dd></div>
<div><dt>特典</dt><dd>通常のPayPayポイント6,000円相当に、ベストプランなら4,000円相当を加えて計10,000円相当、Vなら8,000円相当を加えて計14,000円相当です。新規と対象の他社からの乗り換えで同額です。</dd></div>
<div><dt>対象者</dt><dd>2回線を同時に申し込み、2回線目を新しい番号か他社からの乗り換えでベストプランまたはベストプランVにする人が対象です。</dd></div>
<div><dt>必須条件</dt><dd>申し込んだ月の翌月末までに2回線目を開通してください。新しい番号の場合は、SIMカードを入れて通信設定を済ませ、初めて通信した日が開通日です。Vの増額分は、開通月の6カ月後の判定月までVを継続するのが条件です。途中でプランを変えると増額分は4,000円相当になります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ソフトバンク、ワイモバイル、LINEモバイルからの番号移行、8日間キャンセル、付与までの契約譲渡は対象外です。1回線につき1回、同じPayPayアカウントで受け取れるのは5回までです。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>専用ページで2回線同時の申し込みを選び、家族の氏名と本人確認書類も用意します。申し込み時はSIMカード限定で、eSIMに変更できるのは開通後です。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通の翌月を1カ月目として7カ月目の上旬に、My Menuに登録したメールアドレスへコードが届きます。PayPayアプリとアカウントが必要です。受取日を含めて30日以内にチャージしてください。期限を過ぎると再発行されません。</dd></div>
<div><dt>申込期限</dt><dd>増額と手数料割引は2026年12月25日から2027年1月11日までの申し込みが対象。開通は申込月の翌月末までです。</dd></div>
<div><dt>月額料金</dt><dd>ベストプランは3GBまで月990円、3GB超〜10GBは月2,090円。ベストプランVは30GBで月2,970円、1回5分以内の国内通話付き。いずれも税込で一部通話・オプションは別料金。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は通常3,850円。期間内に手数料が発生する対象契約なら、同額を請求から差し引きます。反映は案内ページでは開通月、提供条件書では翌月と記載が異なるため、請求明細で確認してください。</dd></div>
<div><dt>注意点</dt><dd>表示額は通常分と期間限定の増額分の合計です。紹介特典との併用はできません。手数料割引は別枠で、ポイントの額には含めていません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/double_202502/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/campaign/double_202502/pdf/double_20260715.pdf" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/pdf/syukakusai_1225.pdf?20261225" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/pdf/activationfee-free_202612.pdf?20261225" rel="noopener noreferrer">公式の条件5</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件6</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-return-base-20261207" data-campaign-id="linemo-return-base-20261207" data-carrier="linemo" data-audiences="mnp return">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">LINEMOに戻る人の乗り換え特典</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>初回限定の特典を使えないLINEMO経験者で、今の番号をそのまま戻したい人。</dd></div>
<div><dt>特典</dt><dd>ベストプランは通常2,000円相当に4,000円相当を加えて計6,000円相当。Vは通常6,000円相当に8,000円相当を加えて計14,000円相当のPayPayポイントです。</dd></div>
<div><dt>対象者</dt><dd>以前LINEMOを使っていて、対象の他社から番号を引き継ぎベストプランまたはVへ戻る人。</dd></div>
<div><dt>必須条件</dt><dd>専用ページから申し込み、申込月の翌月末までに開通します。Vの金額を受け取るには開通月の6カ月後の判定月までVを維持してください。途中で変更した場合はベストプランの金額になります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>新しい番号や、ソフトバンク、ワイモバイル、LINEモバイルからの移行は対象外。初回特典・紹介とは併用できません。8日間キャンセルや付与前の譲渡も対象外です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>おかえりだモンの公式専用ページから、利用中の携帯会社を正しく選んで申し込み。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通月の7カ月後の上旬にMy Menu登録メールへPayPayポイントコードを送付予定。受取日を含め30日以内にチャージします。ポイントは出金・譲渡不可。</dd></div>
<div><dt>申込期限</dt><dd>増額と手数料割引は2026年12月25日から2027年1月11日までの申し込みが対象。開通は申込月の翌月末までです。</dd></div>
<div><dt>月額料金</dt><dd>ベストプランは3GBまで月990円、3GB超〜10GBは月2,090円。ベストプランVは30GBで月2,970円、1回5分以内の国内通話付き。いずれも税込で一部通話・オプションは別料金。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は通常3,850円。期間内に手数料が発生する対象契約なら、同額を請求から差し引きます。反映は案内ページでは開通月、提供条件書では翌月と記載が異なるため、請求明細で確認してください。</dd></div>
<div><dt>注意点</dt><dd>表示額は通常分と期間限定の増額分の合計です。紹介特典との併用はできません。手数料割引は別枠で、ポイントの額には含めていません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/okaeridamon/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/campaign/okaeridamon/pdf/okaeridamon_20260715.pdf" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/pdf/syukakusai_1225.pdf?20261225" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/pdf/activationfee-free_202612.pdf?20261225" rel="noopener noreferrer">公式の条件5</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件6</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-fee-20261225" data-campaign-id="linemo-fee-20261225" data-carrier="linemo" data-audiences="mnp new return">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">契約事務手数料の割引｜開通後の申請が必要な人は？</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>ソフトバンク、ワイモバイル、LINEモバイルから番号を移す人。この3社からの移行ではポイント増額は受けられませんが、手数料には割引があります。</dd></div>
<div><dt>特典</dt><dd>契約事務手数料3,850円を1回線につき1回、請求額から差し引きます。ポイントの進呈や現金の振り込みはありません。</dd></div>
<div><dt>対象者</dt><dd>ベストプランまたはベストプランVに申し込み、事務手数料が発生する人。新しい番号と他社からの乗り換えも含みます。</dd></div>
<div><dt>必須条件</dt><dd>申込月の翌月末までに開通します。新しい番号のSIMカードでは、通信設定を済ませて実際に利用した日が開通日です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>事務手数料が発生しないプラン変更や8日間キャンセル、付与前の譲渡は対象外。対象の初回、再契約、追加、同時申込のポイント特典・増額とは併用できます。紹介ポイントとの併用はできません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>ソフトバンク、ワイモバイル、LINEモバイルからなら、開通後にその回線の番号で開通月の末日までに専用フォームからエントリーしてください。それ以外の他社からの乗り換えと新規はエントリー不要です。</dd></div>
<div><dt>受取時期・方法</dt><dd>契約事務手数料は通常3,850円。期間内に手数料が発生する対象契約なら、同額を請求から差し引きます。反映は案内ページでは開通月、提供条件書では翌月と記載が異なるため、請求明細で確認してください。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月25日から2027年1月11日までの申し込みが対象です。</dd></div>
<div><dt>月額料金</dt><dd>ベストプランは3GBまで月990円、3GB超〜10GBは月2,090円。ベストプランVは30GBで月2,970円、1回5分以内の国内通話付き。いずれも税込で一部通話・オプションは別料金。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は通常3,850円。割引対象に月額料金やオプション料金は含まれません。</dd></div>
<div><dt>注意点</dt><dd>月末に開通した人も、申請期限はその月の末日です。契約後はMy Menuの契約書類で適用状況を確認できます。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/pdf/activationfee-free_202612.pdf?20261225" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-referral-standard-20261123" data-campaign-id="linemo-referral-standard-20261123" data-carrier="linemo" data-audiences="mnp new">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">紹介専用リンク：初回MNP14,000／新規10,000ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>紹介URLを受け取って新しい番号でベストプランを選ぶ人。紹介のポイントが多くても、事務手数料を含めた差を見てください。</dd></div>
<div><dt>特典</dt><dd>紹介された人の初回利用は、他社MNP14,000円相当、新しい番号10,000円相当のPayPayポイント。紹介者の6,000円相当は別の人への特典で、ここへ合算しません。</dd></div>
<div><dt>対象者</dt><dd>紹介者から専用申込リンクを受け取り、初めてLINEMOを使う人。ベストプラン・Vのどちらも同じ紹介ポイント額です。</dd></div>
<div><dt>必須条件</dt><dd>紹介者が発行した専用URLから申し込み、申込月の翌月末までに開通。同一名義の複数回線では原則1回線目が対象。過去にLINEMOを申し込み利用開始した人は対象外です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ソフトバンク・ワイモバイル・LINEモバイルからの移行や、紹介者と同じ契約名義・登録メールアドレスの申し込みは対象外。年末年始のポイント増額と手数料割引は併用できません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>紹介者から受け取った専用申込URLを開き、そのまま申し込みます。通常の増額ページからの申込とは分けてください。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通月の7カ月後の上旬にMy Menu登録メールへPayPayギフトカードを送付予定。受取日を含め30日以内にPayPayへチャージします。</dd></div>
<div><dt>申込期限</dt><dd>紹介ポイントの終了日は未定です。</dd></div>
<div><dt>月額料金</dt><dd>ベストプランは3GBまで月990円、3GB超〜10GBは月2,090円。ベストプランVは30GBで月2,970円、1回5分以内の国内通話付き。いずれも税込で、一部通話やオプションは別料金です。</dd></div>
<div><dt>手数料</dt><dd>通常3,850円。紹介専用の手数料割引は12月24日で申し込みを締め切りました。</dd></div>
<div><dt>注意点</dt><dd>専用URLを開いたブラウザでそのまま手続きします。Cookieを許可してください。同じメールアドレスで複数人が申し込んでも、受け取れるのは1人です。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/invitation_202407/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/invitation_202407/pdf/invitation_202407.pdf?20261109" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/campaign/invitation_202407/pdf/activationfee-free_202612.pdf?20261207" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/pdf/syukakusai_1225.pdf?20261225" rel="noopener noreferrer">公式の条件5</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1225/pdf/activationfee-free_202612.pdf?20261225" rel="noopener noreferrer">公式の条件6</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-appleone-points-20261118" data-campaign-id="linemo-appleone-points-20261118" data-carrier="linemo" data-audiences="mnp new return">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">有料オプション：Apple Oneの税抜料金にポイント特典</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>既にLINEMOとApple One個人プランを使い、PayPayを利用する人。回線を乗り換えずに申込経路を見直せます。音楽・動画・50GBの保存容量などを実際に使うか、月1,350円に見合うかを先に確認してください。ポイントのためだけに使わない月額サービスを増やす必要はありません。</dd></div>
<div><dt>特典</dt><dd>初回加入は1〜24カ月目に、割引後の税抜月額（消費税を含める前の料金）の10％相当。割引なしの月1,350円なら122ポイント／月。25カ月目以降・同じ回線での再加入は5％相当で、通常61ポイント／月です。PayPayポイントでの付与で、請求の値引きや現金還元ではありません。</dd></div>
<div><dt>対象者</dt><dd>LINEMOの個人名義回線を新たに契約する人・既に利用している人で、回線使用者が13歳以上。Apple One個人プランが対象です。Appleから直接Apple Oneを契約中でも、この経路で初めて加入する場合は対象になります。</dd></div>
<div><dt>必須条件</dt><dd>公式ページ経由でApple Oneを申し込み、加入完了後のSMSからApple Account（Appleのサービスに使うアカウント）で利用登録を行います。対象のiPhone・iPad、対応OSを確認し、対象回線の電話番号とPayPayアカウントを連携してください。未成年のApple Accountは法定代理人の同意が必要です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>法人・13歳未満・ファミリープランは対象外。過去に本特典を受けた回線での再加入は初月から5％相当です。ソフトバンク経由のApple TV・Apple Arcadeを契約中の場合は、その契約の解約と期間満了後に申し込みます。他の企画と併用不可の場合があります。無料月はポイント付与なしですが、24カ月の特典期間には数えられます。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>LINEMO公式のApple One案内から申し込み、届いたSMSで利用登録。ポイント特典は対象のApple One契約が成立すると適用されます。LINEMO回線の乗り換え・新規申込は、このオプションのために必須ではありません。</dd></div>
<div><dt>受取時期・方法</dt><dd>対象の契約期間が始まる月の翌月中旬頃に、回線の電話番号と連携したPayPayアカウントへ付与（遅れる場合あり）。付与日から40日以内に番号とPayPayが未連携だと失効します。出金・譲渡はできません。連携済みポイントに一律40日の有効期限があるという意味ではありません。</dd></div>
<div><dt>申込期限</dt><dd>2026年11月18日開始・終了日未定。</dd></div>
<div><dt>月額料金</dt><dd>Apple One個人プランは月1,350円。回線料金は別で、LINEMOベストプランは3GBまで990円・10GBまで2,090円、ベストプランVは30GBで2,970円が基本料金です。Apple Oneは加入日から1カ月ごとの自動更新で、日割り計算はありません。サービス料金は改定される場合があります。</dd></div>
<div><dt>手数料</dt><dd>Apple Oneの取引表示には月額1,350円と、利用時の通信料が示されています。回線を新たに契約する場合の通常事務手数料3,850円や、その割引の適用条件は別に確認してください。既存回線のままApple Oneを追加する使い方もできます。</dd></div>
<div><dt>注意点</dt><dd>次回更新が不要なら、契約期間満了日の前日までに解約手続きが必要です。直接契約からの利用登録が終わるまでは料金が重複する場合があります。ファミリー共有は終了・解除されるため、家族で使う人は切り替え前に確認を。iCloud+の200GB以上の契約は自動終了せず、その料金も続きます。Apple Accountを削除しても、この契約は自動では解約されません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/service/appleone/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.softbank.jp/mobile/set/common/pdf/service/apple-one/cp-terms.pdf" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.softbank.jp/mobile/set/common/pdf/legal/spguide/service/apple-one.pdf" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.softbank.jp/mobile/set/common/pdf/service/apple-one/transaction-act.pdf" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件5</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-ahamo-dpoint-ah00004" data-campaign-id="ahamo-dpoint-ah00004" data-carrier="ahamo" data-audiences="mnp">
<summary><span class="campaign-company">ahamo</span><span class="campaign-offer-title">SIMのみMNP：dポイント合計20,000ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>端末をそのまま使い、オンラインで手続きできるMNP利用者。短い国内通話を使い、ポイントの有効期限を管理できる人。</dd></div>
<div><dt>特典</dt><dd>期間・用途限定dポイント4,000ポイントを5カ月、合計20,000ポイント。現金の一括還元ではありません。</dd></div>
<div><dt>対象者</dt><dd>他社から番号を引き継ぎ、端末を買わずにahamoのSIMまたはeSIMを契約する人。OCN モバイル ONEからのMNPも対象。</dd></div>
<div><dt>必須条件</dt><dd>開通日の前月または当月に、契約と同じdアカウントでエントリーし、開通まで完了すること。進呈時にdポイントクラブ会員である必要があります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>新しい番号での契約、端末同時購入、ドコモからのプラン変更、過去にahamoで同様の特典を受けた人、JALモバイルオプション同時申込は対象外。重複不可の他企画へ応募した場合は、月末に条件を満たす最新エントリーが優先されます。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>契約に使うdアカウントで、開通の前月か開通月に公式ページからエントリーします。申し込みを先に済ませた人も開通月の末日までに手続きしてください。先にエントリーした人は翌月末までに開通が必要です。</dd></div>
<div><dt>受取時期・方法</dt><dd>条件達成月の翌々月末から5カ月に分割。各回のポイントは進呈日から94日間有効。</dd></div>
<div><dt>申込期限</dt><dd>終了日未定。エントリーと開通の月の組み合わせには期限があります。</dd></div>
<div><dt>月額料金</dt><dd>2026年12月1日からの基本料金は、40GBまで月3,135円、60GBまで月4,125円、120GBまで月5,115円。5分以内の国内通話付き。超過分や対象外の通話は別料金です。</dd></div>
<div><dt>手数料</dt><dd>オンラインの新規・MNP契約事務手数料は0円。通話超過・SMS・有料サポート等は別料金。</dd></div>
<div><dt>注意点</dt><dd>20,000ポイントを受け取るまで分割期間があります。12月の料金改定後を含めて総費用で比較してください。メール案内への自動登録も公式規約に記載されています。 過去の特典を利用した人は、ドコモ提供プランの解約から2年以上なら「おかえり」の条件も確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://ahamo.com/special/lp/dpointcp/001.html" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://ahamo.com/plan/" rel="noopener noreferrer">公式の条件2</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-ahamo-return-ah00057" data-campaign-id="ahamo-return-ah00057" data-carrier="ahamo" data-audiences="return">
<summary><span class="campaign-company">ahamo</span><span class="campaign-offer-title">以前のSIM乗り換え特典を使った人向け：おかえり10,000ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>以前に通常のSIM乗り換え特典でahamoを使い、ドコモ提供プラン解約から2年以上たっていて、いまの端末と番号のまま戻りたい人。</dd></div>
<div><dt>特典</dt><dd>期間・用途限定dポイントを月2,000ポイントずつ5回、合計10,000ポイント。</dd></div>
<div><dt>対象者</dt><dd>以前、ahamoのSIMのみ乗り換え特典にエントリーして他社から乗り換え・開通し、ahamoを含むドコモ提供プランを解約してから2年が経過した人。今回も他社から番号を引き継ぎ、端末購入を伴わない乗り換えが必要です。</dd></div>
<div><dt>必須条件</dt><dd>開通日の前月か当月に、回線契約に使うdアカウントでエントリー。ahamo公式サイトでSIMカードまたはeSIMのみを契約し、エントリーの翌月末までに開通します。進呈時にdポイントクラブ会員であることも必要です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>新しい番号での契約、端末同時購入、JALモバイルオプション同時申込は対象外。通常のSIM乗り換え20,000ポイントと合算できません。重複不可の他企画に応募した場合は、開通月の月末時点で条件をすべて満たす最新のエントリーが適用されます。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>おかえりキャンペーンの公式ページからエントリーし、同じdアカウントで回線を申し込みます。同月中の再エントリーはできません。</dd></div>
<div><dt>受取時期・方法</dt><dd>条件達成月の翌々月末から5カ月間、毎月末までに2,000ポイント。各回の有効期限は進呈時にdポイントクラブで確認してください。回線とdアカウントにつき各1回まで。</dd></div>
<div><dt>申込期限</dt><dd>2025年11月17日受付開始・終了日未定。エントリー翌月末までに開通。</dd></div>
<div><dt>月額料金</dt><dd>2026年12月1日からの基本料金は、40GBまで月3,135円、60GBまで月4,125円、120GBまで月5,115円。5分以内の国内通話付き。超過分や対象外の通話は別料金です。</dd></div>
<div><dt>手数料</dt><dd>オンラインの乗り換え事務手数料は0円。SMSや有料サポート等は別料金。</dd></div>
<div><dt>注意点</dt><dd>過去に通常のSIM乗り換え企画に参加していない人は、まず20,000ポイントの公式条件を確認してください。エントリー時にMyインフォメールへ自動登録される案内があります。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://ahamo.com/special/ahamo_okaeri/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://ahamo.com/campaigns/tyoujyou.html" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://ahamo.com/plan/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-ahamo-certified-welcome-20261217" data-campaign-id="ahamo-certified-welcome-20261217" data-carrier="ahamo" data-audiences="mnp new">
<summary><span class="campaign-company">ahamo</span><span class="campaign-offer-title">ドコモ認定リユース品：iPhone 15・16と各Proの対象モデルが44,000円引き</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>新品にこだわらず、外装の状態と予算を見比べたい人向け。割引が同額なら、傷の程度が違う端末の支払総額を比べると選びやすくなります。</dd></div>
<div><dt>特典</dt><dd>中古のiPhone 15、15 Pro、16、16 Proは、各128GB・256GBのランクA+、A、Bで機種代金が44,000円引きです。端末の販売額そのものはランクで変わります。</dd></div>
<div><dt>対象者</dt><dd>ahamoで新しい番号を契約する人、または他社から番号を引き継ぐ人。対象の認定リユース品を回線と一緒に購入します。</dd></div>
<div><dt>必須条件</dt><dd>ahamoサイトで機種名、容量、外装の状態を示すランクを選び、在庫と割引後の支払総額を注文画面で確認します。</dd></div>
<div><dt>対象外・併用条件</dt><dd>機種変更と端末単体はこの表の対象外。JALモバイルオプションの同時申込は対象外です。乗り換え向けの端末割引やポイント還元を受けてから1年間は、乗り換え割引の再適用ができません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>ahamo公式サイトの認定リユース品の購入画面から申し込みます。割引のための別途エントリーの記載はありません。</dd></div>
<div><dt>受取時期・方法</dt><dd>購入時に機種代金から引かれます。後で受け取るポイントやコードの期限はありません。</dd></div>
<div><dt>申込期限</dt><dd>5G WELCOME割は終了日未公表。対象機種や金額は変更される場合があります。</dd></div>
<div><dt>月額料金</dt><dd>ahamoの基本料金は40GBまで月3,135円、60GBまで月4,125円、120GBまで月5,115円。端末代は別です。</dd></div>
<div><dt>手数料</dt><dd>オンラインの新規・乗り換え事務手数料は0円。対象外の通話・SMS・有料サポートなどは別料金です。</dd></div>
<div><dt>注意点</dt><dd>割引前の販売価格は機種と状態で異なります。購入画面で割引後の支払額を確認してください。PlusやPro Max、別の容量に同額を当てはめていません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://ahamo.com/special/lp/docomocertified_waribiki.html" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://ahamo.com/special/lp/5g-welcome_wari.html" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://ahamo.com/plan/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-povo-honkivari-202505" data-campaign-id="povo-honkivari-202505" data-carrier="povo" data-audiences="mnp">
<summary><span class="campaign-company">povo</span><span class="campaign-offer-title">本気割：対象の年間データ購入代金の50％相当を還元</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>年間のデータ使用量を見通せ、まとめ払いできるMNP利用者。月ごとの使用量が変わり、年間容量を柔軟に使いたい人。</dd></div>
<div><dt>特典</dt><dd>対象のデータ追加360GB・365日間（26,400円）ならau PAY残高13,200円相当。1.32TB・365日間（39,240円）なら19,620円相当。対象外のトッピングには適用されません。</dd></div>
<div><dt>対象者</dt><dd>au・UQ mobile・povo1.0以外から、povo2.0の「通話＋データ」へMNPする人。</dd></div>
<div><dt>必須条件</dt><dd>SIM有効化の7日後23:59までに初めて対象トッピングを購入。購入前にpovoアカウントとau IDを連携し、還元までに同じau IDでau PAYを利用開始してください。</dd></div>
<div><dt>対象外・併用条件</dt><dd>新しい番号の契約、データ専用、対象外の購入、過去にpovo2.0のMNP特典を受けた人、購入後にau IDを変更・統合・解約・一時停止した場合等は対象外。併用不可の企画があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式の本気割ページで対象一覧を確認し、povo2.0へMNP。対象トッピングはpovoアプリで購入します。</dd></div>
<div><dt>受取時期・方法</dt><dd>SIM有効化の翌月末までに、購入時のau IDに紐づくau PAY残高へ還元。コード引換ではありません。</dd></div>
<div><dt>申込期限</dt><dd>終了日未定。対象トッピング・販売価格は変更される場合があります。</dd></div>
<div><dt>月額料金</dt><dd>基本料0円とは別に年間分を一括購入。360GB例は支払額26,400円で、還元後13,200円を12で割ると月あたり1,100円相当。毎月1,100円請求のプランではありません。通話料は別。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は原則0円。過去1年以内に同一名義で累計5回線以上の申込歴がある場合、6回線目以降は1回線3,850円。</dd></div>
<div><dt>注意点</dt><dd>先払いとau PAYでの還元です。還元前の支払額、365日の使い切り、7日後までの購入を確認。セール時は変更後の対象データ代金の50％相当となり、Amazonプライム等とのセットは公式の計算条件が異なります。 回線の維持は、直近180日間に対象の有効なデータ追加などが適用されているかで判定されます。データを使い切っても有効期限までは適用中と扱われます。還元で実質無料になる追加購入などは対象にならない場合があります。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://povo.jp/campaign/detail/mnp_aupay_cpn_2025_05/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://povo.jp/spec/detail/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://povo.jp/information/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-povo-2maime-20250204" data-campaign-id="povo-2maime-20250204" data-carrier="povo" data-audiences="mnp new">
<summary><span class="campaign-company">povo</span><span class="campaign-offer-title">povo2.0の新規登録で1GB。使い放題の期間は抽選</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>開通直後に地図やメッセージで少し通信したい人向けです。使い放題を週末に回したい場合は、メールで届いたコードの入力期限を確認してください。</dd></div>
<div><dt>特典</dt><dd>SIMを有効にした時点から1GBを3日間使えます。さらに抽選で、データ使い放題の3日間分が1回、または24時間分が2回のどちらかが届きます。</dd></div>
<div><dt>対象者</dt><dd>povo2.0に新しく加入する人。新しい番号での契約のほか、他社からの乗り換え、au・UQ mobile・povo1.0からの変更も対象です。ここでは通話とデータの両方を使う回線で説明します。</dd></div>
<div><dt>必須条件</dt><dd>契約手続きを始める画面で「2MAIME」を入力し、期間中にSIMを有効にします。キャンペーンの案内に沿って9時30分〜20時に手続きしましょう。カードの郵送日数も見込んでください。</dd></div>
<div><dt>対象外・併用条件</dt><dd>コードを入れ忘れた場合や期間中に開通しなかった場合は対象外です。同じ名義で複数の回線を申し込むと、抽選の対象は最初の1回線だけです。ほかの企画と併用できない場合があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>申込時のキャンペーンコードは「2MAIME」。開通した後に届く使い放題のプロモコードとは別です。契約済みの回線に後から入力する特典ではありません。</dd></div>
<div><dt>受取時期・方法</dt><dd>1GBの利用期間は開通時から始まります。使い放題のコードは開通後すぐに登録メールに届きます。SIMを有効にした翌月末までにアプリで入力してください。受信できない場合は再発行されません。</dd></div>
<div><dt>申込期限</dt><dd>2025年2月4日から。終了日未定。期間中の開通が必要で、使い放題のコード入力は開通翌月末までです。</dd></div>
<div><dt>月額料金</dt><dd>通話＋データは基本料月0円。国内通話は原則30秒22円です。追加のデータ購入などは別料金です。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は原則0円。過去1年以内に同一名義で累計5回線以上の申込歴がある場合、6回線目以降は1回線3,850円。</dd></div>
<div><dt>注意点</dt><dd>混雑時や動画などの利用時には速度を制限される場合があります。180日間以上、有料のデータ購入などがないと回線が利用停止になることがあります。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://povo.jp/campaign/detail/new/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://povo.jp/spec/detail/" rel="noopener noreferrer">公式の条件2</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-povo-overseas-data-20261215" data-campaign-id="povo-overseas-data-20261215" data-carrier="povo" data-audiences="">
<summary><span class="campaign-company">povo</span><span class="campaign-offer-title">海外用のデータを買うと、同じ容量・日数をもう1回分</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>同じ地域へ続けて出かける人や、旅行中に購入分を使い切る人向け。短い旅行で最初の容量が余るなら、特典のために多めに買う必要はありません。</dd></div>
<div><dt>特典</dt><dd>たとえば韓国用の1GB（3日間）を680円で買うと、韓国で使える1GB（3日間）がもう1回分届きます。期間中は購入ごとに対象です。</dd></div>
<div><dt>対象者</dt><dd>povo2.0の「通話＋データ」で海外ローミングを使える人。すでに契約中でも対象です。乗り換えや新規契約は必要ありません。</dd></div>
<div><dt>必須条件</dt><dd>アプリの「海外」から対象の海外データトッピングを購入します。2025年10月3日以降に新規加入した人は、加入後にサポートのチャットで海外ローミングの利用を申し込んでください。</dd></div>
<div><dt>対象外・併用条件</dt><dd>データ専用プランでは購入できません。国内では使えず、回線を解約すると残量も使えません。他のキャンペーンとは併用できない場合があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>別途エントリーは不要です。購入前に登録メールアドレスでpovoからのメールが受け取れるか確認を。受信できない場合は対象外です。</dd></div>
<div><dt>受取時期・方法</dt><dd>購入直後に登録メールへコードが届きます。購入分を使い終えた後、2027年2月22日23:59までにアプリで入力してください。</dd></div>
<div><dt>申込期限</dt><dd>購入期間は2026年12月15日10:00〜2027年1月13日9:30。コードの入力期限とは別です。</dd></div>
<div><dt>月額料金</dt><dd>基本料は月0円。海外データは渡航先・容量ごとに有料です。通話やSMSの料金は別です。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は原則0円。過去1年以内に同一名義で累計5回線以上の申込歴がある場合、6回線目以降は1回線3,850円。</dd></div>
<div><dt>注意点</dt><dd>購入分と特典は同時に使えません。購入後とコード適用後、それぞれ30日以内に対象地域で通信を始める必要があります。利用日数は現地で接続すると進みます。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://povo.jp/campaign/detail/international_roaming_2026_12/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://povo.jp/international_roaming/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://povo.jp/topping-list/detail/area_k_1G_3d/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://povo.jp/spec/detail/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-povo-subscription-debut-20251216" data-campaign-id="povo-subscription-debut-20251216" data-carrier="povo" data-audiences="">
<summary><span class="campaign-company">povo</span><span class="campaign-offer-title">povoのサブスクを初めて買うと、1時間か24時間のデータ使い放題</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>普段は月5GBで足りて、旅行の日だけ多く使う人向けです。出発前にコードを入力すれば、特典のために30GBを選ぶ必要はありません。</dd></div>
<div><dt>特典</dt><dd>0.5GBなら1時間、5GBか30GBなら24時間の使い放題コードが届きます。5GBでも30GBでも特典は同じです。</dd></div>
<div><dt>対象者</dt><dd>povo2.0の「通話＋データ」で対象の月額トッピングを初めて買う人。契約中の人も対象で、乗り換えや回線の新規申込は不要です。</dd></div>
<div><dt>必須条件</dt><dd>povo2.0アプリ（バージョン1.53.0以降）で対象のサブスクを購入します。翌月も自動購入されるので、1回だけ使うならアプリで次の購入前に自動購入を解除してください。</dd></div>
<div><dt>対象外・併用条件</dt><dd>データ専用は対象外。1回線につき1時間と24時間の特典が各1回までです。ほかのキャンペーンと併用できない場合があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>別途エントリーは不要です。登録メールでコードを受信できないと特典を受け取れません。</dd></div>
<div><dt>受取時期・方法</dt><dd>購入直後に登録メールに届きます。入力できる期間は購入から30日間以上。メールに記載の期限までにアプリで入力すると、その時点から使い放題が始まります。</dd></div>
<div><dt>申込期限</dt><dd>対象の購入期間は2025年12月16日10:00〜2027年1月5日9:30。コードの入力期限はメールで確認してください。</dd></div>
<div><dt>月額料金</dt><dd>基本料は月0円。サブスクは0.5GBが月600円、5GBが月1,380円、30GBが月2,780円。通話料などは別です。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は原則0円。過去1年以内に同一名義で累計5回線以上の申込歴がある場合、6回線目以降は1回線3,850円。</dd></div>
<div><dt>注意点</dt><dd>使い放題を使っている間も購入したデータの有効期間は進みます。混雑時や動画視聴時などは速度が制限される場合があります。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://povo.jp/campaign/detail/subscription-topping_2025_12/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://povo.jp/spec/detail/" rel="noopener noreferrer">公式の条件2</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-rakuten-iphone-mnp-3419" data-campaign-id="rakuten-iphone-mnp-3419" data-carrier="rakuten" data-audiences="mnp">
<summary><span class="campaign-company">楽天モバイル</span><span class="campaign-offer-title">iPhone 18 Proを回線と同時に購入する人へ｜楽天ポイント20,000ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>今の番号を引き継いでiPhone 18 Proも買い替え、楽天ポイントを毎月使う人。端末を手元に残すか返すかは、ポイントを引く前の支払額で比べてください。</dd></div>
<div><dt>特典</dt><dd>楽天モバイルのキャンペーン3419で、条件を満たすと期間限定の楽天ポイントが計20,000ポイント。紹介による上乗せや下取りは含めていません。端末代の支払いは別です。</dd></div>
<div><dt>対象者</dt><dd>他社からの乗り換えで、楽天モバイル公式オンラインから音声通話付きの通常プランまたはU-NEXTとのセットプランとiPhone 18 Pro（256GBを含む）を同時に申し込む楽天会員の例です。</dd></div>
<div><dt>必須条件</dt><dd>申込翌月末の23時59分までに回線の利用を開始し、その回線のRakuten Linkから対象の相手に10秒以上発信通話します。0570など一部の番号は対象外です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>1人1回。ほかのキャンペーンとは併用不可。データタイプ、料金の未払い、2020年4月8日以降に解約や譲渡などが累計3回線以上ある場合などは対象外です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式のキャンペーンページで楽天IDを使って先にエントリーし、同じ月に回線の申し込みと対象端末の購入を同時に行います。申し込みや購入の後からのエントリーは対象外です。</dd></div>
<div><dt>受取時期・方法</dt><dd>利用期限の月から2カ月後の末日頃に進呈が始まり、5カ月間に分けて付与されます。各回の有効期間は付与日を含む6カ月です。</dd></div>
<div><dt>申込期限</dt><dd>オンラインでは2026年9月12日21時から、終了日未定。エントリーと同じ月に回線申し込みと購入が必要です。</dd></div>
<div><dt>月額料金</dt><dd>楽天モバイルの通常の音声プランは割引前で3GBまで月1,078円、20GBまで2,178円、20GB超3,278円。U-NEXT付きの音声プランは割引前で月4,378円です。どちらも特典対象ですが、ポイント額と毎月の料金を分けて比べてください。国内通話無料はRakuten Link利用などの条件があります。</dd></div>
<div><dt>手数料</dt><dd>回線の契約事務手数料は累計4回線目まで0円、5回線目以降は1回線3,850円。買い替え超トクプログラムで端末を返す際の手数料は別に3,300円です。</dd></div>
<div><dt>注意点</dt><dd>12月に申し込む場合、利用開始と通話の期限は1月末です。特典の受け取りまで楽天会員を継続してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://network.mobile.rakuten.co.jp/campaign/iphone-upgrade/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://network.mobile.rakuten.co.jp/guide/commission/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://network.mobile.rakuten.co.jp/service/replacement-program/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-rakuten-mnp-2091-202610" data-campaign-id="rakuten-mnp-2091-202610" data-carrier="rakuten" data-audiences="mnp">
<summary><span class="campaign-company">楽天モバイル</span><span class="campaign-offer-title">紹介を使わない初回MNP：10,000ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>紹介者がいなくても、スマホをそのまま使って初めて楽天回線へMNPしたい人。通知ごとの受取を管理できる人。</dd></div>
<div><dt>特典</dt><dd>楽天ポイント合計10,000ポイント。現在は4,000・3,000・3,000ポイントの3回に分けて受け取ります。</dd></div>
<div><dt>対象者</dt><dd>楽天回線を初めて申し込み、楽天モバイルの通常の音声プラン、または動画配信サービスU-NEXT（ユーネクスト）が付いた音声プランへ他社からMNPする楽天会員。データ専用は対象外です。</dd></div>
<div><dt>必須条件</dt><dd>Webでは申込前にエントリーし、その同じ月に申し込み。申込翌月末23:59までに利用開始とRakuten Linkから10秒以上の発信を完了します。 Find X10の購入特典（1人1回）も同じ期限です。端末だけを後から買っても対象になりません。</dd></div>
<div><dt>対象外・併用条件</dt><dd>再契約、新しい番号での契約、データ専用、通常プランとU-NEXT付きプランの間の単なるプラン変更は、このMNP特典の対象外。新規番号特典・紹介特典と併用できません。端末企画は公式の併用可リストを確認してください。未納・不備・期限超過等も対象外です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式2091の企画へ申込前にエントリー。店舗申込はエントリー不要ですが、この記事ではWebの手順を示しています。</dd></div>
<div><dt>受取時期・方法</dt><dd>条件確認月の翌々月末頃から3回（4,000・3,000・3,000ポイント）。Rakuten Linkとメールの通知から毎回受取手続きが必要。各回の受取期限は通知の2カ月後月末、ポイント有効期限は通知の3カ月後月末です。 端末分の6,000ポイントは別に、条件確認月の翌々月末ごろから毎月2,000ポイントずつ3回に分けて付与されます。有効期間は各進呈日を含めて3カ月です。</dd></div>
<div><dt>申込期限</dt><dd>終了日未定。Webエントリーは申込と同月、開通・指定通話は申込翌月末まで。</dd></div>
<div><dt>月額料金</dt><dd>楽天モバイルの通常の音声プランは割引前で3GBまで月1,078円、20GBまで2,178円、20GB超3,278円。U-NEXT付きの音声プランは割引前で月4,378円です。どちらも特典対象ですが、ポイント額と毎月の料金を分けて比べてください。国内通話無料はRakuten Link利用などの条件があります。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は累計4回線目まで0円、同一名義で累計5回線目以降は3,850円。回線利用開始から1年以内の解約では、別途最大1,078円の解約事務手数料がかかる場合があります。</dd></div>
<div><dt>注意点</dt><dd>紹介リンクを使える人は紹介特典と比較してください。番号を引き継がず新しく作る人には、別の初回新規特典があります。 楽天の公式サイトかショップでOPPO Find X10を回線と同時に買うなら、端末特典（2006）を合わせて最大16,000ポイントです。端末代からは引かれません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://network.mobile.rakuten.co.jp/campaign/mnp/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://network.mobile.rakuten.co.jp/guide/commission/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/detail/" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://network.mobile.rakuten.co.jp/campaign/start-point/" rel="noopener noreferrer">公式の条件5</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-rakuten-bank-member-2660" data-campaign-id="rakuten-bank-member-2660" data-carrier="rakuten" data-audiences="mnp new">
<summary><span class="campaign-company">楽天モバイル</span><span class="campaign-offer-title">楽天銀行を使っている人の初回申込：銀行連携で3,000ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>楽天銀行と楽天会員の連携を済ませた人なら、専用ページとクーポンを確認して銀行分も受け取れます。番号を変えたい人も対象です。</dd></div>
<div><dt>特典</dt><dd>銀行連携分は楽天ポイント3,000ポイント。別の初回特典の条件も満たすと、乗り換えなら10,000ポイントを足して合計13,000ポイント、新しい番号なら9,000ポイントを足して合計12,000ポイントです。</dd></div>
<div><dt>対象者</dt><dd>楽天銀行の口座を持ち、楽天回線を初めて申し込む人。楽天モバイルの通常の音声プラン、または動画配信サービスのU-NEXTが付く音声プランが対象です。他社からの乗り換えと新しい番号での契約のどちらも、1人1回です。</dd></div>
<div><dt>必須条件</dt><dd>申込月の末日23:59までに、同じ楽天IDで楽天銀行のハッピープログラムへの登録（楽天会員リンク登録）を完了し、進呈まで連携を維持します。申込翌月末23:59までに開通し、通話アプリのRakuten Linkで対象番号へ10秒以上発信してください。0570などは対象外です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>再契約、プラン変更、データ専用、店舗での申込は対象外。紹介特典や対象Androidの特価企画（2178）とは併用できません。料金の未納や楽天会員の退会にも注意してください。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>銀行会員向けの公式ページからWebで申し込み、「受け取りとお支払い方法」でクーポンコード「RBNREG00000002」を確認します。本人確認でアプリを使ったらWebに戻り、時間切れなら専用ページからやり直してください。この経路では初回特典の別エントリーは不要ですが、銀行の登録は必要です。</dd></div>
<div><dt>受取時期・方法</dt><dd>銀行分は開通期限の月から3カ月後の月末ごろに進呈。有効期間は進呈日を含め6カ月です。初回特典は条件確認月の翌々月末ごろから、乗り換えは4,000・3,000・3,000の3回、新しい番号は2,000を4回と1,000を1回。毎回Rakuten Linkとメールの通知から2カ月後の月末までに受け取り、通知の3カ月後の月末までに使います。</dd></div>
<div><dt>申込期限</dt><dd>Web申込は2027年1月31日23:59まで。銀行の連携は申込月末、開通と通話は翌月末まで。</dd></div>
<div><dt>月額料金</dt><dd>楽天モバイルの通常の音声プランは割引前で3GBまで月1,078円、20GBまで2,178円、20GB超3,278円。U-NEXT付きの音声プランは割引前で月4,378円です。どちらも特典対象ですが、ポイント額と毎月の料金を分けて比べてください。国内通話無料はRakuten Link利用などの条件があります。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は累計4回線目まで0円、同一名義で累計5回線目以降は3,850円。回線利用開始から1年以内の解約では、別途最大1,078円の解約事務手数料がかかる場合があります。</dd></div>
<div><dt>注意点</dt><dd>初回特典は通常の乗り換え・新規番号の欄と同じものです。合計にもう一度足さないでください。銀行の登録には2〜3日かかるため、月末の申込では先に連携を済ませておくと安心です。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://network.mobile.rakuten.co.jp/campaign/bank-member-campaign/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://network.mobile.rakuten.co.jp/campaign/mnp/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://network.mobile.rakuten.co.jp/guide/commission/" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/detail/" rel="noopener noreferrer">公式の条件5</a> ／ <a href="https://network.mobile.rakuten.co.jp/campaign/start-point/" rel="noopener noreferrer">公式の条件6</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-rakuten-galaxy-3303-20261126" data-campaign-id="rakuten-galaxy-3303-20261126" data-carrier="rakuten" data-audiences="mnp">
<summary><span class="campaign-company">楽天モバイル</span><span class="campaign-offer-title">Galaxy Z Flip8・Fold8・Fold8 Ultra購入と初回乗り換え：最大28,000ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>対象の折りたたみGalaxyを購入予定で、楽天モバイルへ初めて番号を引き継ぐ人。今の端末を使うなら回線のみの特典で比較してください。</dd></div>
<div><dt>特典</dt><dd>対象のGalaxy Z 3機種では、機種分12,000（3303）＋対象Android購入分6,000（2006）＋初回乗り換え分10,000（2091）の条件をすべて満たすと、合計28,000楽天ポイント。S26シリーズの3303分は7,000ポイントで、支払い方法などで適用企画が異なります。</dd></div>
<div><dt>対象者</dt><dd>楽天モバイルへ初めて、他社から番号を引き継いで標準の音声プランまたはU-NEXT付きの音声プランを申し込み、同時に対象のGalaxyを買う楽天会員。最大額の対象はGalaxy Z Flip8／Z Fold8／Z Fold8 Ultraです。</dd></div>
<div><dt>必須条件</dt><dd>申込と対象端末購入を同時に済ませ、申込・購入の翌月末23:59までに開通し、申し込んだ回線で楽天の通話アプリ「Rakuten Link」から対象の相手に10秒以上発信します。後から楽天会員になる場合は、通話前に会員へ切り替えてください。</dd></div>
<div><dt>対象外・併用条件</dt><dd>新しい番号での契約、データ専用、楽天モバイルのプラン間変更、公式の販売経路以外の端末購入は対象外。3303と機種変更の3304、端末特価2178は併用できません。28,000には初回乗り換えの10,000が含まれます。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>Webは公式ページで楽天IDを使い、初回乗り換え分のエントリー後、同じ月に申込と購入。楽天モバイルショップでは初回乗り換え分のWebエントリーは不要です。各ポイントの併用条件を購入前に確認してください。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通・指定通話を確認された月の翌々月末ごろから3カ月に分割。Z 3機種の3303分は4,000ずつ3回、有効期限は付与日を含め3カ月。初回乗り換え分は受取通知後に各回の取得操作が必要で、有効期限も別です。</dd></div>
<div><dt>申込期限</dt><dd>Webは2027年1月8日8:59、店頭は1月7日の閉店までに申込・購入。開通と指定通話は申込・購入の翌月末23:59まで。</dd></div>
<div><dt>月額料金</dt><dd>標準の音声プランは割引前で月1,078円／2,178円／3,278円の段階制。U-NEXT付きの音声プランは通常月4,378円。いずれも端末代などは別です。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は累計4回線目まで0円、同一名義で累計5回線目以降は3,850円。端末の支払総額や、返却型の負担額と返却条件は申込時に確認してください。</dd></div>
<div><dt>注意点</dt><dd>11月26日確認の対象機種と条件を掲載しています。既存利用者の機種変更分は別企画です。対象機種を決めたうえで端末代と回線費用を比べ、受取手続きをそれぞれ確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://network.mobile.rakuten.co.jp/campaign/galaxy/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://network.mobile.rakuten.co.jp/campaign/mnp/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://network.mobile.rakuten.co.jp/campaign/start-point/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/detail/" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/unext/" rel="noopener noreferrer">公式の条件5</a> ／ <a href="https://network.mobile.rakuten.co.jp/information/news/service/3526/" rel="noopener noreferrer">公式の条件6</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-rakuten-galaxy-3304-20261126" data-campaign-id="rakuten-galaxy-3304-20261126" data-carrier="rakuten" data-audiences="">
<summary><span class="campaign-company">楽天モバイル</span><span class="campaign-offer-title">楽天モバイル利用中のGalaxy機種変更：7,000〜12,000ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>6月9日時点で対象の楽天回線を使っていて、回線はそのままにGalaxyへ買い替える人。買い替え機種と購入経路で特典額や手続きが変わります。</dd></div>
<div><dt>特典</dt><dd>対象のGalaxy S26／S26+／S26 Ultraは7,000楽天ポイント、Galaxy Z Flip8／Z Fold8／Z Fold8 Ultraは12,000楽天ポイント。端末のみ購入する機種変更の特典（3304）です。</dd></div>
<div><dt>対象者</dt><dd>2026年6月9日23:59時点で楽天モバイルの標準プラン（音声またはデータ専用）もしくはU-NEXT付きプランを利用していた楽天会員。期間内に対象端末を購入する人が対象です。</dd></div>
<div><dt>必須条件</dt><dd>対象端末を端末のみで購入します。楽天IDを使わずに回線を契約した人は端末購入の翌月末23:59までに楽天会員へ切り替えます。1人1回です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>初回乗り換え向けのGalaxy企画3303と、はがき限定の機種変更クーポン3194は併用不可。過去に対象の3303を適用された人、公式対象経路以外の購入、受取前の楽天会員退会、未払いなどは対象外。公式に併用可とある特典でも、各企画それぞれの条件を満たす必要があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>Webでは公式ページで楽天IDを使って購入前にエントリーし、同じ月のうちに楽天モバイル公式オンラインで購入。楽天モバイルショップで購入する場合はWebエントリー不要です。</dd></div>
<div><dt>受取時期・方法</dt><dd>全条件を確認した月の翌々月末ごろから3カ月に分割。7,000は2,000・2,000・3,000、12,000は4,000ずつ。各回とも付与日を含め3カ月で失効します。</dd></div>
<div><dt>申込期限</dt><dd>Webは2027年1月8日8:59までに購入。店頭は1月7日の閉店まで。在庫がなくなり次第、終了する場合があります。</dd></div>
<div><dt>月額料金</dt><dd>回線は現在の契約を継続。標準音声プランは割引前で月1,078円／2,178円／3,278円、データ専用も同じ段階基本料。U-NEXT付きは通常月4,378円です。</dd></div>
<div><dt>手数料</dt><dd>新しい回線の契約を伴わないため、回線の新規契約事務手数料は発生しません。端末代は別途かかります。分割・返却の条件は購入前に確認してください。</dd></div>
<div><dt>注意点</dt><dd>初回乗り換え向けの最大28,000ポイントとは適用条件が異なります。購入後にWebでエントリーしても対象外です。対象端末の支払総額とポイントの使い切り期限を確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://network.mobile.rakuten.co.jp/campaign/galaxy/#campaign-rule3304" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/detail/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/unext/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/data-type/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-rakuten-new-2142-202610" data-campaign-id="rakuten-new-2142-202610" data-carrier="rakuten" data-audiences="new">
<summary><span class="campaign-company">楽天モバイル</span><span class="campaign-offer-title">紹介を使わず新しい番号で初回契約：9,000ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>番号を新しく作りたい人で、申し込み前に家族・知人から紹介を受けられない場合。紹介を受けられる場合は、受取回数や有効期限も含めて12,000ポイントの紹介特典と比べてください。</dd></div>
<div><dt>特典</dt><dd>楽天の期間限定ポイントを2,000ポイントずつ4回と1,000ポイント1回、計9,000ポイント受け取れます。</dd></div>
<div><dt>対象者</dt><dd>初めて楽天回線を申し込む楽天会員が、新しい番号で楽天モバイルの通常の音声プラン、またはU-NEXT付きの音声プランを契約する場合。データ専用は対象外です。</dd></div>
<div><dt>必須条件</dt><dd>Webでは申込前に契約と同じ楽天IDでエントリーし、同じ月に申込。翌月末23:59までに利用開始と、申込回線でRakuten Linkから10秒以上の対象通話を済ませます。 Find X10の購入特典（1人1回）も同じ期限です。端末だけを後から買っても対象になりません。</dd></div>
<div><dt>対象外・併用条件</dt><dd>他社からの乗り換え、再契約、データ専用、旧楽天モバイルのドコモ・au回線からメンバーズステーション経由の移行は対象外。紹介特典や初回MNP特典は併用不可。端末企画は公式の併用可リストを確認してください。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>Webは公式ページの新規契約特典（2142）へ申込前にエントリー。楽天モバイルショップで新しい番号を申し込む場合はエントリー不要です。</dd></div>
<div><dt>受取時期・方法</dt><dd>利用開始と指定通話が確認された月の翌々月末ごろから5回（2,000ポイントを4回、最後に1,000ポイント）。Rakuten Linkとメールの通知から毎回手続きします。受取期限は各通知の2カ月後の月末、ポイント有効期限は各通知の3カ月後の月末です。 端末分の6,000ポイントは別に、条件確認月の翌々月末ごろから毎月2,000ポイントずつ3回に分けて付与されます。有効期間は各進呈日を含めて3カ月です。</dd></div>
<div><dt>申込期限</dt><dd>終了日未定。Webはエントリーと同月に申込。開通と指定通話は申込翌月末まで。</dd></div>
<div><dt>月額料金</dt><dd>楽天モバイルの通常の音声プランは割引前で3GBまで月1,078円、20GBまで2,178円、20GB超3,278円。U-NEXT付きの音声プランは割引前で月4,378円です。どちらも特典対象ですが、ポイント額と毎月の料金を分けて比べてください。国内通話無料はRakuten Link利用などの条件があります。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は累計4回線目まで0円、同一名義で累計5回線目以降は3,850円。回線利用開始から1年以内の解約では、別途最大1,078円の解約事務手数料がかかる場合があります。</dd></div>
<div><dt>注意点</dt><dd>9,000ポイントは2026年10月1日以降の対象申込分。旧楽天モバイルのドコモ・au回線からメンバーズステーション経由で移行する場合は、同年10月28日9時以降、対象外です。受取手続きが5回に分かれるので、通知を見落とさないようにしてください。 楽天の公式サイトかショップでOPPO Find X10を回線と同時に買うなら、端末特典（2006）を合わせて最大15,000ポイントです。端末代からは引かれません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://network.mobile.rakuten.co.jp/campaign/mnp/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://network.mobile.rakuten.co.jp/guide/commission/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/detail/" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://network.mobile.rakuten.co.jp/campaign/start-point/" rel="noopener noreferrer">公式の条件5</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-rakuten-referral-1784-202609" data-campaign-id="rakuten-referral-1784-202609" data-carrier="rakuten" data-audiences="mnp new">
<summary><span class="campaign-company">楽天モバイル</span><span class="campaign-offer-title">紹介を受けて初回契約：MNP13,000／新規12,000ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>申し込み前に家族・知人から紹介を受けられる初回利用者。番号を新しく作る場合も通常の初回特典と比べたい人。</dd></div>
<div><dt>特典</dt><dd>紹介される側はMNPで13,000ポイント、新しい番号の契約で12,000ポイント。広告の「2人合わせて」やU-NEXTの別条件分を、自分ひとりの特典として合算していません。</dd></div>
<div><dt>対象者</dt><dd>本人以外から紹介を受け、初めて楽天モバイルの通常の音声プランを新しい番号または他社からの乗り換え（MNP）で申し込む人。動画セットでも特典対象ですが、この記事の料金比較は通常プランです。</dd></div>
<div><dt>必須条件</dt><dd>申し込みより先に紹介URL・QRから、契約に使う楽天IDで紹介ログイン。ログイン月の翌々月末23:59までに申し込み・開通・Rakuten Linkの10秒以上発信を完了します。</dd></div>
<div><dt>対象外・併用条件</dt><dd>旧楽天モバイルのドコモ・au回線からのプラン移行、自分自身の紹介、申込後の紹介ログイン、再契約、データタイプ、未納・不備などは対象外。初回MNPの10,000ポイントや新規番号の9,000ポイントとは併用できません。 端末同時購入の特典は、公式の併用可リストに載るものに限ります。対象の端末特価などが優先適用される場合、紹介ポイントは付きません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>紹介者が公式ページから送った紹介URLを開くか、紹介者の画面で「読み取り用QRコードを表示」を選んでもらい、コードを読み取ります。メールで届いた場合は「キャンペーンに参加する」を開きます。申し込みに使う楽天IDで先に紹介ログインを済ませてから、Webまたは店舗で申し込んでください。</dd></div>
<div><dt>受取時期・方法</dt><dd>紹介ログイン月の4カ月後から3カ月。MNPは5,000・4,000・4,000、新規は4,000ずつ。ポイント有効期間は進呈日を含め6カ月。</dd></div>
<div><dt>申込期限</dt><dd>終了日未定。紹介ログイン後の申込・開通・通話は翌々月末まで。</dd></div>
<div><dt>月額料金</dt><dd>楽天モバイルの通常の音声プラン（動画セット・データ専用を除く）は割引前で3GBまで月1,078円、20GBまで2,178円、20GB超3,278円。国内通話無料はRakuten Link利用などの条件あり。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は累計4回線目まで0円、同一名義で累計5回線目以降は3,850円。回線利用開始から1年以内の解約では、別途最大1,078円の解約事務手数料がかかる場合があります。</dd></div>
<div><dt>注意点</dt><dd>MNP13,000と新規12,000の区別、紹介を受ける順番を確認。紹介する側の特典を自分の還元額に含めず、U-NEXTへの有料加入も前提にしていません。紹介者も、紹介ログイン時点または同じ月のうちに公式指定の楽天回線を契約している必要があります。 iPhoneの一括・24回払い割引2169は、今回確認した併用可リストにはありません。同リストに載る乗り換え向け割引2568などと、企画番号まで区別してください。買い替えプログラムの特価にも併用できるもの・優先適用されるものがあるため、公式の企画番号まで確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://network.mobile.rakuten.co.jp/campaign/referral/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://network.mobile.rakuten.co.jp/guide/commission/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-rakuten-return-2207" data-campaign-id="rakuten-return-2207" data-carrier="rakuten" data-audiences="mnp return">
<summary><span class="campaign-company">楽天モバイル</span><span class="campaign-offer-title">以前使っていた人が他社から戻ると2,162ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>以前使っていた楽天モバイルへ、いま使っている他社の番号をそのまま持ち帰りたい人。</dd></div>
<div><dt>特典</dt><dd>楽天の期間限定ポイントを1,081ポイントずつ2回、合計2,162ポイント受け取れます。</dd></div>
<div><dt>対象者</dt><dd>以前に楽天モバイルを契約していた楽天会員で、解約から2カ月を超え、現在の他社の電話番号を引き継いで、楽天モバイルの通常の音声プランまたはU-NEXT付きプランに申し込む人。</dd></div>
<div><dt>必須条件</dt><dd>申込の翌月末23:59までに開通し、対象回線のRakuten Linkから10秒以上発信。0570などの対象外番号を除きます。楽天IDなしで申し込んだ場合は、期限までに楽天会員へ切り替えてから指定通話を済ませます。</dd></div>
<div><dt>対象外・併用条件</dt><dd>新しい番号での申込、データ専用、プラン変更、未納は対象外。初回特典とは併用できません。再契約向けの特典2129を適用済み・適用予定の人も対象外です。公式の併用可リストには対象Android端末の特典2006が記載されています。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>Webは公式特典ページのボタンから申し込み、本人確認でアプリに移動したらWebに戻ってクーポン表示を確認。店頭は手続き開始時に本人が公式ページ記載のコードを入力します。</dd></div>
<div><dt>受取時期・方法</dt><dd>申込から数カ月後に月末ごろの進呈が始まり、2カ月に分けて受け取ります。公式例では3月申込・4月末までに条件達成で7月末と8月末ごろ。各回の有効期間は付与日を含め6カ月です。</dd></div>
<div><dt>申込期限</dt><dd>申込の終了日は未定。開通・指定通話は申込翌月末23:59まで。</dd></div>
<div><dt>月額料金</dt><dd>通常の音声プランは割引前で3GBまで月1,078円、20GBまで2,178円、20GB超3,278円。U-NEXT付きプランは割引前で月4,378円。通話料などは別途かかる場合があります。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は累計4回線目まで0円、5回線目から1回線3,850円。解約済み回線も数えます。開通から1年以内の解約手数料は通常プランで最大1,078円、U-NEXT付きは1,100円です。</dd></div>
<div><dt>注意点</dt><dd>一人1回線・1回限り。月額料金は請求され、ポイントは後日付与です。初回の店頭・銀行連携の2万ポイントは再契約には適用されません。 公式の移行に関する旧文言は削除されていますが、今回も他社から番号を引き継ぐMNPの条件は必要です。新しい番号やプラン変更を対象に含めません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://network.mobile.rakuten.co.jp/campaign/tadaima/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/detail/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://network.mobile.rakuten.co.jp/guide/commission/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-uq-sim-debut-20260917" data-campaign-id="uq-sim-debut-20260917" data-carrier="uq" data-audiences="mnp">
<summary><span class="campaign-company">UQ mobile</span><span class="campaign-offer-title">オンラインのSIMのみMNP：au PAY残高20,000円相当</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>au回線の使い勝手を重視し、35GB前後や店舗での相談も必要な人。オンラインの契約とau PAYの利用設定ができるMNP利用者。</dd></div>
<div><dt>特典</dt><dd>au PAY残高20,000円相当（不課税）。商品購入や抽選の最大額を合算していません。</dd></div>
<div><dt>対象者</dt><dd>au、povo1.0、povo2.0以外から、UQ mobileオンラインショップでSIMカードまたはeSIMのみを契約する個人。今の電話番号を引き継ぐことが条件です。</dd></div>
<div><dt>必須条件</dt><dd>注文時にコミコミプランバリューまたはトクトクプラン2と増量オプションⅡへ同時加入。申込翌月末までに開通し、還元時点までに回線のau ID・au PAYアプリを設定してください。</dd></div>
<div><dt>対象外・併用条件</dt><dd>新規番号、au・povo1.0・povo2.0からの移行、法人、増量オプション未加入、Amazonエントリーコード、キャンセル等は対象外。過去の同種還元歴・au ID変更等でも対象外の場合があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>UQ mobile公式オンラインショップから、対象プランと増量オプションⅡを選択。店頭の条件とは分けて確認してください。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通の翌月下旬以降に、契約回線のau IDに紐づくau PAY残高へ還元。コード引換ではなく、事前の利用設定が必要です。</dd></div>
<div><dt>申込期限</dt><dd>終了日未定。20,000円への増額は2026年9月17日から。</dd></div>
<div><dt>月額料金</dt><dd>割引前：コミコミプランバリュー35GB・10分国内通話付き月3,828円、トクトクプラン2は5GB超～30GBで月4,048円。増量オプションⅡは月550円、別企画で適用月から7カ月無料、以後自動課金。セット割・おトク割は別条件です。</dd></div>
<div><dt>手数料</dt><dd>オンラインの契約事務手数料3,850円。通話超過・SMS等は別料金。 別枠の事務手数料企画はクーポン入力などを満たすと後日の請求から相当額が減算されます。</dd></div>
<div><dt>注意点</dt><dd>増量オプションⅡへの同時加入が必須です。無料期間後の550円を含めて比較し、各種割引にも対象条件があります。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://shop.uqmobile.jp/shop/cashback/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.uqwimax.jp/mobile/plan/komikomi-pv/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.uqwimax.jp/mobile/plan/tokutoku2/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-uq-mnp-otokuwari-20261204" data-campaign-id="uq-mnp-otokuwari-20261204" data-carrier="uq" data-audiences="mnp">
<summary><span class="campaign-company">UQ mobile</span><span class="campaign-offer-title">MNPおトク割：iPhone 17e 256GBの端末代44,000円引き</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>iPhone 17eの256GBを買い、対象UQプランと増量オプションを使う予定がある人。</dd></div>
<div><dt>特典</dt><dd>iPhone 17e 256GBの端末代を44,000円引き。UQ mobileオンラインショップの対象条件で一括88,800円です。</dd></div>
<div><dt>対象者</dt><dd>対象の他社から電話番号を引き継いでUQ mobileに乗り換え、iPhone 17e 256GBを同時購入する人。</dd></div>
<div><dt>必須条件</dt><dd>コミコミプランバリューかトクトクプラン2と増量オプションⅡ（月550円）に新たに加入し、対象期間中に注文を確定・完了します。</dd></div>
<div><dt>対象外・併用条件</dt><dd>オンラインではau・povo1.0・povo2.0からの移行、法人契約は対象外。沖縄セルラー契約にはオンライン注文を除く移行元の例外があります。沖縄県内のau／UQ mobile取扱店、Apple Storeでの購入は対象外です。他のKDDI施策と併用できない場合があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>UQ mobile公式オンラインショップなど対象の購入先で、他社MNPとiPhone 17e 256GBを同時に申し込みます。</dd></div>
<div><dt>受取時期・方法</dt><dd>端末の購入時に機種代金にだけ使えるポイントを値引きに充当します。割引は機種代金までで、後日受け取るポイントはありません。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月4日開始、終了日未定。対象端末は在庫限り。</dd></div>
<div><dt>月額料金</dt><dd>割引前の月額はコミコミプランバリュー3,828円、トクトクプラン2は4,048円。増量オプションⅡは月550円で、無料期間や回線料金の割引は別の適用条件です。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料はUQ mobileオンラインショップで3,850円、店頭は通常4,950円。回線料や返却の費用は端末価格と別です。</dd></div>
<div><dt>注意点</dt><dd>同じiPhone 17eでも512GBはこの割引の対象機種一覧にありません。一括価格と端末返却が条件の価格は分けて比較してください。 返却で購入する場合は12月10日受付開始のスマホトクするプログラム＋ for UQ mobileを確認してください。12月11日の公式案内では特典利用料が設定された機種はなく、故障時利用料は返却時の査定条件によります。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.uqwimax.jp/mobile/cp/mnpotoku2612/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://shop.uqmobile.jp/detail/iphone17e/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.uqwimax.jp/mobile/plan/komikomi-pv/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.uqwimax.jp/mobile/plan/tokutoku2/" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.uqwimax.jp/mobile/flow/mnp/" rel="noopener noreferrer">公式の条件5</a> ／ <a href="https://www.uqwimax.jp/mobile/plan/discount/tokusuru-program-plus/" rel="noopener noreferrer">公式の条件6</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-uq-iphone-trade-in-20261217" data-campaign-id="uq-iphone-trade-in-20261217" data-carrier="uq" data-audiences="mnp">
<summary><span class="campaign-company">UQ mobile</span><span class="campaign-offer-title">iPhoneの下取り増額：iPhone 15 Proの例では通常より19,800円上乗せ</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>手元のiPhoneを手放す人向け。返却プログラムに入っているなら、返却で支払いが不要になる金額と、査定後に受け取れる金額を先に比べてください。</dd></div>
<div><dt>特典</dt><dd>iPhone 15 Pro（128GB）を機種変更で下取りに出す例では、査定がAなら83,600円相当、Bなら80,300円相当、Cなら77,000円相当。いずれも19,800円の増額分を含みます。</dd></div>
<div><dt>対象者</dt><dd>UQ mobileで機種変更する人、auから番号を移す人、他社から乗り換える人。povo2.0からの乗り換えも対象です。新しい番号を取るだけでは対象になりません。</dd></div>
<div><dt>必須条件</dt><dd>対象のiPhoneを下取りに出し、UQスマホを購入。機種変更や番号移行では、原則として登録済みの購入機種を30カ月目以上利用していることが条件です。過去の乗り換え時に持ち込んだ機種は利用期間を問いません。</dd></div>
<div><dt>対象外・併用条件</dt><dd>画面割れ、指が引っ掛かる傷、故障、水濡れなどは増額の対象外。Dランクや下取り不可の場合も、この表の金額は適用されません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>対象店または公式オンラインショップで購入時に下取りを申し込みます。オンラインは郵送のみ。回収キットが届いてから8日以内に返送してください。</dd></div>
<div><dt>受取時期・方法</dt><dd>個人の場合、店頭で購入と同時に下取りをすると、機種変更はPontaポイント、乗り換え・番号移行は購入代金を上限に端末代から還元。郵送は下取り完了後にPontaポイントで受け取り、SMSで通知されます。通常ポイントの期限は原則、最後にためる・使う操作をした日から1年です。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月17日改定。終了日未公表。オンラインは審査後の登録完了時点の条件が適用されます。</dd></div>
<div><dt>月額料金</dt><dd>月額の一例はコミコミプランバリューの割引前3,828円。下取りは通信料の割引ではありません。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料はオンライン3,850円、店頭は通常4,950円。購入する機種の代金は別です。</dd></div>
<div><dt>注意点</dt><dd>郵送では今回の購入代金から直接引けません。検品完了前に回線を解約するとポイントは付きません。スマホトクするプログラム（＋を含む）で買った端末を下取りに出すと、返却特典は使えず、残った分割代金の支払いは続きます。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.uqwimax.jp/mobile/cp/25summer_trade-in/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.uqwimax.jp/mobile/plan/discount/shitadori/yusou/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.uqwimax.jp/mobile/plan/komikomi-pv/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.uqwimax.jp/mobile/flow/mnp/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-uq-fee-coupon-20261120" data-campaign-id="uq-fee-coupon-20261120" data-carrier="uq" data-audiences="mnp">
<summary><span class="campaign-company">UQ mobile</span><span class="campaign-offer-title">SIMのみ乗り換え：事務手数料相当を後日の請求から減算</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>今のスマホのままUQへSIMだけ乗り換える人。au・povoからなら請求減算、対象の他社からならSIMデビューとの併用を検討できます。</dd></div>
<div><dt>特典</dt><dd>契約事務手数料3,850円相当を、後日の請求額から減算して返します。現金・au PAY残高の付与ではありません。別枠のSIMデビュー20,000円相当と両方の条件を満たす他社MNPでは実質合計23,850円相当です。</dd></div>
<div><dt>対象者</dt><dd>UQ mobileオンラインショップで、今の番号を引き継いでSIMカードまたはeSIMだけを契約する個人。au・povo1.0・povo2.0からの乗り換えも対象です。</dd></div>
<div><dt>必須条件</dt><dd>申込時に公式クーポン「3MP155」を入力し、申込翌月末までに開通。申込完了後のクーポン追加・変更はできません。20,000円相当のSIMデビューも受ける場合は、別途対象プラン・増量オプションⅡなど全条件を満たします。</dd></div>
<div><dt>対象外・併用条件</dt><dd>新規番号、法人、店頭などオンラインショップ以外、Amazonエントリーコード、キャンセル・期間外の注文確定などは対象外です。他のキャンペーンや個別の事情ですでに事務手数料が減額されている場合も対象外です。他のクーポン施策とは併用できません。解約後の復権・再利用や譲渡・承継なども対象外になる場合があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>UQ mobileオンラインショップでSIMのみを選び、申込中のクーポン番号欄に公式ページの6桁コードを入力して完了します。</dd></div>
<div><dt>受取時期・方法</dt><dd>利用開始1カ月後の請求で事務手数料をいったん支払い、利用開始2カ月後の請求額から相当額を差し引いて返します。契約・請求状況により減算方法が異なり、開始が遅れる場合があります。</dd></div>
<div><dt>申込期限</dt><dd>2026年11月20日から終了日未定。申込翌月末までに開通。</dd></div>
<div><dt>月額料金</dt><dd>割引前：コミコミプランバリュー35GB・10分国内通話付き月3,828円、トクトクプラン2は5GB超～30GBで月4,048円。増量オプションⅡは月550円、別企画で適用月から7カ月無料、以後自動課金。セット割・おトク割は別条件です。</dd></div>
<div><dt>手数料</dt><dd>契約時の事務手数料3,850円は請求され、後日の請求から相当額が減算されます。消費税計算により実際の減算額が3,850円と異なる場合があります。通話・SMS等は別料金です。</dd></div>
<div><dt>注意点</dt><dd>au・povo1.0・povo2.0から移る場合、条件を満たすと手数料相当の3,850円が後日の請求から引かれます。SIMデビューのau PAY残高20,000円相当は受け取れません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://shop.uqmobile.jp/shop/administration_fee/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://shop.uqmobile.jp/shop/cashback/" rel="noopener noreferrer">公式の条件2</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-ymobile-sim-5-20261218" data-campaign-id="ymobile-sim-5-20261218" data-carrier="ymobile" data-audiences="mnp new">
<summary><span class="campaign-company">Y!mobile</span><span class="campaign-offer-title">ワイモバイルのSIM乗り換えはSも15,000ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>月5GBで足りる人は、ポイントのためにMを選ぶ必要はありません。SとMの基本料の差は割引前で月1,100円です。</dd></div>
<div><dt>特典</dt><dd>他社からの乗り換えはS・M・LともにPayPayポイント15,000円相当。新しい番号はM・Lで5,000円相当、使用者が5〜18歳で対象なら計10,000円相当です。新規のSには付きません。</dd></div>
<div><dt>対象者</dt><dd>公式オンラインストアでSIM・eSIMのみをシンプル3 S/M/Lで契約し、同時にデータ増量オプションへ加入する個人。</dd></div>
<div><dt>必須条件</dt><dd>申込と同時にデータ増量オプションへ加入し、契約後に開通。開通月の翌々月末までにPayPayポイントコードをチャージします。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ソフトバンク・LINEMO・LINEモバイルのソフトバンク回線および同回線MVNOからの移行、過去にワイモバイルオンラインストアのPayPayポイント特典を受けた人、未納・キャンセルなどは対象外。同一名義かつ同一使用者は1回線のみ。一部の特典・割引と併用できません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>SIM専用ページでプランとデータ増量オプションを同時に選びます。子ども向けの増額には使用者登録が必要です。契約中の人が専用ページからM・Lでもう1回線を新規契約する場合は、増額込みで計15,000円相当です。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通月の翌々月初頃、SMS等でコード送付。同月末までにPayPayへチャージし、期限超過時は再発行されません。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月18日10:00〜2027年1月12日14:59の申し込みが対象です。</dd></div>
<div><dt>月額料金</dt><dd>割引前：S5GB月3,278円、M30GB月4,378円、L35GB月5,478円。データ増量オプションは月550円。初めて加入する個人向けの6カ月無料の適用条件と、無料期間後の料金を確認してください。</dd></div>
<div><dt>手数料</dt><dd>対象の新規契約・乗り換えは下記の手数料無料の条件を満たすと、オンライン契約事務手数料3,850円がかかりません。</dd></div>
<div><dt>注意点</dt><dd>追加回線と子ども向けの金額はそれぞれ増額後の合計です。両方を足していません。PayPayポイントは出金・譲渡できません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.ymobile.jp/store/sp/sim/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.ymobile.jp/sp/price_info_2026/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.ymobile.jp/plan/commission/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.ymobile.jp/plan/option/datazoryo/" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.ymobile.jp/store/sp/special_sale/" rel="noopener noreferrer">公式の条件5</a> ／ <a href="https://www.ymobile.jp/store/sp/tsuika/" rel="noopener noreferrer">公式の条件6</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-ymobile-online-fee-20261218" data-campaign-id="ymobile-online-fee-20261218" data-carrier="ymobile" data-audiences="mnp new">
<summary><span class="campaign-company">Y!mobile</span><span class="campaign-offer-title">ワイモバイルのオンライン契約事務手数料が無料</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>スマホと回線を一緒に買う人や、データ増量を付けずに初期費用を抑えたい人向けです。</dd></div>
<div><dt>特典</dt><dd>通常3,850円の事務手数料がかかりません。端末購入の有無を問わず、ソフトバンク・LINEMOからの番号移行も対象です。</dd></div>
<div><dt>対象者</dt><dd>公式オンラインストアでシンプル3 S・M・Lを新規契約する人。他社からの乗り換えと番号移行を含みます。</dd></div>
<div><dt>必須条件</dt><dd>対象期間中に申し込み、開通してください。初回請求額が確定するまで、申し込んだ本人の名義で回線を維持します。</dd></div>
<div><dt>対象外・併用条件</dt><dd>店頭での契約やプラン変更は対象外。申込のキャンセル、初回請求額の確定前の解約・譲渡・承継なども対象外です。他の施策と併用できない場合があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>別途エントリーは不要。公式オンラインストアで申し込みます。</dd></div>
<div><dt>受取時期・方法</dt><dd>契約時の手数料を免除するため、後日のポイント受け取りやコード入力はありません。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月18日10:00〜2027年1月12日14:59の申し込みが対象です。</dd></div>
<div><dt>月額料金</dt><dd>割引前の基本料はSが月3,278円、Mが月4,378円、Lが月5,478円。手数料無料にデータ増量オプションは不要です。</dd></div>
<div><dt>手数料</dt><dd>対象のオンライン新規契約は3,850円から0円。機種変更の個別特典は別です。</dd></div>
<div><dt>注意点</dt><dd>ソフトバンクやLINEMOから移る場合、手数料は無料でもSIMの乗り換えポイントは付きません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.ymobile.jp/store/sp/special_sale/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.ymobile.jp/sp/price_info_2026/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.ymobile.jp/plan/commission/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-au-sim-debut-20260917" data-campaign-id="au-sim-debut-20260917" data-carrier="au" data-audiences="mnp new">
<summary><span class="campaign-company">au</span><span class="campaign-offer-title">au Online Shop SIMデビュー：MNP20,000円相当</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>auの大容量回線や付帯サービスを必要とし、オンライン契約とau PAYの設定ができる人。還元だけのために高いプランを選ぶ人には向きません。</dd></div>
<div><dt>特典</dt><dd>他社MNPはau PAY残高20,000円相当。新しい番号は原則10,000円相当、使用者5～12歳なら20,000円相当。</dd></div>
<div><dt>対象者</dt><dd>au Online ShopでSIMカードまたはeSIMのみを契約する個人。MNPはUQ mobile・povo1.0・povo2.0以外からの乗り換え。</dd></div>
<div><dt>必須条件</dt><dd>注文月を1カ月目として2カ月目末までに開通。還元までに契約回線のau IDとau PAYアプリを取得し、利用設定を完了してください。対象料金プランへの加入が必要です。 au PAYが使える端末（iOS 16.0以上またはAndroid 7.0以上など）と、au PAYのコード支払い・ネット支払い特約への同意が必要です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>スマホミニプラン＋、タブレット、au Starlink Direct専用プラン＋、ウォッチナンバー専用SIM、法人、キャンセル等は対象外。過去のau Online Shop還元歴、au ID統合・分離等で対象外の場合があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>au Online ShopでSIMのみを申し込み、対象料金プランを選択。年齢区分は注文完了時点の使用者年齢で判定されます。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通完了の翌月下旬以降にau PAY残高へ還元。契約した回線のau ID・アプリの設定が必要。</dd></div>
<div><dt>申込期限</dt><dd>終了日未定。MNP20,000円への増額は2026年9月17日から。</dd></div>
<div><dt>月額料金</dt><dd>対象例のauバリューリンクプランは、割引前で月8,008円。家族・光回線・カードの割引は別条件で、通話料・端末代等も別途。対象外の低容量プランへ入ると、この特典は受け取れません。</dd></div>
<div><dt>手数料</dt><dd>au Online Shopの契約事務手数料3,850円。</dd></div>
<div><dt>注意点</dt><dd>MNP20,000円相当、新規は通常10,000円相当・5〜12歳は20,000円相当です。9/17の増額お知らせが一覧から消えても、現在の特典表の金額は同じです。高額な月額を含め、長期の総費用で判断してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.au.com/mobile/campaign/ols-sim-2010/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.au.com/pr/newplan/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.au.com/mobile/information/contract/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-au-mnp-otokuwari-20261204" data-campaign-id="au-mnp-otokuwari-20261204" data-carrier="au" data-audiences="mnp">
<summary><span class="campaign-company">au</span><span class="campaign-offer-title">MNPおトク割：iPhone 17e／17の256GBを端末値引き</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>iPhone 17eまたは17の256GBを買う予定があり、端末代とauの月額料金を一緒に比較して決めたい人。</dd></div>
<div><dt>特典</dt><dd>iPhone 17e 256GBは44,000円、iPhone 17 256GBは39,600円の端末値引きです。</dd></div>
<div><dt>対象者</dt><dd>対象の他社から電話番号を引き継いでauへ乗り換え、対象のiPhone 256GBを同時購入する人。au Online Shopで注文を完了する場合はpovo2.0からも対象です。</dd></div>
<div><dt>必須条件</dt><dd>対象期間中に他社MNPと対象機種の購入を完了。スマホミニプラン＋は対象外です。オンライン注文は注文内容の確定・完了が必要です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>au Online ShopではUQ mobile・povo1.0からの移行はこの特典の対象外、povo2.0からは対象です。沖縄セルラー契約には移行元の例外があります。KDDIのほかの施策と併用できない場合があります。 オンラインでの法人契約、沖縄県内のau／UQ mobile取扱店、Apple Storeでの購入は対象外です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>au Online Shopまたは対象取扱店で、他社からの乗り換えと対象機種を選択。新しい番号での契約や端末だけの購入は対象外です。</dd></div>
<div><dt>受取時期・方法</dt><dd>端末の購入時に機種代金にだけ使えるポイントを値引きに充当します。割引は機種代金までで、後日受け取るポイントはありません。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月4日開始、終了日未定。対象端末は在庫限り。</dd></div>
<div><dt>月額料金</dt><dd>対象プランの例としてauバリューリンクプランは割引前月8,008円。回線料は端末の値引きとは別です。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料はau Online Shopで3,850円、店頭は通常4,950円。返却型プログラムに伴う費用は別条件です。</dd></div>
<div><dt>注意点</dt><dd>同じ機種・容量のUQ mobileからの番号移行には、別のau Online Shop お得割の条件があります。両方を足して計算しないでください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.au.com/mobile/campaign/mnpotoku2612/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.au.com/mobile/charge/smartphone/plan/auvaluelink/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.au.com/mobile/information/contract/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-au-iphone-trade-in-20261217" data-campaign-id="au-iphone-trade-in-20261217" data-carrier="au" data-audiences="mnp">
<summary><span class="campaign-company">au</span><span class="campaign-offer-title">iPhoneの下取り増額：iPhone 15 Proの例では通常より19,800円上乗せ</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>手元のiPhoneを手放す人向け。返却プログラムに入っているなら、返却で支払いが不要になる金額と、査定後に受け取れる金額を先に比べてください。</dd></div>
<div><dt>特典</dt><dd>iPhone 15 Pro（128GB）を機種変更で下取りに出す例では、査定がAなら83,600円相当、Bなら80,300円相当、Cなら77,000円相当。いずれも19,800円の増額分を含みます。</dd></div>
<div><dt>対象者</dt><dd>auで機種変更する人、UQ mobileから番号を移す人、他社から乗り換える人。povo2.0からの乗り換えも対象です。新しい番号を取るだけでは対象になりません。</dd></div>
<div><dt>必須条件</dt><dd>対象のiPhoneを下取りに出し、auスマホ・auケータイなど対象機種を購入。機種変更や番号移行では、原則として登録済みの購入機種を30カ月目以上利用していることが条件です。過去の乗り換え時に持ち込んだ機種は利用期間を問いません。</dd></div>
<div><dt>対象外・併用条件</dt><dd>画面割れ、指が引っ掛かる傷、故障、水濡れなどは増額の対象外。Dランクや下取り不可の場合も、この表の金額は適用されません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>対象店または公式オンラインショップで購入時に下取りを申し込みます。オンラインは郵送のみ。回収キットが届いてから8日以内に返送してください。</dd></div>
<div><dt>受取時期・方法</dt><dd>個人の場合、店頭で購入と同時に下取りをすると、機種変更はPontaポイント、乗り換え・番号移行は購入代金を上限に端末代から還元。郵送は下取り完了後にPontaポイントで受け取り、SMSで通知されます。通常ポイントの期限は原則、最後にためる・使う操作をした日から1年です。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月17日改定。終了日未公表。オンラインは審査後の登録完了時点の条件が適用されます。</dd></div>
<div><dt>月額料金</dt><dd>月額の一例はauバリューリンクプランの割引前8,008円。下取りは通信料の割引ではありません。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料はオンライン3,850円、店頭は通常4,950円。購入する機種の代金は別です。</dd></div>
<div><dt>注意点</dt><dd>公式の査定表で、下取りできない端末や増額の対象外になる傷を先に確認してください。郵送では今回の購入代金から直接引けません。検品完了前に回線を解約するとポイントは付きません。スマホトクするプログラム（＋を含む）で買った端末を下取りに出すと、返却特典は使えず、残った分割代金の支払いは続きます。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.au.com/mobile/campaign/25summer_trade-in/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.au.com/mobile/trade-in/yusou/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.au.com/mobile/charge/smartphone/plan/auvaluelink/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.au.com/mobile/information/contract/" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.au.com/support/faq/details/00/0000/000001/pg00000198/" rel="noopener noreferrer">公式の条件5</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-softbank-sim-paypay-202606" data-campaign-id="softbank-sim-paypay-202606" data-carrier="softbank" data-audiences="mnp new">
<summary><span class="campaign-company">ソフトバンク</span><span class="campaign-offer-title">専用ページのSIMのみ契約：PayPay12,000ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>ソフトバンクの大容量回線を必要とし、PayPayを利用する人。特典のためだけに月額の高いプランへ移ることは勧めません。</dd></div>
<div><dt>特典</dt><dd>条件を満たすとPayPayポイント12,000円相当を一括付与。MNPまたは新しい番号の契約が対象。</dd></div>
<div><dt>対象者</dt><dd>専用ページからSIMのみを個人名義で契約し、ペイトク2またはテイガク無制限へ加入する人。</dd></div>
<div><dt>必須条件</dt><dd>開通後90日以内に、今回の契約電話番号とPayPayアカウントを連携。使用者に過去の同キャンペーン適用歴がないこと。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ワイモバイル・LINEMO・LINEモバイル・ソフトバンク回線MVNOからの移行、専用ページ以外の申込、法人、対象プラン以外は対象外。LINEヤフー限定割引クーポンとは併用不可。その他も併用できない場合があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>必ず公式の「SIMのみ契約限定！PayPayポイントプレゼント」専用ページから申し込み、申込画面の企画名を確認してください。</dd></div>
<div><dt>受取時期・方法</dt><dd>電話番号とPayPayアカウントを連携した日から1週間以内を目途に一括付与。連携が90日を超えると特典は失効。契約内容等で付与時期が前後する場合があります。</dd></div>
<div><dt>申込期限</dt><dd>終了日未定。開通後90日以内のPayPay連携が必須。</dd></div>
<div><dt>月額料金</dt><dd>割引前：テイガク無制限は月8,008円、ペイトク2は月10,538円。家族・光回線・カードや買い物還元を使った実質額を、無条件の基本料金として比較しません。</dd></div>
<div><dt>手数料</dt><dd>オンラインの新規・MNP契約事務手数料3,850円。</dd></div>
<div><dt>注意点</dt><dd>ポイントは出金・譲渡不可。PayPayの利用設定が必要です。無制限プランにも速度制御等があるため、月額と生活圏での使い勝手が合うかを先に確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.softbank.jp/mobile/special/sim-paypay-point/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.softbank.jp/mobile/set/common/pdf/special/sim-paypay-point/paypay-points.pdf" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.softbank.jp/mobile/price_plan/data/teigaku-museigen/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.softbank.jp/shop/support/necessary/fee/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-iijmio-gigaplan-half-20261105" data-campaign-id="iijmio-gigaplan-half-20261105" data-carrier="iijmio" data-audiences="mnp new">
<summary><span class="campaign-company">IIJmio</span><span class="campaign-offer-title">ギガプラン半額｜15GBなら月800円・最大20GB</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>スマホをそのまま使い、月15GB前後の通信費を抑えたい人。割引と増量が終わっても15GBで足りるか、通常月額1,600円で納得できるかを先に確認してください。</dd></div>
<div><dt>特典</dt><dd>音声5・10・15・25・35GBの月額基本料を最大3カ月割引。15GBを選ぶと同期間に最大5GB増量され、満額適用の月は月800円で20GB使えます。</dd></div>
<div><dt>対象者</dt><dd>新しい番号での契約、または他社からの乗り換え（MNP）で、対象の音声SIMカード・音声eSIMを新たに申し込む人。</dd></div>
<div><dt>必須条件</dt><dd>受付期間中に対象の音声回線と容量を選んで申し込み、回線の利用を開始します。割引を受け終わる月まで回線と容量を維持してください。</dd></div>
<div><dt>対象外・併用条件</dt><dd>2GB・45GB・55GB、データ専用・SMS用のSIM、JALモバイル・BIC SIM経由は対象外。対象容量同士でも途中で変更すると割引終了。15GBの増量は月額割引と併用でき、通話定額の無料特典には同時申込など別条件があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>IIJmio公式の特典ページから音声SIMまたは音声eSIMを選んで申込。半額・増量は対象回線の申込と開通が条件で、別途ポイントを受け取る手続きはありません。</dd></div>
<div><dt>受取時期・方法</dt><dd>利用開始月を含む最大3カ月の請求に反映。初月は基本料と増量分が日割りで、請求額を超えた割引分の翌月繰り越しはありません。</dd></div>
<div><dt>申込期限</dt><dd>5GBプランの月額割引は2027年1月20日までの申し込みが対象です。10・15・25・35GBの月額割引と15GBの増量は終了日未定です。</dd></div>
<div><dt>月額料金</dt><dd>満額適用月の基本料は5GB 475円、10GB 700円、15GB 800円、25GB 1,000円、35GB 1,200円。割引終了後はそれぞれ950円、1,400円、1,600円、2,000円、2,400円。すべて税込、通話料やオプションは別です。</dd></div>
<div><dt>手数料</dt><dd>公式Webの新規申込は11月30日まで初期費用3,300円、12月1日以降の申込は3,850円。音声SIMカードの発行料はタイプD 433.4円・タイプA 446.6円、音声eSIMはタイプD 433.4円・タイプA 220円です。</dd></div>
<div><dt>注意点</dt><dd>1月20日の期限は5GBプランの割引に限ります。15GBに5GBを足して20GBになる増量は別の特典です。初月の増量分は日割りで、増量終了後は15GBに戻ります。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.iijmio.jp/campaign/mio.html?cptype=simcp" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.iijmio.jp/info/iij/1793256547.html" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.iijmio.jp/hdc/spec/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.iijmio.jp/info/iij/1787640597.html" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-mineo-oppo-gift-20261102" data-campaign-id="mineo-oppo-gift-20261102" data-carrier="mineo" data-audiences="mnp new return">
<summary><span class="campaign-company">mineo</span><span class="campaign-offer-title">OPPO Reno15 A・Reno16 5Gの購入で電子マネーギフト</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>mineoを使い続けてスマホを買い替える人も対象です。Reno15 Aの一括価格は128GB版が61,248円、256GB版が72,600円。ギフトの差は2,000円分で、端末代の差は11,352円です。今の写真やアプリが128GBに収まるなら、小さい容量を選ぶほうが支出を抑えられます。</dd></div>
<div><dt>特典</dt><dd>Reno15 Aの8GB／128GB版は3,000円分、12GB／256GB版とReno16 5Gは5,000円分です。後日届くEJOICAセレクトギフトを電子マネーなどに交換して使います。購入時の値引きはありません。</dd></div>
<div><dt>対象者</dt><dd>個人名義でmineoの対象端末を買う人。乗り換えや新しい番号での新規契約に加え、契約中の人もタイプ・プランの変更時や端末の追加購入で対象になります。</dd></div>
<div><dt>必須条件</dt><dd>期間内に対象機種を申し込み、2027年2月28日までにmineoが申し込みを承諾することが条件です。支払い状況によっては対象外になる場合があります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>法人名義の契約、お試し200MBコースとの同時購入、同コース利用中の追加購入は対象外です。他の特典との併用は、それぞれの条件を確認してください。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>mineoの通信サービスを扱うウェブサイト、店舗、電話で購入します。今回の規約に別途エントリーの記載はありません。</dd></div>
<div><dt>受取時期・方法</dt><dd>課金開始月を1カ月目とし、3カ月目の末までにマイページで受け取れます。メールで通知が届いたら、ギフトの交換期限と交換先の有効期限をそれぞれ確認してください。</dd></div>
<div><dt>申込期限</dt><dd>2026年11月2日から2027年1月31日までの申し込み。受付承諾は2月28日まで。</dd></div>
<div><dt>月額料金</dt><dd>マイピタの音声通話付きは通常3GBで月1,298円、7GBで月1,518円。端末代と通話料は別です。</dd></div>
<div><dt>手数料</dt><dd>新規契約の通常事務手数料3,850円、SIMカード発行料440円。A・DプランのeSIMプロファイル発行料は無料で、SプランはeSIM非対応です。</dd></div>
<div><dt>注意点</dt><dd>コンテンツユーザーの登録を解除した状態で回線を解約すると、マイページでギフトを受け取れなくなります。ギフトは換金できません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://mineo.jp/campaign/cp-20261102/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://mineo.jp/device/smartphone/oppo-reno15-a-8gb-128gb/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://mineo.jp/device/smartphone/oppo-reno15-a-12gb-256gb/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://mineo.jp/device/smartphone/oppo-reno16-5g/" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://mineo.jp/price/" rel="noopener noreferrer">公式の条件5</a> ／ <a href="https://mineo.jp/price/mypita/" rel="noopener noreferrer">公式の条件6</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-au-from-uq-number-transfer" data-campaign-id="au-from-uq-number-transfer" data-carrier="au" data-audiences="mnp">
<summary><span class="campaign-company">au</span><span class="campaign-offer-title">UQ mobileからauへ｜移行割だけなら月いくら？</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>UQ mobileで毎月データを追加している人。家族や自宅回線の割引がなくても、今の支払いと月5,368円を比べられます。</dd></div>
<div><dt>特典</dt><dd>移行翌月から12カ月間、月2,640円引き。毎月満額なら計31,680円です。日割りの月は割引も日割りで、対象料金が上限です。</dd></div>
<div><dt>対象者</dt><dd>UQ mobileの利用開始月から6カ月を経過し、同じ電話番号でauの対象プランへ移る個人。旧制度を含めて1回線につき1回です。</dd></div>
<div><dt>必須条件</dt><dd>auバリューリンクプランやauバリューリンク マネ活2など対象プランに移行します。対象外のプランへの変更、解約、一時休止をすると、その手続きの月で割引が終わります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>法人やKDDI・沖縄セルラー間の乗り換えは対象外。auスマートバリュー スタート割と重なる月は合計で月2,640円までです。期間中は1GB以下の利用による割引もありません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>auの店頭またはオンラインで、UQ mobileからの番号移行を選びます。月額割引のためのポイント申請はありません。</dd></div>
<div><dt>受取時期・方法</dt><dd>月額料金から自動で割り引きます。別の手数料還元は、スマホ向けプランで移行翌月4日までにau ID取得とau PAY規約への同意を済ませると、手続きの翌月以降に順次au PAY残高に入ります。</dd></div>
<div><dt>申込期限</dt><dd>移行プログラムの受付期限はありません。手数料の一部還元は終了時期未定です。</dd></div>
<div><dt>月額料金</dt><dd>auバリューリンクプランは月8,008円。移行割だけなら翌月から12カ月は月5,368円、その後は月8,008円です。通話料などは別です。</dd></div>
<div><dt>手数料</dt><dd>番号移行の事務手数料は店頭4,950円、オンライン3,850円。条件を満たすと後日1,100円相当をau PAY残高で受け取れます。</dd></div>
<div><dt>注意点</dt><dd>公式例の月2,838円は、家族割プラスの3人以上、auスマートバリュー、au PAY カードお支払い割も適用した金額です。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.au.com/mobile/campaign/uq-numbermigration-program/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.au.com/mobile/charge/smartphone/plan/auvaluelink/" rel="noopener noreferrer">公式の条件2</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-au-smart-value-start-20261201" data-campaign-id="au-smart-value-start-20261201" data-carrier="au" data-audiences="">
<summary><span class="campaign-company">au</span><span class="campaign-offer-title">auスマートバリュー スタート割：月1,650円を1年間割引</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>自宅の対象回線と、auのマネ活2をどちらも使う予定がある人。</dd></div>
<div><dt>特典</dt><dd>条件を満たした翌月から1年間、対象回線の月額料金を1,650円割引。銀行・決済の還元はこの割引に含みません。</dd></div>
<div><dt>対象者</dt><dd>auで対象の自宅インターネット等を新たに登録し、auバリューリンク マネ活2または対象の動画パック等を使う人。</dd></div>
<div><dt>必須条件</dt><dd>受付期間中に対象の自宅インターネット等をauスマートバリュー／家族割プラスグループに新規登録し、auスマートバリューを申し込む。その条件を満たした翌月末までに対象料金プランに加入する。</dd></div>
<div><dt>対象外・併用条件</dt><dd>対象外の料金プランや、自宅インターネット等の新規登録条件を満たさない場合は対象外。切り替えで適用中の割引が終了することがあります。 UQ mobileからの移行プログラムと重なる月は、両方を合わせて月2,640円までです。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>au公式で自宅インターネット等が対象かを確認し、auスマートバリューの申込と対象料金プランへの加入を行います。</dd></div>
<div><dt>受取時期・方法</dt><dd>条件を満たした翌月の回線料金から1年間の割引。ポイントの受け取り操作はありません。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月1日開始。受付終了日は未定。</dd></div>
<div><dt>月額料金</dt><dd>auバリューリンク マネ活2の割引前は月9,328円。スタート割の1,650円とauスマートバリューの1,100円を引いた公式例は月6,578円。ネット料金や別の還元条件は別です。 公式の自宅回線の例では、auひかりプラス ホーム10ギガ（BIGLOBEの2年契約）はネット7,238円と電話770円が月々別途かかります。</dd></div>
<div><dt>手数料</dt><dd>本特典は月額の割引です。新たに回線をオンラインで契約する場合は契約事務手数料3,850円。固定回線の工事・手数料は契約先で確認。</dd></div>
<div><dt>注意点</dt><dd>1年後はスタート割がなくなります。広告に出る実質額には銀行や決済の別条件があるため、毎月の請求額と自宅回線の料金で比較してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.au.com/mobile/campaign/2026_sv_start/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.au.com/mobile/information/contract/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.au.com/mobile/charge/charge-discount/smartvalue/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.au.com/mobile/campaign/uq-numbermigration-program/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-au-long-use-20261201" data-campaign-id="au-long-use-20261201" data-carrier="au" data-audiences="">
<summary><span class="campaign-company">au</span><span class="campaign-offer-title">ずっとauでありがとう割：長期利用者の機種変更</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>auを長く利用し、回線を替えずに対象端末へ買い替える人。</dd></div>
<div><dt>特典</dt><dd>対象機種への機種変更で、対象店舗は端末代を最大5,500円割引。au Online Shopはau PAY残高5,500円相当を後日還元。</dd></div>
<div><dt>対象者</dt><dd>公式の判定でau契約が10年1カ月目以上、直近の対象機種を4カ月目以上利用し、対象機種へ機種変更する人。</dd></div>
<div><dt>必須条件</dt><dd>対象機種の注文を期間内に完了。オンラインは注文の翌月末までに回線切替を完了し、還元までに同じau IDでau PAYアプリの利用設定と規約への同意が必要です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>他社からの乗り換えや新規番号の契約、対象外機種、Apple Storeと沖縄県内のau取扱店での購入は対象外。キャンセルや契約状態・au IDの変更で対象外になる場合があります。購入先で他の割引の適用も確認してください。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>My auで契約期間を確認し、対象店舗またはau Online Shopで機種変更を申し込みます。</dd></div>
<div><dt>受取時期・方法</dt><dd>対象店舗は購入時に値引き。オンラインは回線切替を完了した翌月下旬以降に契約回線のau IDに紐づくau PAY残高へ還元。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月1日～2027年3月31日。オンラインでの回線切替期限は注文の翌月末。</dd></div>
<div><dt>月額料金</dt><dd>機種変更の特典なので、月額料金は利用するプランで決まります。auバリューリンクプランの場合は割引前で月8,008円。</dd></div>
<div><dt>手数料</dt><dd>公式の案内では機種変更の事務手数料はオンライン3,850円。店舗で申し込む場合は店頭の手数料を確認。</dd></div>
<div><dt>注意点</dt><dd>オンラインの5,500円相当は端末代の値引きではありません。対象でも在庫や申し込み状況により買えない端末があります。 OPPO Find X10は12月17日から対象機種に加わる予定です。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.au.com/mobile/campaign/choki2612/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.au.com/mobile/information/contract/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.au.com/mobile/charge/smartphone/plan/auvaluelink/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-au-online-otokuwari-iphone-20261202" data-campaign-id="au-online-otokuwari-iphone-20261202" data-carrier="au" data-audiences="mnp">
<summary><span class="campaign-company">au</span><span class="campaign-offer-title">au Online Shop お得割：iPhoneの移行元別の端末割引</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>今の番号を引き継ぎ、auの対象プランとiPhoneを同時に選ぶ人。端末代に加え、月々の回線料金も比較してください。</dd></div>
<div><dt>特典</dt><dd>UQ mobileからの番号移行はiPhone 17e 256GBが44,000円引き、iPhone 17 256GBが39,600円引き。iPhone 18 Pro 256GBは他社・povo2.0からの乗り換えで44,000円引きです。</dd></div>
<div><dt>対象者</dt><dd>19歳以上の個人。au Online Shopで端末を購入し、対象の乗り換え・番号移行の方法と料金プランを選ぶ人。</dd></div>
<div><dt>必須条件</dt><dd>期間内に対象機種の注文を確定・完了。対象の料金プランに申し込みます。17e・17の256GBをUQ mobile以外からの他社MNPで買う場合は、別の「MNPおトク割」を確認してください。</dd></div>
<div><dt>対象外・併用条件</dt><dd>スマホミニプラン＋、povo1.0からの移行、端末の持ち込みは対象外。掲載した容量の新しい番号での契約と、iPhone 18 Pro 256GBのUQ mobileからの番号移行には、この割引がありません。ほかの施策との併用には条件があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>au Online Shopの対象機種を選択し、他社・povo2.0からの乗り換えまたはUQ mobileからの番号移行で申し込みます。</dd></div>
<div><dt>受取時期・方法</dt><dd>注文時に端末代だけに使えるポイントを割引に充当します。後日の受け取り手続きはなく、割引額は端末代が上限です。</dd></div>
<div><dt>申込期限</dt><dd>終了日未定。在庫がなくなった機種から終了します。UQ mobileからの番号移行では、Galaxy A25 5GとOPPO A5 5Gが2026年12月23日から対象外です。</dd></div>
<div><dt>月額料金</dt><dd>対象プラン次第です。たとえばauバリューリンクプランは割引前月8,008円。回線料金は端末割引と別にかかります。</dd></div>
<div><dt>手数料</dt><dd>au Online Shopの契約事務手数料は3,850円。返却型を選んだときの利用料は別条件です。</dd></div>
<div><dt>注意点</dt><dd>iPhone 17e・17の256GBでは、UQ mobileからの番号移行と他社MNPで割引の企画が異なります。両方の割引を足さず、購入画面で移行元と容量を選んでください。 同じ公式お得割のAndroid対象表では、OPPO Find X10に新規・他社／povo2.0からの乗り換え・UQからの番号移行でそれぞれ22,000円引きが案内されています。機種の発売日と在庫を公式で確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.au.com/mobile/campaign/ols-otokuwari-2004/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.au.com/mobile/charge/smartphone/plan/auvaluelink/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.au.com/support/faq/details/00/0000/000028/pg00002818/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-iijmio-device-sale-20261201" data-campaign-id="iijmio-device-sale-20261201" data-carrier="iijmio" data-audiences="mnp">
<summary><span class="campaign-company">IIJmio</span><span class="campaign-offer-title">スマホ大特価セール：OPPO Reno16 5Gは一括59,800円</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>回線の乗り換えと同時に、返却せず手元に残すスマホを買いたい人。回線月額と初期費用も合わせて検討してください。</dd></div>
<div><dt>特典</dt><dd>音声SIM・音声eSIMへの他社乗り換えと対象端末の同時購入で、OPPO Reno16 5Gの一括端末代は59,800円。返却や後日の受け取り手続きは不要です。</dd></div>
<div><dt>対象者</dt><dd>他社から番号を引き継ぎ、IIJmioギガプランの音声SIMまたは音声eSIMと対象端末を同時に契約する人。</dd></div>
<div><dt>必須条件</dt><dd>申込月を含めた過去12カ月に音声回線契約時の端末特価を利用していないこと。回線開通が必要です。タイプDの音声eSIMは本人確認完了から30日以内に開通します。</dd></div>
<div><dt>対象外・併用条件</dt><dd>新しい番号、量販店等のパッケージのエントリーコード・パスコード、JALモバイル・BIC SIM、Xiaomi 18 Pro発売記念キャンペーン適用済みは対象外。通常と期間限定の特価を通じて1契約者1台までです。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>IIJmio公式サイトで端末とSIMのセット購入を選び、対象端末と音声SIM・音声eSIMを他社乗り換えで申し込みます。</dd></div>
<div><dt>受取時期・方法</dt><dd>契約時の端末購入価格に適用されます。回線が開通せず契約が成立しない場合などは、特価が取り消される場合があります。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月1日から2027年1月4日21:59まで（日本時間）。</dd></div>
<div><dt>月額料金</dt><dd>ギガプランの通常月額は音声5GBで950円、15GBで1,600円。回線料金は端末代と別で、回線の月額割引や増量は別の条件を確認してください。</dd></div>
<div><dt>手数料</dt><dd>公式Webの初期費用は3,850円。SIM発行手数料は音声SIMがタイプD 433.4円・タイプA 446.6円、音声eSIMがタイプD 433.4円・タイプA 220円です。</dd></div>
<div><dt>注意点</dt><dd>通常の乗り換え価格と期間限定価格は機種によって異なります。複数端末の同時申込では、割引額が最大の1台に特価が適用されます。12月17日発売のOPPO Find X10も対象。期間限定の一括乗り換え価格は256GBが159,800円、512GBが179,800円、Find X10 Pro Max 512GBが224,800円です。3つの価格は2027年1月4日21:59までの予定です。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.iijmio.jp/info/iij/1795480853.html" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.iijmio.jp/device/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.iijmio.jp/hdc/spec/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.iijmio.jp/info/iij/1787640597.html" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.iijmio.jp/info/iij/1796609476.html" rel="noopener noreferrer">公式の条件5</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-softbank-netflix-set-winter-20261201" data-campaign-id="softbank-netflix-set-winter-20261201" data-carrier="softbank" data-audiences="">
<summary><span class="campaign-company">ソフトバンク</span><span class="campaign-offer-title">Netflixセット冬の割引：加入月と翌月は月最大890円引き</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>対象回線を使っていて、冬にNetflixを見たい人。3カ月目以降の料金と、自分が見たい作品の対象プランを先に確認できます。</dd></div>
<div><dt>特典</dt><dd>携帯回線のNetflixセット料金から、加入月と翌月にそれぞれ最大890円を割引。初月は日割りです。広告つきスタンダードは条件を満たす月のセット料金が割引で相殺され、スタンダードとプレミアムは差額がかかります。</dd></div>
<div><dt>対象者</dt><dd>ソフトバンクの個人契約回線を利用し、期間中にNetflixセットへ新規加入する人。公式FAQではワイモバイル・LINEMOの個人回線も対象です。</dd></div>
<div><dt>必須条件</dt><dd>加入月と翌月の各月末時点でNetflixセットを利用中であること。別契約のNetflixを利用中の場合はSMSの案内に沿ってアカウントを連携します。</dd></div>
<div><dt>対象外・併用条件</dt><dd>法人回線、2026年12月1日以降にNetflixセットに加入済みの回線、期間中に解約して再加入する場合は対象外。割引期間中はNetflixセット関連のPayPayポイント特典を重複適用できません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>各ブランドの会員ページからNetflixセットに申し込み、SMSで案内される初回登録や既存Netflixアカウントの連携を行います。ソフトバンクはMy SoftBankから手続きします。</dd></div>
<div><dt>受取時期・方法</dt><dd>月末の加入状況を判定後、対象月のNetflixセット料金に割引を適用します。初月の日割り料金と各月の請求明細を確認してください。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月1日から2027年1月31日まで。</dd></div>
<div><dt>月額料金</dt><dd>広告つきスタンダードの月額は890円で、2027年3月1日から990円。3カ月目以降は通常のセット料金がかかり、携帯回線の月額は契約プランに応じて別にかかります。</dd></div>
<div><dt>手数料</dt><dd>公式案内ではセットの月額情報料を案内しています。既存回線に追加でき、回線を新たに契約する場合の事務手数料は回線契約側の条件です。</dd></div>
<div><dt>注意点</dt><dd>連携前は、既存Netflixの請求が続く場合があります。広告つきスタンダードには一部視聴できない作品があり、加入日から翌月同日の前日までは解約できません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.softbank.jp/mobile/service/netflix/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.softbank.jp/mobile/info/personal/news/cm_campaign/20261201a/" rel="noopener noreferrer">公式の条件2</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-softbank-apple-giftcard-20261223" data-campaign-id="softbank-apple-giftcard-20261223" data-carrier="softbank" data-audiences="">
<summary><span class="campaign-company">ソフトバンク</span><span class="campaign-offer-title">Apple Gift Card購入でPayPayポイント｜ワイモバイル・LINEMOも対象</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>Appleのアプリやサービスに使う金額が決まっている人。購入額はそのまま請求されるので、使い切れる分だけにしましょう。</dd></div>
<div><dt>特典</dt><dd>対象の購入額の最大10％を後日PayPayポイントで付与。期間中は1回線合計3,000円相当までで、1円未満は切り捨てです。</dd></div>
<div><dt>対象者</dt><dd>ソフトバンク・ワイモバイル・LINEMOの対象スマホ回線を個人で契約している人。乗り換えや新規契約は不要です。</dd></div>
<div><dt>必須条件</dt><dd>同じ回線で期間内にエントリーと購入を済ませます。付与まで回線を維持し、PayPayに登録して対象回線と連携。SMSまたはMMSが届く端末が必要です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>法人やスマホ以外の契約、他店での購入、付与前の解約や3ブランド間の移行も対象外。他の還元との併用は見込んでいません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>各社の会員ページで認証し、注意事項に同意して1回線1回エントリー。対象スマホからソフトバンクギフトコードストアで「まとめて支払い」を使います。期間内なら購入が先でも構いません。</dd></div>
<div><dt>受取時期・方法</dt><dd>2027年1月末ごろに付与予定。受取期限は案内で確認し、期限内に受け取ってください。利用にはPayPayアプリが必要で、出金・譲渡はできません。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月23日9時～2027年1月5日23:59。先着で早期終了する場合があります。</dd></div>
<div><dt>月額料金</dt><dd>現在の回線の月額料金は別途必要です。指定プランへの変更は案内されていません。</dd></div>
<div><dt>手数料</dt><dd>既存回線で参加するため新しい回線の契約事務手数料はかかりません。購入代金と通信料は自己負担です。</dd></div>
<div><dt>注意点</dt><dd>1回の購入は5万円までで、まとめて支払いの利用可能額も上限です。購入後は自己都合で返品・交換できません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.softbank.jp/mobile/menulist/giftcode/" rel="noopener noreferrer">公式の条件1</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-ymobile-paypaycard-family-20261118" data-campaign-id="ymobile-paypaycard-family-20261118" data-carrier="ymobile" data-audiences="mnp new">
<summary><span class="campaign-company">Y!mobile</span><span class="campaign-offer-title">PayPayカード割増額特典（子ども・家族）</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>5〜18歳の子どもと同じ家族割引グループで、対象回線の支払いを通常のPayPayカードにまとめられる家庭。</dd></div>
<div><dt>特典</dt><dd>シンプル3 S/M/Lの基本使用料を1回線あたり月220円、適用月から最大13カ月割引します。</dd></div>
<div><dt>対象者</dt><dd>申込時に登録された使用者が5〜18歳の個人回線と、子ども向け特典が適用される回線と受付終了までに同じ家族割引グループに加入する個人回線。</dd></div>
<div><dt>必須条件</dt><dd>子ども回線は受付期間内に対象プランへ新規・他社乗り換え・ソフトバンク等からの番号移行・プラン変更のいずれかで加入して特典を申し込みます。家族の申込みは子ども回線の申込完了後です。適用には、子ども回線の特典適用、受付終了までに同じ家族割引グループへの加入、主回線の同意が必要です。毎月の請求締日時点で対象プランの支払いに通常のPayPayカード（家族カードを含む）を設定します。</dd></div>
<div><dt>対象外・併用条件</dt><dd>PayPayカード ゴールド、法人契約、過去にこの増額特典を受けた回線は対象外です。通常カードのPayPayカード割は別枠です。 対象プランで条件を満たす場合はワイモバ親子割と併用できます。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>子どもの新規・乗り換えは店頭またはオンラインストア。機種変更を伴うプラン変更は店頭で申し込みます。My Y!mobileでプラン変更するときは先に特典の申込手続きを行い、必要な場合は完了SMSを待ちます。家族の新規・乗り換えや対象外からのプラン変更時の同時申込は店頭。対象プラン利用中の家族は店頭またはMy Y!mobileで申込可能です。</dd></div>
<div><dt>受取時期・方法</dt><dd>条件をすべて満たした月を1カ月目に月額請求から割引。請求締日時点の条件を満たさない月も期間には含まれます。</dd></div>
<div><dt>申込期限</dt><dd>2026年11月18日から・終了日未定</dd></div>
<div><dt>月額料金</dt><dd>新規申込の基本使用料は税込S 3,278円、M 4,378円、L 5,478円。通常のPayPayカード割330円に加え、この特典の対象期間はさらに月220円を割り引きます。</dd></div>
<div><dt>手数料</dt><dd>新規契約時は通常オンライン3,850円、店頭4,950円。オンラインの手数料無料は別の特典で、申込時期や開通条件があります。</dd></div>
<div><dt>注意点</dt><dd>家族の条件でオンラインストアからは特典を申し込めません。子どもの年齢確認や家族割引の加入手続きが必要な場合があります。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.ymobile.jp/cp/paypaycard_raise_cp/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.ymobile.jp/plan/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.ymobile.jp/sp/price_info_2026/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.ymobile.jp/store/sp/special_sale/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-ymobile-paypay-giga-20251101" data-campaign-id="ymobile-paypay-giga-20251101" data-carrier="ymobile" data-audiences="">
<summary><span class="campaign-company">Y!mobile</span><span class="campaign-offer-title">PayPay決済で翌月のギガ増量｜2027年1〜3月は回数条件が変わります</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>普段からPayPayで買い物をしていて、月末にデータが足りなくなる人。例えばMなら、12月に1回使っても増量はなく、1月に対象決済が1回あれば2月に5GBを受け取れます。</dd></div>
<div><dt>特典</dt><dd>12月の対象決済が10回以上なら翌月1GB。受取月にM・Lなら20〜29回で5GB、30回以上で10GBです。2027年1〜3月の決済は1〜29回でも翌月にSは1GB、M・Lは5GB。30回以上ならSは1GB、M・Lは10GBです。</dd></div>
<div><dt>対象者</dt><dd>決済月の末日と受取月に個人でシンプル3 S・M・Lを利用する人。新規契約や乗り換えは不要です。</dd></div>
<div><dt>必須条件</dt><dd>決済月の末日までにPayPayの本人確認と対象回線の外部サービス連携を完了。連携したアカウントで1回税込200円以上の対象決済を済ませます。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ワイモバイルの携帯料金、PayPay商品券や対象外のカード決済などは回数に含みません。ほかの増量は合算していません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>PayPay加盟店でPayPayクレジット・残高・ポイントを利用。決済とは別に、翌月の受取操作が必要です。</dd></div>
<div><dt>受取時期・方法</dt><dd>翌月6日ごろからMy Y!mobile、My SoftBankアプリ、PayPayミニアプリのいずれかで受け取ります。使えるのはその月の末日までです。</dd></div>
<div><dt>申込期限</dt><dd>2025年11月1日から終了時期未定。回数条件の緩和は2027年1〜3月決済分で、受取月は2〜4月です。</dd></div>
<div><dt>月額料金</dt><dd>割引前の月額基本料はSが3,278円、Mが4,378円、Lが5,478円です。</dd></div>
<div><dt>手数料</dt><dd>既存回線の利用で新しい契約は不要です。新規契約の事務手数料は通常オンライン3,850円、店頭4,950円。手数料特典は別条件です。</dd></div>
<div><dt>注意点</dt><dd>受け取る前に購入した追加データは有料です。12月の買い物には1月からの回数条件を使えません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.ymobile.jp/cp/ppgigazoryo/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.ymobile.jp/corporate/open/agreement/pdf/ppgigazoryo.pdf" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.ymobile.jp/sp/price_info_2026/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.ymobile.jp/plan/commission/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-ahamo-razr60d-mnp-welcome-20261212" data-campaign-id="ahamo-razr60d-mnp-welcome-20261212" data-carrier="ahamo" data-audiences="mnp">
<summary><span class="campaign-company">ahamo</span><span class="campaign-offer-title">5G WELCOME割・motorola razr 60d（他社から乗り換え）</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>他社から番号を引き継ぎ、同じ手続きでこの折りたたみ端末を選びたい人。</dd></div>
<div><dt>特典</dt><dd>他社からの乗り換えでmotorola razr 60d（M-51F）を買うと、通常109,945円から16,500円引き。一括で支払う金額は93,445円です。</dd></div>
<div><dt>対象者</dt><dd>他社の電話番号をahamoへ引き継ぎ、ahamo公式サイトで対象のmotorola razr 60dを購入する人。</dd></div>
<div><dt>必須条件</dt><dd>ahamoの申込画面で「他社からの乗り換え」を選び、対象機種を同時に申し込み、回線の利用開始手続きを完了します。</dd></div>
<div><dt>対象外・併用条件</dt><dd>JALモバイルオプションを同時に申し込む場合は対象外。他社MNP向けの同種割引適用から1年以内は再適用されません。他の割引と併用できない場合があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>対象製品のahamo公式ページから、他社の番号を引き継ぐ契約と端末を同時に申し込みます。</dd></div>
<div><dt>受取時期・方法</dt><dd>機種購入代金への値引きです。後日ポイントを受け取る手続きはありません。</dd></div>
<div><dt>申込期限</dt><dd>対象機種の終了日は公表されていません</dd></div>
<div><dt>月額料金</dt><dd>ahamoの基本料金は40GBまで月3,135円、60GBまで月4,125円、120GBまで月5,115円。端末代は別です。</dd></div>
<div><dt>手数料</dt><dd>オンラインの新規・乗り換え事務手数料は0円。対象外の通話・SMS・有料サポートなどは別料金です。</dd></div>
<div><dt>注意点</dt><dd>24回払いで「いつでもカエドキプログラム」に加入し、23カ月目に返却する場合は、分割支払分27,445円と利用料22,000円で計49,445円です。dポイントクラブの加入・継続が必要です。買い替えによる利用料免除は含みません。破損時は追加負担や特典対象外になる場合があります。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://ahamo.com/special/lp/5g-welcome_wari.html" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://ahamo.com/products/android/motorola-razr-60d-m51f/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://ahamo.com/plan/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-uq-referral-20261001" data-campaign-id="uq-referral-20261001" data-carrier="uq" data-audiences="">
<summary><span class="campaign-company">UQ mobile</span><span class="campaign-offer-title">UQ mobileを紹介した人に、1回線につきau PAY残高5,000円分</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>家族がすでにUQへの変更を決めている人向け。紹介者に還元されるので、家族本人が払う通信料から差し引かずに比べましょう。</dd></div>
<div><dt>特典</dt><dd>紹介した人に1回線につき5,000円分。月4回線までで、20,000円分は4回線がすべて対象になった場合です。紹介された人への値引きではありません。</dd></div>
<div><dt>対象者</dt><dd>紹介する人はUQ mobileの契約がなくても対象。紹介される人が新規契約、乗り換え、番号移行、機種変更、料金プラン変更でコミコミプランバリューかトクトクプラン2に新たに申し込む場合です。</dd></div>
<div><dt>必須条件</dt><dd>紹介された人は申込翌月の月初に対象プランを利用中であること。オンラインショップでは注文日ではなく開通した月を基準にします。端末増設は発送日の翌日が利用開始日です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>対象プラン間の変更、同じ電話番号での紹介、法人回線、キャンセルは対象外。紹介される番号ごとに1回限りで、複数登録は最後のものが有効です。併用できない施策があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>申込月の前月1日から翌月末までに、紹介する人が専用サイトで1人ずつ登録します。双方の電話番号が必要です。au・UQ以外の人はau PAYにひも付くau IDも用意してください。</dd></div>
<div><dt>受取時期・方法</dt><dd>申込月の2カ月後の月末までに紹介者がau PAYアプリの利用開始登録を済ませると、3カ月後の下旬以降にau PAY残高へ還元されます。受け取りまでau IDの変更や利用停止に注意してください。</dd></div>
<div><dt>申込期限</dt><dd>2026年10月1日以降の申込分が1回線5,000円分。終了日は未定です。</dd></div>
<div><dt>月額料金</dt><dd>紹介される人の割引前基本料はコミコミプランバリューが月3,828円、トクトクプラン2は月5GB超〜30GBで4,048円です。</dd></div>
<div><dt>手数料</dt><dd>紹介された人のオンライン新規契約事務手数料は通常3,850円。紹介特典とは別です。</dd></div>
<div><dt>注意点</dt><dd>月の上限は紹介された人の対象プラン契約月ごとに数えます。月末に申し込むと、開通日によって対象月が変わります。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.uqwimax.jp/mobile/cp/introduction/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://shop.uqmobile.jp/shop/cashback/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.uqwimax.jp/mobile/plan/komikomi-pv/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.uqwimax.jp/mobile/plan/tokutoku2/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-uq-komikomi-20260625" data-campaign-id="uq-komikomi-20260625" data-carrier="uq" data-audiences="new mnp">
<summary><span class="campaign-company">UQ mobile</span><span class="campaign-offer-title">UQコミコミおトク割｜14カ月目からはカード条件あり</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>35GBと1回10分以内の国内通話をよく使う人。カードを持っていない場合は、14カ月目からの月3,828円で予算を見てください。</dd></div>
<div><dt>特典</dt><dd>加入から最大13カ月は月660円引き。基本料が日割りの月は割引も日割りです。</dd></div>
<div><dt>対象者</dt><dd>期間中にコミコミプランバリューへ新たに加入する個人。1回線につき1度です。</dd></div>
<div><dt>必須条件</dt><dd>14カ月目からも割引を続けるには、最初の13カ月のうちに回線と同じau IDでau PAY ゴールドカード会員になるか、このカードで回線料金を支払う設定が必要です。毎月末に判定されます。</dd></div>
<div><dt>対象外・併用条件</dt><dd>法人は対象外。プラン変更や譲渡、利用者変更などで割引終了。ほかの割引と併用できない場合があり、割引後の対象料金が減額の上限です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>対象プランへ加入します。遅れても16カ月目までにカードを申し込み、17カ月目末までに発行されるか、17カ月目までに対象カードで支払いを設定すると、条件を満たした翌月から割引対象です。</dd></div>
<div><dt>受取時期・方法</dt><dd>毎月の利用料金から割引。翌月以降の請求で減算される場合もあります。14カ月目以降の継続条件を両方とも満たさなくなると前月で終了し、再適用はありません。</dd></div>
<div><dt>申込期限</dt><dd>2026年6月25日から終了日未定。11月19日に一部条件が変わりました。</dd></div>
<div><dt>月額料金</dt><dd>35GBで通常月3,828円、満額割引なら月3,168円。国内通話は1回10分を超えた分が30秒22円で、一部対象外の番号があります。</dd></div>
<div><dt>手数料</dt><dd>オンラインの新規契約手数料は通常3,850円。ゴールドカードの年会費は11,000円。月660円の割引だけなら年7,920円です。</dd></div>
<div><dt>注意点</dt><dd>プラン案内にはカード会員の条件のみが記載されています。支払い設定による継続は、変更後のおトク割専用ページで確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.uqwimax.jp/mobile/otokuwari/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.uqwimax.jp/mobile/cp/otoku/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.uqwimax.jp/mobile/plan/komikomi-pv/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-au-accessory-sale-20261218" data-campaign-id="au-accessory-sale-20261218" data-carrier="au" data-audiences="">
<summary><span class="campaign-company">au</span><span class="campaign-offer-title">auの年末年始セールは時計やイヤホンの購入代金を割引</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>回線はそのままで時計やイヤホンを買いたい人向け。手持ちのスマホとの対応を確かめ、注文時の支払額で比べましょう。</dd></div>
<div><dt>特典</dt><dd>Google Pixel Watch 5（第2世代・Bluetooth／Wi-Fi）は最大16,500円引き、Google Pixel Buds Pro 2は最大6,600円引きです。</dd></div>
<div><dt>対象者</dt><dd>au Online Shopで対象商品を購入する人。時計の例はオンライン限定です。回線の乗り換えは条件に含まれません。</dd></div>
<div><dt>必須条件</dt><dd>回線契約にひも付くau IDを使って、期間内に対象商品の注文を完了します。購入金額が割引額を下回るときは商品代金が上限です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>注文のキャンセルは対象外。不備で再注文すると再注文時の条件になります。ほかの施策と併用できない場合があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式の対象商品一覧からau Online Shopで購入。別途エントリーの記載はありません。</dd></div>
<div><dt>受取時期・方法</dt><dd>商品購入時の値引きです。後日のポイント受け取りはありません。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月18日〜2027年1月12日。期間内に注文を完了してください。</dd></div>
<div><dt>月額料金</dt><dd>商品の購入に対する割引です。指定の月額プランへの変更は条件にありません。既存の回線料金は別です。</dd></div>
<div><dt>手数料</dt><dd>ここでは周辺機器のみを購入する場合を比較しており、新規回線の契約事務手数料は含めていません。</dd></div>
<div><dt>注意点</dt><dd>割引の上限は製品ごとに異なります。スマホ本体の乗り換え割引には加算できません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.au.com/mobile/campaign/sale2026-2027/" rel="noopener noreferrer">公式の条件1</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-rakuten-watch-2602" data-campaign-id="rakuten-watch-2602" data-carrier="rakuten" data-audiences="">
<summary><span class="campaign-company">楽天モバイル</span><span class="campaign-offer-title">楽天モバイルでApple Watchを買い、電話番号を共有すると3,300ポイント</span><span class="campaign-status">開催中（条件付き）</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/31 8:06:41（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>ランニング中にiPhoneを持ち歩かず、時計だけで通話したい人向け。スマホと一緒に使うだけなら、月額サービスが必要か先に考えましょう。</dd></div>
<div><dt>特典</dt><dd>対象の時計を買って電話番号シェアサービスに新規加入すると、楽天の期間限定ポイントが合計3,300ポイント付きます。</dd></div>
<div><dt>対象者</dt><dd>楽天回線を持つ楽天会員で、対象のApple Watchを買う人。通常品の例はSeries 12、Ultra 4、SE 3（2026年発売）です。乗り換えや新しい回線の契約は不要です。</dd></div>
<div><dt>必須条件</dt><dd>購入後に電話番号シェアサービスに新規加入します。期限は購入の翌月末23:59。翌月末時点で加入している必要があり、途中で解約すると付与が制限されます。</dd></div>
<div><dt>対象外・併用条件</dt><dd>購入前のサービス加入、対象店以外の購入、料金の未払い、付与前の楽天会員退会は対象外。1人1回で、複数台なら最初の対象品のみです。ほかの特典は公式の併用一覧で確認してください。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>オンラインは先に公式ページでエントリーし、同じ楽天IDで楽天モバイルオンラインか公式楽天市場店で時計を買います。楽天モバイルショップでの購入はエントリー不要です。</dd></div>
<div><dt>受取時期・方法</dt><dd>購入と申し込みの確認月から4、5、6カ月後の各月末ごろに、300、1,500、1,500ポイントの順で付与。各回とも付与日を含めて6カ月間有効です。</dd></div>
<div><dt>申込期限</dt><dd>終了日未定。通常品のSeries 9、Series 10、SE 2（2024年発売）、Ultra 2（2024年発売）は2026年12月18日9:59に対象から外れました。</dd></div>
<div><dt>月額料金</dt><dd>電話番号シェアサービスは月550円。別に回線料金がかかり、楽天モバイルの通常プランの基本料は割引前で月3GBまで1,078円です。</dd></div>
<div><dt>手数料</dt><dd>楽天回線をすでに利用している場合で比較しています。端末代金は別で、回線を新たに契約する場合の手数料は含めていません。</dd></div>
<div><dt>注意点</dt><dd>月550円で6カ月使うと3,300円。ポイントは後から届くため、時計の購入代金から引いていません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://network.mobile.rakuten.co.jp/campaign/apple-watch-number-share/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://network.mobile.rakuten.co.jp/guide/commission/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>

</div>
<details class="campaign-history">

<summary>終了済み・確認中の特典（29件）</summary><p>受付終了後も、申し込み済みの人が条件を確認できるよう履歴を残しています。確認中の特典は、現在のおすすめに含めていません。</p>

<details class="campaign-offer" id="offer-linemo-v-free-20261116" data-campaign-id="linemo-v-free-20261116" data-carrier="linemo" data-audiences="mnp new return">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">11/22受付終了：ベストプランV基本料2カ月0円</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/11/23 8:08:12（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>30GBと5分以内の国内通話を使い、初期2カ月分の基本料を抑えたい人。既存の小容量プランから変更する場合は、割引後の月2,970円が使い方に合うかも確認してください。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：ベストプランVの月額基本使用料から税込2,970円を2カ月間割引します。ポイントや現金の給付ではありません。通話・オプション・手数料まで全て0円になる特典ではありません。</dd></div>
<div><dt>対象者</dt><dd>期間中にVを新たに契約する人。新しい番号、他社MNP、ソフトバンク・ワイモバイル・LINEモバイルからの移行も対象。既存のミニプラン・スマホプラン・ベストプランからVへ変更する人も対象です。</dd></div>
<div><dt>必須条件</dt><dd>11月16〜22日にVへ申し込み、新たな契約は申込月の翌月末までに開通。既存回線は期間中にVへの変更を申し込み、Vの適用を完了します。</dd></div>
<div><dt>対象外・併用条件</dt><dd>8日間キャンセルは対象外。割引期間中の解約・番号移行・他社MNP・譲渡や他プランへの変更は、その月で割引終了。公式の併用可リスト外のポイント等が付く企画と同時に条件を満たす場合は、本割引は対象外です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式オンラインでVを申し込みます。既存回線はMy MenuでVへのプラン変更を申し込みます。21時頃以降の変更申込は翌日受付扱いになる場合があるため、締切当日の遅い手続きは避けてください。</dd></div>
<div><dt>受取時期・方法</dt><dd>新規・MNP等は開通月の翌月から2カ月間。既存回線からのプラン変更はV適用開始月から2カ月間です。変更の適用は原則申込翌月で、締日21時頃以降などは翌々月になる場合があります。</dd></div>
<div><dt>申込期限</dt><dd>2026年11月22日で対象申込の受付終了。期間内申込者の開通期限・割引条件は従来どおり。</dd></div>
<div><dt>月額料金</dt><dd>Vは30GB・月2,970円。新たな契約の開通月は通常の請求で、翌月から2カ月間は基本料0円、割引終了後は月2,970円。5分超過通話等とオプションは別料金です。</dd></div>
<div><dt>手数料</dt><dd>新規・MNP等の通常契約事務手数料は3,850円。既存回線のプラン変更と新たな契約を区別してください。基本料の割引だけで手数料が無料になるわけではありません。</dd></div>
<div><dt>注意点</dt><dd>基本料割引は1回線1回限り。通常ポイント、おかえりだモン、追加申込・2回線まとめ等は公式の併用可リストにありますが、それぞれの条件を別途満たす必要があります。紹介特典との併用はできません。 現在の新規申込向けおすすめから外しています。期間内に申し込んだ人の割引まで終了したという意味ではありません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/syukakusai/202611/1116/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202611/1116/pdf/syukakusai_1116-v.pdf" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-standard-v-20261116" data-campaign-id="linemo-standard-v-20261116" data-carrier="linemo" data-audiences="mnp new">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">12月6日まで：初回VはMNP20,000／新規14,000ポイント</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/7 8:08:56（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>毎月30GBと短い国内通話が必要で、受取までの期間とプラン条件を満たせる人。ポイントのためだけの高いプラン選択は勧めません。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：ベストプランVは他社MNPでPayPayポイント20,000円相当、新しい番号で14,000円相当。通常12,000／6,000円相当に週替わり8,000円相当を加えた合計です。別途、条件を満たすと手数料3,850円分の請求割引。</dd></div>
<div><dt>対象者</dt><dd>初めてLINEMOを使う人が、他社から番号を引き継ぐか、新しい番号で契約する場合。</dd></div>
<div><dt>必須条件</dt><dd>11月23日〜12月6日に初回契約を申し込み、申込月の翌月末までに開通。開通月の6カ月後の判定月まで、一度でもVから別プランへ変更した場合はベストプランの特典額になります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ソフトバンク・ワイモバイル・LINEモバイルからの移行は対象外。過去にLINEMOを申し込み開通した人、8日間キャンセル、特典判定前の譲渡も対象外。紹介など他のポイント特典とは併用できません。通常特典は同一名義の1回線目が対象です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式の11月23日開始の増額ページからベストプランVを選び、現在の携帯会社と適用キャンペーンを確認。紹介リンク経由とは別ルートです。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通月の7カ月後の上旬にMy Menuの登録メールへPayPayポイントコードを送付予定。受取日を含め30日以内にチャージ。手数料割引の反映月は、公式ページでは開通月、11月23日作成の提供条件書では開通月の翌月と記載が異なります。反映月を確約せず、申込時に公式窓口や契約書面で確認してください。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月6日に対象申込の受付終了。期間中に申し込んだ人は開通と受取条件を確認してください。</dd></div>
<div><dt>月額料金</dt><dd>税込2,970円／月・30GB。1回5分以内の国内通話付き。一部番号・超過通話は別料金。</dd></div>
<div><dt>手数料</dt><dd>11月23日〜12月6日の対象申込は、別の手数料割引条件も満たすと契約事務手数料3,850円分を請求から割引。ポイントと別の請求割引です。</dd></div>
<div><dt>注意点</dt><dd>ポイントは出金・譲渡不可。紹介特典や他の対象外ポイント企画とは併用できません。旧基本料2カ月0円の受付は11月22日で終了。手数料割引の反映月は、公式ページでは開通月、11月23日作成の提供条件書では開通月の翌月と記載が異なります。反映月を確約せず、申込時に公式窓口や契約書面で確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/syukakusai/202611/1123/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202611/1123/pdf/syukakusai_1123.pdf?20261123" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202611/1123/pdf/activationfee-free_202611.pdf?20261123" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.linemo.jp/campaign/paypaycpn_2025/pdf/paypaycpn_2025.pdf?20260715" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件5</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-standard-best-20261116" data-campaign-id="linemo-standard-best-20261116" data-carrier="linemo" data-audiences="mnp new">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">12月6日まで：初回ベストはMNP14,000／新規7,000ポイント</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/7 8:08:56（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>毎月のデータが3～10GBに収まり、オンライン手続きとポイント受取の管理ができる人。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：ベストプランは他社MNPでPayPayポイント14,000円相当、新しい番号で7,000円相当。通常10,000／3,000円相当に週替わり4,000円相当を加えた合計です。別途、条件を満たすと手数料3,850円分の請求割引。</dd></div>
<div><dt>対象者</dt><dd>初めてLINEMOを使う人が、他社から番号を引き継ぐか、新しい番号で契約する場合。</dd></div>
<div><dt>必須条件</dt><dd>11月23日〜12月6日に初回の他社MNPまたは新しい番号で申し込み、申込月の翌月末までに開通。同一名義の複数回線は通常ポイントの原則1回線目が対象です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ソフトバンク・ワイモバイル・LINEモバイルからの移行は対象外。過去にLINEMOを申し込み開通した人、8日間キャンセル、特典判定前の譲渡も対象外。紹介など他のポイント特典とは併用できません。通常特典は同一名義の1回線目が対象です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式の11月23日開始の増額ページからベストプランを選び、現在の携帯会社と適用キャンペーンを確認。紹介リンク経由とは別ルートです。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通月の7カ月後の上旬にMy Menuの登録メールへPayPayポイントコードを送付予定。受取日を含め30日以内にチャージ。手数料割引の反映月は、公式ページでは開通月、11月23日作成の提供条件書では開通月の翌月と記載が異なります。反映月を確約せず、申込時に公式窓口や契約書面で確認してください。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月6日に対象申込の受付終了。期間中に申し込んだ人は開通と受取条件を確認してください。</dd></div>
<div><dt>月額料金</dt><dd>税込990円／月（3GBまで）、3GB超～10GBは税込2,090円／月。国内通話は22円／30秒など別料金。</dd></div>
<div><dt>手数料</dt><dd>11月23日〜12月6日の対象申込は、別の手数料割引条件も満たすと契約事務手数料3,850円分を請求から割引。ポイントと別の請求割引です。</dd></div>
<div><dt>注意点</dt><dd>ポイントは出金・譲渡不可。紹介専用リンクの新規10,000円相当とは併用できません。紹介ルートは今回の手数料割引の対象外なので、ポイント額だけで選ばず支払額を比較してください。手数料割引の反映月は、公式ページでは開通月、11月23日作成の提供条件書では開通月の翌月と記載が異なります。反映月を確約せず、申込時に公式窓口や契約書面で確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/syukakusai/202611/1123/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202611/1123/pdf/syukakusai_1123.pdf?20261123" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202611/1123/pdf/activationfee-free_202611.pdf?20261123" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.linemo.jp/campaign/paypaycpn_2025/pdf/paypaycpn_2025.pdf?20260715" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件5</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-return-standard-20261116" data-campaign-id="linemo-return-standard-20261116" data-carrier="linemo" data-audiences="mnp return">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">12月6日まで：再契約のMNPはV14,000／ベスト6,000ポイント</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/7 8:08:56（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>以前LINEMOを使っていて、今の他社回線から同じ番号で戻りたい人。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：専用ページからの他社MNPで、VはPayPayポイント14,000円相当、ベストプランは6,000円相当。通常6,000／2,000円相当に週替わり8,000／4,000円相当を加えた合計です。別途、条件を満たすと手数料3,850円分の請求割引。</dd></div>
<div><dt>対象者</dt><dd>過去にLINEMOを利用したことがあり、現在の他社回線の番号を引き継いでベストプランまたはベストプランVへ申し込む人も対象です。</dd></div>
<div><dt>必須条件</dt><dd>おかえりだモン専用ページを経由し、11月23日〜12月6日に他社MNPで申し込み、翌月末までに開通。Vから判定月までに一度でも別プランへ変更するとベストプラン額になります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>新しい番号での契約と、ソフトバンク・ワイモバイル・LINEモバイルからの移行は対象外。通常の初回ポイントや紹介特典とは併用不可。8日間キャンセル、特典判定前の譲渡なども対象外です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>「LINEMOおかえりだモンキャンペーン」の専用ページから申し込み、利用中の携帯会社を正しく選びます。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通月の7カ月後の上旬にMy Menuの登録メールへPayPayポイントコードを送付予定。受取日を含め30日以内にチャージ。手数料割引の反映月は、公式ページでは開通月、11月23日作成の提供条件書では開通月の翌月と記載が異なります。反映月を確約せず、申込時に公式窓口や契約書面で確認してください。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月6日に対象申込の受付終了。期間中に申し込んだ人は開通と受取条件を確認してください。</dd></div>
<div><dt>月額料金</dt><dd>ベストプランは3GBまで月990円、3GB超〜10GBは月2,090円。ベストプランVは30GBで月2,970円、1回5分以内の国内通話付き。いずれも税込で、一部通話やオプションは別料金です。</dd></div>
<div><dt>手数料</dt><dd>11月23日〜12月6日の対象申込は、別の手数料割引条件も満たすと契約事務手数料3,850円分を請求から割引。ポイントと別の請求割引です。</dd></div>
<div><dt>注意点</dt><dd>過去の利用者も対象。初回利用者は初回向け増額ルートを比較してください。紹介ポイントや通常の初回ポイントを重ねてもらう企画ではありません。手数料割引の反映月は、公式ページでは開通月、11月23日作成の提供条件書では開通月の翌月と記載が異なります。反映月を確約せず、申込時に公式窓口や契約書面で確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/okaeridamon/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/okaeridamon/pdf/okaeridamon_20260715.pdf" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202611/1123/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202611/1123/pdf/syukakusai_1123.pdf?20261123" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202611/1123/pdf/activationfee-free_202611.pdf?20261123" rel="noopener noreferrer">公式の条件5</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件6</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-20261109-v" data-campaign-id="linemo-20261109-v" data-carrier="linemo" data-audiences="mnp new">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">11/15増額受付終了：ベストプランVのPayPayポイント増額</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/11/16 8:06:11（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>毎月30GBと短い国内通話が必要で、受取までの期間とプラン条件を満たせる人。ポイントのためだけの高いプラン選択は勧めません。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：他社からの乗り換えは20,000円相当（通常12,000＋増額8,000）、新しい番号は14,000円相当（通常6,000＋増額8,000）。いずれも両方の条件を満たした場合です。</dd></div>
<div><dt>対象者</dt><dd>初めてLINEMOを使う人が、他社から番号を引き継ぐか、新しい番号で契約する場合。</dd></div>
<div><dt>必須条件</dt><dd>11月9〜15日にベストプランVへ申し込み、翌月末までに開通。Vの金額を受け取るには、開通月の6カ月後の判定月まで他プランへ変更しないこと。途中で変更するとベストプランの特典額になります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ソフトバンク・ワイモバイル・LINEモバイルからの移行は対象外。過去にLINEMOを申し込み開通した人、8日間キャンセル、特典判定前の譲渡も対象外。紹介など他のポイント特典とは併用できません。通常特典は同一名義の1回線目が対象です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>この特典の公式ページからオンラインで申し込み、申込画面で企画名と現在の携帯会社を確認。通常申込に追加のエントリーは不要です。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通月の7カ月後の上旬に、My Menuの登録メールへPayPayポイントコードを送付予定。受取日を含め30日以内にPayPayにチャージします。</dd></div>
<div><dt>申込期限</dt><dd>2026年11月15日で今回の増額申込受付は終了。期間内申込者は当時の開通・受取条件を確認してください。</dd></div>
<div><dt>月額料金</dt><dd>税込2,970円／月・30GB。1回5分以内の国内通話付き。一部番号・超過通話は別料金。</dd></div>
<div><dt>手数料</dt><dd>通常の契約事務手数料は税込3,850円。通話やオプションは別料金です。</dd></div>
<div><dt>注意点</dt><dd>通常申込のポイント増額と紹介経由の特典は別ルートです。事務手数料や、開通から付与までの月額と合わせて比べてください。ポイントは出金・譲渡できません。 この金額は11月9〜15日の増額分を含む履歴で、11月16日以降の新しい申込には適用しません。通常のプログラム自体が終了した意味ではありません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/syukakusai/202611/1109/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202611/1109/pdf/syukakusai_1109.pdf" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/campaign/paypaycpn_2025/pdf/paypaycpn_2025.pdf?20260715" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/" rel="noopener noreferrer">公式の条件5</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-20261109-best" data-campaign-id="linemo-20261109-best" data-carrier="linemo" data-audiences="mnp new">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">11/15増額受付終了：ベストプランのPayPayポイント増額</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/11/16 8:06:11（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>毎月のデータが3～10GBに収まり、オンライン手続きとポイント受取の管理ができる人。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：他社からの乗り換えは14,000円相当（通常10,000＋増額4,000）、新しい番号は7,000円相当（通常3,000＋増額4,000）。いずれも両方の条件を満たした場合です。</dd></div>
<div><dt>対象者</dt><dd>初めてLINEMOを使う人が、他社から番号を引き継ぐか、新しい番号で契約する場合。</dd></div>
<div><dt>必須条件</dt><dd>11月9〜15日にベストプランへ申し込み、翌月末までに開通。通常のPayPayポイント特典の適用条件も満たしてください。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ソフトバンク・ワイモバイル・LINEモバイルからの移行は対象外。過去にLINEMOを申し込み開通した人、8日間キャンセル、特典判定前の譲渡も対象外。紹介など他のポイント特典とは併用できません。通常特典は同一名義の1回線目が対象です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>この特典の公式ページからオンラインで申し込み、申込画面で企画名と現在の携帯会社を確認。通常申込に追加のエントリーは不要です。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通月の7カ月後の上旬に、My Menuの登録メールへPayPayポイントコードを送付予定。受取日を含め30日以内にPayPayにチャージします。</dd></div>
<div><dt>申込期限</dt><dd>2026年11月15日で今回の増額申込受付は終了。期間内申込者は当時の開通・受取条件を確認してください。</dd></div>
<div><dt>月額料金</dt><dd>税込990円／月（3GBまで）、3GB超～10GBは税込2,090円／月。国内通話は22円／30秒など別料金。</dd></div>
<div><dt>手数料</dt><dd>通常の契約事務手数料は税込3,850円。通話やオプションは別料金です。</dd></div>
<div><dt>注意点</dt><dd>紹介を受けられる人は、ポイントと事務手数料の両方を比べてください。ポイントは出金・譲渡できません。 この金額は11月9〜15日の増額分を含む履歴で、11月16日以降の新しい申込には適用しません。通常のプログラム自体が終了した意味ではありません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/syukakusai/202611/1109/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202611/1109/pdf/syukakusai_1109.pdf" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/campaign/paypaycpn_2025/pdf/paypaycpn_2025.pdf?20260715" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件4</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/" rel="noopener noreferrer">公式の条件5</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-20261109-referral" data-campaign-id="linemo-20261109-referral" data-carrier="linemo" data-audiences="mnp new">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">11/22手数料割引受付終了：紹介ポイント自体は継続</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/11/23 8:08:12（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>家族や知人から紹介リンクを受け取れて、事務手数料を抑えたい人。新しい番号で申し込む人は、通常申込のポイント額と比べてください。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：紹介を受けて初めて利用する人は、対象の他社から乗り換えでPayPayポイント14,000円相当、新しい番号で10,000円相当。紹介経由の条件を満たすと事務手数料3,850円も割引されます。</dd></div>
<div><dt>対象者</dt><dd>紹介者が発行した専用リンクからベストプランまたはベストプランVを申し込む人。ポイントはLINEMOの初回利用者が対象です。</dd></div>
<div><dt>必須条件</dt><dd>専用リンクから11月9〜22日に申し込み、翌月末までに開通。手数料割引には、契約時に事務手数料が発生することが必要です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ソフトバンク・ワイモバイル・LINEモバイルからの移行は紹介ポイントの対象外ですが、手数料割引は対象条件を満たせば適用されます。通常申込の週替わり増額との併用はできません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>紹介者から受け取った専用申込リンクを開き、そのまま手続き。申込時に現在の携帯会社を正しく選んでください。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通月の7カ月後の上旬に、My Menuの登録メールへPayPayポイントコードを送付予定。受取日を含め30日以内にPayPayにチャージします。 手数料割引は請求に反映されます。</dd></div>
<div><dt>申込期限</dt><dd>紹介経由の手数料割引の対象申込は2026年11月22日で受付終了。紹介ポイント企画自体の終了日ではありません。</dd></div>
<div><dt>月額料金</dt><dd>ベストプランは3GBまで月990円、3GB超〜10GBは月2,090円。ベストプランVは30GBで月2,970円、1回5分以内の国内通話付き。いずれも税込で、一部通話やオプションは別料金です。</dd></div>
<div><dt>手数料</dt><dd>割引の条件を満たすと契約事務手数料3,850円が0円。月額料金・通話・オプションは別です。</dd></div>
<div><dt>注意点</dt><dd>表示額は紹介された側のものです。同じ名義の複数回線では、紹介ポイントは原則1回線目。8日間キャンセルや特典付与前の回線譲渡は対象外です。 終了したのは11月9〜22日申込向けの手数料割引との組み合わせです。紹介ポイントの現行条件は開催中の紹介専用リンクの項目で確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/invitation_202407/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/invitation_202407/pdf/activationfee-free_202611.pdf" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-v-free-20261214" data-campaign-id="linemo-v-free-20261214" data-carrier="linemo" data-audiences="mnp new return">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">12月24日まで｜ベストプランVの基本料が2カ月分無料に</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/25 8:12:17（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>月10GBを超えて使う人や、短い電話をよくかける人向けです。普段は3GB以内なら、割引後も月990円で使えるベストプランと比べてください。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：月額基本料から税込2,970円を2カ月間割り引きます。両月とも満額なら計5,940円の請求割引です。ポイントの受取操作はありません。</dd></div>
<div><dt>対象者</dt><dd>新しい番号や乗り換えでベストプランVを契約する人。すでにLINEMOを使っている人も、スマホプラン・ミニプラン・ベストプランからVへ変更すれば対象です。</dd></div>
<div><dt>必須条件</dt><dd>新たに契約する場合は2027年1月31日までに開通。プラン変更なら期間中に変更を申し込み、Vの適用を完了します。同じ月に複数回変更した場合は最後の申込日で判定されます。</dd></div>
<div><dt>対象外・併用条件</dt><dd>紹介ポイントなど、併用可と明記されていないポイント特典の条件も満たすと、基本料割引は対象外です。通常のPayPayポイント、おかえりだモン、2回線まとめて申し込み、契約者向け追加申込はそれぞれの条件を満たせば併用できます。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式サイトでVを申し込みます。利用中の対象プランからはプラン変更を選びます。プラン変更は取り消せず、21時頃以降は翌日受付になる場合があります。</dd></div>
<div><dt>受取時期・方法</dt><dd>新たな契約なら開通の翌月から2カ月間。例えば12月開通なら1月と2月です。プラン変更ならVが適用された月から2カ月間で、通常は申込翌月からです。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月14日〜12月24日の申し込み。新たな契約は申込月の翌月末までに開通。</dd></div>
<div><dt>月額料金</dt><dd>ベストプランVは30GBで通常月2,970円。1回5分以内の対象国内通話付き。開通月は割引対象外で、通話の超過分や有料オプションは別料金です。</dd></div>
<div><dt>手数料</dt><dd>新たな契約の事務手数料は通常3,850円。今回の基本料割引に手数料は含まれません。</dd></div>
<div><dt>注意点</dt><dd>1回線につき1回限り。8日間キャンセルは対象外です。割引中に他プランへの変更を申し込むと翌月分から割引はなくなります。初回ポイントには移行元やプランの維持など別の条件があります。 海外で「海外あんしん定額」を使うには、無料の「世界対応ケータイ」への加入も必要です。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/syukakusai/202612/1214/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1214/pdf/syukakusai_1214.pdf" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-data-3gb-20261207" data-campaign-id="linemo-data-3gb-20261207" data-carrier="linemo" data-audiences="mnp new return">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">12月13日まで：データ追加を毎月最大3GB分割引</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/14 8:10:04（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>契約や旧プランからの切り替え直後の数カ月だけ容量が足りなくなりやすい人。開通月から追加容量が必要なら別の選択を比較してください。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：データ追加購入は通常1GBにつき550円。その料金を毎月3回分まで、対象の3カ月間割引します。追加した分だけ割引され、最初から容量が増える仕組みではありません。</dd></div>
<div><dt>対象者</dt><dd>対象期間にベストプラン／Vを新たに契約する人（乗り換え、新しい番号を含む）と、旧スマホプラン／ミニプランから対象プランへ変更する人。</dd></div>
<div><dt>必須条件</dt><dd>新たな契約では申込月の翌月末までに開通。旧プランからの変更では対象プランへの切り替えを完了し、いずれも割引対象月にデータを追加購入します。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ベストプランとVの間だけの変更は対象外。開通月に買った追加データは対象外。通常ポイントやおかえりだモンの対象特典等とは併用可。紹介ポイントなど併用可と明記されない他のポイント特典は対象外です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>ベストプラン／Vを期間内に申し込むか、対象の旧プラン利用者は公式のプラン変更手続きへ。割引対象月にデータ追加購入の操作をします。</dd></div>
<div><dt>受取時期・方法</dt><dd>新たな契約は開通月の翌月から3カ月。旧プランからの変更は対象プランが適用された月から3カ月。月4回目以降の追加購入や対象期間外は通常どおり有料。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月7日〜13日23:59。プラン変更の21時頃以降の申込は翌日扱いになる場合があります。</dd></div>
<div><dt>月額料金</dt><dd>ベストプランは3GBまで月990円、3GB超〜10GBは月2,090円。ベストプランVは30GBで月2,970円、1回5分以内の国内通話付き。いずれも税込で一部通話・オプションは別料金。</dd></div>
<div><dt>手数料</dt><dd>通常の契約事務手数料は3,850円。別の手数料特典は、その適用条件を確認してください。</dd></div>
<div><dt>注意点</dt><dd>12月13日で申し込みの受付は終了しました。期間内に申し込んだ人の割引対象月は開通日や変更日で決まります。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/syukakusai/202612/1207/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202612/1207/pdf/syukakusai_1207.pdf" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-referral-fee-20261207" data-campaign-id="linemo-referral-fee-20261207" data-carrier="linemo" data-audiences="mnp new">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">12月24日まで：紹介経由の契約事務手数料3,850円割引</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/25 8:12:17（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>紹介リンクから申し込める人で、ポイントだけでなく契約時の負担も抑えたい人。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：契約事務手数料3,850円を請求額から割引します。紹介ポイントとは別の特典です。</dd></div>
<div><dt>対象者</dt><dd>紹介者の専用申込URLからベストプランまたはVへ申し込み、契約事務手数料が発生する人。</dd></div>
<div><dt>必須条件</dt><dd>12月7日〜24日に専用URLから申し込み、申込月の翌月末までに開通します。</dd></div>
<div><dt>対象外・併用条件</dt><dd>専用URL以外、事務手数料が発生しない手続き、8日間キャンセル、付与前の譲渡などは対象外。紹介ポイントと対象の通話・留守電割引は併用可。他のPayPayポイント特典とは併用できず、両方の条件を満たした場合は手数料割引のみ適用されます。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>紹介者が発行した専用URLから、対象プランの申込を完了します。手数料が発生するかも確認してください。</dd></div>
<div><dt>受取時期・方法</dt><dd>公式案内は開通月の料金請求時、提供条件書は開通した月の翌月と記載しています。請求への反映時期は申込前に公式の最新案内を確認してください。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月7日から12月24日の対象申込まで。翌月末までに開通。</dd></div>
<div><dt>月額料金</dt><dd>ベストプランは3GBまで月990円、3GB超〜10GBは月2,090円。ベストプランVは30GBで月2,970円、1回5分以内の国内通話付き。いずれも税込で一部通話・オプションは別料金。</dd></div>
<div><dt>手数料</dt><dd>通常3,850円の契約事務手数料を対象の請求から割引。月額料金や追加オプションは別です。</dd></div>
<div><dt>注意点</dt><dd>ポイント付与には別の条件と受取操作があります。3,850円をPayPayポイントとして足さないでください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/invitation_202407/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/invitation_202407/pdf/activationfee-free_202612.pdf?20261207" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-fee-migration-20261123" data-campaign-id="linemo-fee-migration-20261123" data-carrier="linemo" data-audiences="mnp">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">12月6日まで：ソフトバンクなどから移行は手数料相当の請求割引</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/7 8:08:56（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>ソフトバンク・ワイモバイル・LINEモバイルからLINEMOへ移る予定があり、ポイント対象外でも契約手数料分の負担を減らしたい人。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：契約事務手数料3,850円分の請求割引。ソフトバンク・ワイモバイル・LINEモバイルからの移行は、上記の乗り換えポイント増額の対象ではありません。</dd></div>
<div><dt>対象者</dt><dd>ソフトバンク・ワイモバイル・LINEモバイルから、LINEMOベストプランまたはVへ移行する人。</dd></div>
<div><dt>必須条件</dt><dd>11月23日〜12月6日に対象プランへ申し込み、申込月の翌月末までに開通。事務手数料が発生する契約であること。さらに、開通後、開通月末までに対象回線の電話番号で専用フォームのエントリーを完了してください。</dd></div>
<div><dt>対象外・併用条件</dt><dd>既存LINEMO回線の単なるプラン変更は手数料が発生しないため対象外。紹介ポイント等の併用不可企画、8日間キャンセル、付与までの譲渡も対象外です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式増額・手数料割引ページの移行向け案内から申し込み、開通後に専用フォームでエントリー。エントリー前の申込だけでは条件を満たしません。</dd></div>
<div><dt>受取時期・方法</dt><dd>通信サービスの料金請求から差し引く割引で、PayPayポイントや現金の給付ではありません。手数料割引の反映月は、公式ページでは開通月、11月23日作成の提供条件書では開通月の翌月と記載が異なります。反映月を確約せず、申込時に公式窓口や契約書面で確認してください。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月6日に対象申込の受付終了。期間中に申し込んだ人は開通と受取条件を確認してください。</dd></div>
<div><dt>月額料金</dt><dd>ベストプランは3GBまで月990円、3GB超〜10GBは月2,090円。ベストプランVは30GBで月2,970円、1回5分以内の国内通話付き。いずれも税込で、一部通話やオプションは別料金です。</dd></div>
<div><dt>手数料</dt><dd>通常の事務手数料3,850円分を、条件を満たした回線の請求から割引。通話料・オプション・基本料まで無料にはなりません。</dd></div>
<div><dt>注意点</dt><dd>ソフトバンクなどからの移行にMNP20,000円相当のポイントが付くと誤認しないでください。手数料割引には開通月末までの追加エントリーが必要です。手数料割引の反映月は、公式ページでは開通月、11月23日作成の提供条件書では開通月の翌月と記載が異なります。反映月を確約せず、申込時に公式窓口や契約書面で確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/syukakusai/202611/1123/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202611/1123/pdf/activationfee-free_202611.pdf?20261123" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-20261109-return" data-campaign-id="linemo-20261109-return" data-carrier="linemo" data-audiences="mnp return">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">11/15増額受付終了：過去にLINEMOを使った人も対象：他社からの乗り換え</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/11/16 8:06:11（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>以前LINEMOを使っていて、今の他社回線から同じ番号で戻りたい人。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：専用ページから他社乗り換えし、両方の条件を満たすと、ベストプランVは14,000円相当（通常6,000＋増額8,000）、ベストプランは6,000円相当（通常2,000＋増額4,000）のPayPayポイントです。</dd></div>
<div><dt>対象者</dt><dd>過去にLINEMOを利用したことがあり、現在の他社回線の番号を引き継いでベストプランまたはベストプランVへ申し込む人も対象です。</dd></div>
<div><dt>必須条件</dt><dd>11月9〜15日に専用ページから乗り換えを申し込み、翌月末までに開通。Vの金額には開通月の6カ月後の判定月までプランを変えない条件があります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>新しい番号での申込、ソフトバンク・ワイモバイル・LINEモバイルからの移行、8日間キャンセル、特典判定前の譲渡は対象外。週替わり増額は併用できますが、通常の初回ポイントや紹介特典とは併用できません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>「LINEMOおかえりだモンキャンペーン」の専用ページから申し込み、利用中の携帯会社を正しく選びます。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通月の7カ月後の上旬に、My Menuの登録メールへPayPayポイントコードを送付予定。受取日を含め30日以内にPayPayにチャージします。</dd></div>
<div><dt>申込期限</dt><dd>2026年11月15日で今回の増額申込受付は終了。期間内申込者は当時の開通・受取条件を確認してください。</dd></div>
<div><dt>月額料金</dt><dd>ベストプランは3GBまで月990円、3GB超〜10GBは月2,090円。ベストプランVは30GBで月2,970円、1回5分以内の国内通話付き。いずれも税込で、一部通話やオプションは別料金です。</dd></div>
<div><dt>手数料</dt><dd>通常の契約事務手数料は税込3,850円。通話やオプションは別料金です。</dd></div>
<div><dt>注意点</dt><dd>11月15日の期限は今回の増額分です。増額後の金額には通常特典の条件とプラン条件の両方があります。 この金額は11月9〜15日の増額分を含む履歴で、11月16日以降の新しい申込には適用しません。通常のプログラム自体が終了した意味ではありません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/okaeridamon/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/202611/1109/pdf/syukakusai_1109.pdf" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-20261104-v" data-campaign-id="linemo-20261104-v" data-carrier="linemo" data-audiences="">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">11/8受付終了：ベストプランVのポイント特典＋契約事務手数料無料</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/11/9 7:57:48（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>11月8日までに申し込んだ人が、手数料無料とポイントの条件を確認するための履歴です。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：他社MNPは12,000円相当、新しい番号は6,000円相当のPayPayポイント。別途、契約事務手数料3,850円を割引。</dd></div>
<div><dt>対象者</dt><dd>初めてLINEMOを申し込み、利用開始する人。他社からのMNPまたは新しい電話番号での契約。</dd></div>
<div><dt>必須条件</dt><dd>11/4～11/8に対象プランへ申し込み、申込月の翌月末までに開通。契約事務手数料が発生する申し込みが手数料割引の対象。Vの特典には、開通月の6か月後までVからプランを変更しない条件があります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ソフトバンク・Y!mobile・LINEモバイルからの乗り換え、過去にLINEMOを申し込み利用開始した人は通常ポイント特典の対象外。同一名義の複数回線は原則1回線目。紹介キャンペーン等とは併用不可。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>LINEMO公式オンラインで対象プランに申し込む。現在の携帯会社を正しく選択。通常のMNP・新規申込では専用エントリーは不要。</dd></div>
<div><dt>受取時期・方法</dt><dd>ポイントは開通月の7か月後の上旬予定。My Menuの登録メールへ届くコードを、受取日を含め30日以内にPayPayへチャージ。手数料割引は開通月の料金請求に適用。</dd></div>
<div><dt>申込期限</dt><dd>手数料無料は2026年11月8日で受付終了。期限内の申込は、申込月の翌月末までの開通など当時の条件を確認してください。</dd></div>
<div><dt>月額料金</dt><dd>税込2,970円／月・30GB。1回5分以内の国内通話付き。一部番号・超過通話は別料金。</dd></div>
<div><dt>手数料</dt><dd>通常の契約事務手数料3,850円を、本企画の条件を満たす場合に請求から割引。通話・オプション等の利用料は別。</dd></div>
<div><dt>注意点</dt><dd>11月8日までに申し込んだ人には当時の適用条件が残ります。11月9日以降の申込は、開催中の各特典の案内を確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/syukakusai/202611/1104/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/campaign/js/data.json" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-20261104-best" data-campaign-id="linemo-20261104-best" data-carrier="linemo" data-audiences="">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">11/8受付終了：ベストプランのポイント特典＋契約事務手数料無料</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/11/9 7:57:48（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>11月8日までに申し込んだ人が、手数料無料とポイントの条件を確認するための履歴です。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：他社MNPは10,000円相当、新しい番号は3,000円相当のPayPayポイント。別途、契約事務手数料3,850円を割引。</dd></div>
<div><dt>対象者</dt><dd>初めてLINEMOを申し込み、利用開始する人。他社からのMNPまたは新しい電話番号での契約。</dd></div>
<div><dt>必須条件</dt><dd>11/4～11/8に対象プランへ申し込み、申込月の翌月末までに開通。契約事務手数料が発生する申し込みが手数料割引の対象。Vへの変更などで特典を自動的に上積みできるとは限りません。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ソフトバンク・Y!mobile・LINEモバイルからの乗り換え、過去にLINEMOを申し込み利用開始した人は通常ポイント特典の対象外。同一名義の複数回線は原則1回線目。紹介キャンペーン等とは併用不可。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>LINEMO公式オンラインで対象プランに申し込む。現在の携帯会社を正しく選択。通常のMNP・新規申込では専用エントリーは不要。</dd></div>
<div><dt>受取時期・方法</dt><dd>ポイントは開通月の7か月後の上旬予定。My Menuの登録メールへ届くコードを、受取日を含め30日以内にPayPayへチャージ。手数料割引は開通月の料金請求に適用。</dd></div>
<div><dt>申込期限</dt><dd>手数料無料は2026年11月8日で受付終了。期限内の申込は、申込月の翌月末までの開通など当時の条件を確認してください。</dd></div>
<div><dt>月額料金</dt><dd>税込990円／月（3GBまで）、3GB超～10GBは税込2,090円／月。国内通話は22円／30秒など別料金。</dd></div>
<div><dt>手数料</dt><dd>通常の契約事務手数料3,850円を、本企画の条件を満たす場合に請求から割引。通話・オプション等の利用料は別。</dd></div>
<div><dt>注意点</dt><dd>11月8日までに申し込んだ人には当時の適用条件が残ります。11月9日以降の申込は、開催中の各特典の案内を確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/syukakusai/202611/1104/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/campaign/js/data.json" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.linemo.jp/plan/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-linemo-20261024-point-increase" data-campaign-id="linemo-20261024-point-increase" data-carrier="linemo" data-audiences="">
<summary><span class="campaign-company">LINEMO</span><span class="campaign-offer-title">11/3申込分までのPayPayポイント増額企画</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/11/4 8:06:37（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>既に期間内に申し込んだ人が受取条件を確認するための履歴。現在の申し込みのおすすめ対象にはしません。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：他社MNP・ベストプランVでは通常特典と合わせ最大20,000円相当のPayPayポイント。</dd></div>
<div><dt>対象者</dt><dd>2026年10月24日～11月3日に対象条件で申し込んだ人。</dd></div>
<div><dt>必須条件</dt><dd>対象のポイント企画の適用条件を満たし、申込月の翌月末までに開通。V増額にはプラン変更の制限あり。</dd></div>
<div><dt>対象外・併用条件</dt><dd>11月4日以降の新しい申し込みには、この増額期間の条件を適用しません。移行元・過去の利用・他の特典との併用制限があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>当時の公式申込経路と提供条件に従う。</dd></div>
<div><dt>受取時期・方法</dt><dd>当時の対象ポイント企画の付与時期に準じる。コードは受取日を含め30日以内に受取手続き。</dd></div>
<div><dt>申込期限</dt><dd>申込期間は2026年11月3日まで。申込受付の終了であり、既に申し込んだ人の受取資格が一律に消える意味ではありません。</dd></div>
<div><dt>月額料金</dt><dd>当時の対象プランの料金がかかります。特典額だけで総費用を判断しないでください。</dd></div>
<div><dt>手数料</dt><dd>当時の同時開催企画を含む適用条件に従います。新しい申し込みは現在の企画で確認してください。</dd></div>
<div><dt>注意点</dt><dd>この増額企画の申込受付は終了しました。期間内に申し込んだ人は、当時の開通期限・付与時期を公式条件で確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.linemo.jp/campaign/syukakusai/202610/1024/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.linemo.jp/campaign/syukakusai/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.linemo.jp/campaign/js/data.json" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-ahamo-iphone16-ah00089-20261120" data-campaign-id="ahamo-iphone16-ah00089-20261120" data-carrier="ahamo" data-audiences="mnp">
<summary><span class="campaign-company">ahamo</span><span class="campaign-offer-title">iPhone 16（128GB）購入時の追加ポイント</span><span class="campaign-status">開催状況を確認中</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/24 8:12:01（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>購入を検討中の方は、追加ポイントを見込まずに端末代を比較してください。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：期間・用途限定dポイント10,000ポイントを後日進呈。端末の注文時に10,000円値引きされる仕組みとは異なります。</dd></div>
<div><dt>対象者</dt><dd>ahamo公式サイトで他社から番号を引き継いで乗り換え、その申込と一緒にiPhone 16の128GBモデルを購入する人。</dd></div>
<div><dt>必須条件</dt><dd>従来は期間中の端末購入と乗り換え・開通、進呈時のdポイントクラブ会員資格が必要でした。現在は申し込めることを確認できていません。</dd></div>
<div><dt>対象外・併用条件</dt><dd>新しい番号、SIMのみ、既存回線の機種変更、JALモバイルオプション同時申込は対象外。SIMのみの20,000ポイントとは条件が異なるため合算できません。他企画との重複不可の場合は本特典が優先されます。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>ahamo公式サイトでiPhone 16（128GB）を選び、他社からの乗り換えと同時に購入。規約の進呈条件は購入・開通で、別のエントリーは記載されていません。</dd></div>
<div><dt>受取時期・方法</dt><dd>条件を満たした月の翌月を予定。回線に紐づくdアカウントに付与され、進呈から3カ月で失効します。1回線・1アカウントにつき各1回まで。</dd></div>
<div><dt>申込期限</dt><dd>以前の案内では2027年1月11日まで。12月24日に公式の割引ページで追加ポイントの案内を確認できず、受付状況は確認中です。</dd></div>
<div><dt>月額料金</dt><dd>2026年12月1日からの基本料金は、40GBまで月3,135円、60GBまで月4,125円、120GBまで月5,115円。5分以内の国内通話付き。超過分や対象外の通話は別料金です。 端末代は別に必要です。</dd></div>
<div><dt>手数料</dt><dd>オンラインの乗り換え事務手数料は0円。分割・返却型の購入では申込画面で返却条件や支払総額を確認してください。</dd></div>
<div><dt>注意点</dt><dd>12月24日の公式商品ページでは128GBが全色在庫切れです。5G WELCOME割の端末値引きと追加ポイントは別です。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://ahamo.com/special/lp/5g-welcome_wari.html#anc-iphone-16" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://ahamo.com/plan/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://ahamo.com/products/iphone/iphone-16/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-ahamo-certified-ah00091-20261201" data-campaign-id="ahamo-certified-ah00091-20261201" data-carrier="ahamo" data-audiences="mnp">
<summary><span class="campaign-company">ahamo</span><span class="campaign-offer-title">12月1日〜15日分の受付終了｜認定リユースiPhone 15／15 Pro</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/16 8:10:19（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>期間内に開通した人は、購入した容量とランク、進呈先のアカウントを確認してください。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：期間・用途限定のdポイント10,000ポイントを後日進呈します。端末代の値引きとは別です。</dd></div>
<div><dt>対象者</dt><dd>ahamo公式サイトで他社から番号を引き継ぐ人。対象はドコモ認定リユース品のiPhone 15（128GB、ランクA+・A・B）とiPhone 15 Pro（256GB、ランクA・B）のみです。</dd></div>
<div><dt>必須条件</dt><dd>2026年12月1日〜15日の間に、乗り換えと同時に対象端末を購入し、開通まで済ませた人が対象です。進呈時もdポイントクラブの会員であることが必要です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>新しい番号での契約、ドコモ系プランの利用中の機種変更・端末購入、キャンセルや返品、iPhone 15 ProのランクA+は対象外です。同時期の他特典と重複できない場合があるため、合算する前に公式で確認してください。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>ahamo公式サイトでの同時購入が条件でした。別途エントリーの記載はありません。</dd></div>
<div><dt>受取時期・方法</dt><dd>2027年1月末予定。対象のahamo回線とひも付くdアカウントに進呈します。有効期間は進呈から94日間で、1回線・1アカウントにつきそれぞれ1回までです。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月1日〜15日。対象端末の購入と開通の両方が期限内です。</dd></div>
<div><dt>月額料金</dt><dd>40GBまで月3,135円、60GBまで月4,125円、120GBまで月5,115円。5分以内の国内通話付き。超過分や対象外の通話、端末代は別です。</dd></div>
<div><dt>手数料</dt><dd>オンラインの乗り換え事務手数料は0円。端末代は機種・容量・ランクを選んだときの申込画面で確認してください。</dd></div>
<div><dt>注意点</dt><dd>12月16日以降の注文には、この回の特典を含めていません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://ahamo.com/special/lp/docomocertified_guide/cp/01.html" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://ahamo.com/special/lp/docomocertified_waribiki.html" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://ahamo.com/plan/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-povo-lawson-craftboss-20261228" data-campaign-id="povo-lawson-craftboss-20261228" data-carrier="povo" data-audiences="">
<summary><span class="campaign-company">povo</span><span class="campaign-offer-title">ローソンのシール付きクラフトボス：コード入力で0.1GBを24時間</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/29 8:09:08（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>普段から対象の飲料を買う人が、外出中に少しだけ通信量を足したいときに向きます。動画を長く見るには、確実にもらえる0.1GBだけでは足りません。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：対象飲料のシールのコードを入力すると0.1GB（24時間）が使えます。追加の30GB（30日間、10人）、5GB（30日間、100人）、使い放題（1時間、25,000人）は抽選です。</dd></div>
<div><dt>対象者</dt><dd>日本国内に住むpovo2.0利用者。契約中の人も対象で、乗り換えは不要です。新しく契約する場合は、入力前に登録とSIMの有効化を済ませます。</dd></div>
<div><dt>必須条件</dt><dd>ローソンで応募シール付きの対象商品を購入し、期限までにコードを適用します。対象品はなくなり次第終了。シールをすでに持っている人も、入力は1人1回です。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ローソンストア100、Lミニマート、シールのない商品は対象外です。対象商品はなくなり次第終了。他の特典と併用できない場合があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>povo2.0アプリの「プロモコード」にシールのコードを入力。抽選にも自動で応募できます。新規登録用のキャンペーンコードとは入力場所が異なります。</dd></div>
<div><dt>受取時期・方法</dt><dd>0.1GBは適用直後から24時間。当選者には12月8日以降、順次登録メールへ追加コードが届きます。追加分の入力は2026年12月31日23:59までです。</dd></div>
<div><dt>申込期限</dt><dd>シールのコード入力は2026年12月28日23:59で終了。当選者の追加コードは12月31日23:59まで。</dd></div>
<div><dt>月額料金</dt><dd>基本料は月0円。対象飲料の代金は別です。データ専用は契約時に初回のデータ購入が必要です。通話やSMSは別料金です。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は原則0円。過去1年以内に同一名義で累計5回線以上の申込歴がある場合、6回線目以降は1回線3,850円。</dd></div>
<div><dt>注意点</dt><dd>12月31日まで入力できるのは、抽選に当たった人にメールで届く追加コードです。商品シールのコードは対象外です。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://povo.jp/campaign/detail/suntory_2026/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://povo.jp/spec/detail/" rel="noopener noreferrer">公式の条件2</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-povo-data-increase-20261126" data-campaign-id="povo-data-increase-20261126" data-carrier="povo" data-audiences="mnp new return">
<summary><span class="campaign-company">povo</span><span class="campaign-offer-title">11月30日まで：年額データ増量祭は最大15GB追加</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/1 8:08:47（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>1年分のデータをまとめて買うつもりのpovo利用者。365日で使える量と支払額を比べ、多く使う人は同じ26,400円で15GB増える375GBが候補です。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：365日分のデータが購入時に増量。60GB→63GB、120GB→125GB、360GB→375GB。いずれも対応する通常商品の価格は据え置きです。</dd></div>
<div><dt>対象者</dt><dd>povo2.0の「通話＋データ」で、期間内に対象のデータ追加商品を購入する人。既存利用者も対象で、増量自体に乗り換えは不要です。データ専用プランでは「データ専用初回」と表示された対象商品の初回購入が対象です。</dd></div>
<div><dt>必須条件</dt><dd>期間内に、povoアプリなど公式が指定する購入画面で「増量中」と表示された対象商品を選んで購入を完了してください。回線開通や初回購入が必要な人は、購入期限に間に合うよう手続きします。</dd></div>
<div><dt>対象外・併用条件</dt><dd>既に買った通常商品のあとからの増量や、有効期間の延長はありません。データ専用プランは本気割の還元対象外。「通話＋データ」の375GBは対象の360GBの増量版で、本気割の乗り換え・開通後7日以内購入・au ID連携等を別途満たした場合に還元対象です。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式の増量祭ページから対象商品を確認し、公式アプリ等で購入。増量分の受け取りエントリーの記載はありません。</dd></div>
<div><dt>受取時期・方法</dt><dd>増量後の容量を購入時に受け取り、有効期間は365日。24時間を1日とし、当面は満了日の23:59:59まで使えます。本気割を併用した場合のau PAY残高は別途、SIM有効化の翌月末まで。</dd></div>
<div><dt>申込期限</dt><dd>2026年11月30日23:59（購入受付終了）</dd></div>
<div><dt>月額料金</dt><dd>基本料0円とは別に、63GBは13,200円、125GBは21,600円、375GBは26,400円を一括で支払います。Amazonプライム1年付きはそれぞれ16,700円、25,100円、29,900円。通話やSMSは別料金です。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は原則0円。同一名義で直近1年間に累計6回線目以降は1回線3,850円。既存利用者が増量商品を買う支払いは商品代です。</dd></div>
<div><dt>注意点</dt><dd>375GBを26,400円で購入し本気割の全条件を満たすと、au PAY残高13,200円相当が別に還元されます。63GB・125GBの購入や、データ専用の初回購入にも同じ還元が付くと考えないでください。購入した商品ごとに有効期限が進みます。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://povo.jp/campaign/detail/data-increase_2026_11/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://povo.jp/topping-list/detail/375G_365d_ext-cp/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://povo.jp/campaign/detail/mnp_aupay_cpn_2025_05/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://povo.jp/spec/detail/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-rakuten-card-3452-20261120" data-campaign-id="rakuten-card-3452-20261120" data-carrier="rakuten" data-audiences="mnp new">
<summary><span class="campaign-company">楽天モバイル</span><span class="campaign-offer-title">楽天カード会員向け：初回の回線契約20,000ポイント</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/22 8:12:21（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>受付期間中に申し込んだ楽天カード会員が、開通と通話の期限を確認するための記録です。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：条件を満たした回線の初回契約に、楽天の期間限定ポイント20,000ポイント（4,000×5回）。楽天カードの入会・利用で受け取れる別の特典はこの金額に含めません。</dd></div>
<div><dt>対象者</dt><dd>2026年12月末時点で有効な対象楽天カードを保有し、初めて楽天回線の音声プランを新しい番号または他社MNPで契約する楽天会員。U-NEXT付きプランも対象ですが、下記月額は通常プランの例です。</dd></div>
<div><dt>必須条件</dt><dd>12月31日23:59までに開通し、申込回線のRakuten Linkから10秒以上の対象通話を完了。楽天モバイルと対象カードに紐づく楽天IDが同じで、12月末時点でもカードが有効である必要があります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>再契約、データ専用・プラン変更、専用経路以外・クーポン未適用、ID不一致、未納、不備、期限超過は対象外。紹介1784・通常初回特典とは合算不可。端末特価2178・2808・2938・2961・3090・3186・3419・3420などが優先される場合は本ポイントは付きません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>受付は終了しました。申し込み済みの方は、専用ページから手続きし、対象のクーポンが適用されたか確認してください。</dd></div>
<div><dt>受取時期・方法</dt><dd>2027年2月から6月まで各月末ごろに4,000ポイントずつ。各回の有効期限は付与日の3カ月後の月末です。カード新規入会分は別の進呈条件・時期です。</dd></div>
<div><dt>申込期限</dt><dd>Web受付は2026年12月21日10時、店頭受付は12月20日の閉店時に終了しました。申込済みの方は12月31日23:59までに開通と指定通話を済ませてください。</dd></div>
<div><dt>月額料金</dt><dd>楽天モバイルの通常の音声プラン（動画セット・データ専用を除く）は割引前で3GBまで月1,078円、20GBまで2,178円、20GB超3,278円。国内通話無料はRakuten Link利用などの条件あり。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は累計4回線目まで0円、同一名義で累計5回線目以降は3,850円。回線利用開始から1年以内の解約では、別途最大1,078円の解約事務手数料がかかる場合があります。</dd></div>
<div><dt>注意点</dt><dd>回線特典は1人1回。対象カード・同一の楽天ID・申込期限を確認してください。楽天カードの新規入会・3回利用の5,000ポイントには別の申込・利用条件があります。端末特価との併用は公式の対象リストに従い、端末購入条件も確認してください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://network.mobile.rakuten.co.jp/campaign/card-mobile-majitoku/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://network.mobile.rakuten.co.jp/guide/commission/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://network.mobile.rakuten.co.jp/campaign/card-mobile-majitoku/top/" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-rakuten-store-3490-20261109" data-campaign-id="rakuten-store-3490-20261109" data-carrier="rakuten" data-audiences="mnp new">
<summary><span class="campaign-company">楽天モバイル</span><span class="campaign-offer-title">11/19増額受付終了：店頭初回契約20,000ポイント</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/11/20 8:04:56（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>11月9〜19日に対象クーポンで店頭申込を済ませ、開通・指定通話やポイントの受取条件を確認したい人。これから申し込む人のおすすめには含めません。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：条件を満たした新しい番号の契約・他社からの乗り換えに、楽天の期間限定ポイント20,000ポイント。</dd></div>
<div><dt>対象者</dt><dd>楽天モバイルショップで、楽天回線の通常の音声プランを初めて契約する楽天会員。動画セットも対象ですが、下の月額は通常プランです。</dd></div>
<div><dt>必須条件</dt><dd>店頭で申込後、2026年12月31日23:59までに利用を開始し、対象回線でRakuten Linkから10秒以上発信します。0570など指定の対象外番号は除きます。</dd></div>
<div><dt>対象外・併用条件</dt><dd>オンライン申込、再契約、データ専用、プラン変更、未納、開通・通話期限を過ぎた場合などは対象外。紹介・通常の初回ポイントや銀行連携の特典とは併用不可。端末特典は公式の併用可リストを確認してください。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>店頭での申込開始時に公式ページに載っているクーポンコードを本人が入力し、手続き完了前に表示を確認。後からの入力はできません。</dd></div>
<div><dt>受取時期・方法</dt><dd>2027年2月から5カ月間、毎月末ごろに4,000ポイントずつ進呈。各回の有効期間は付与日を含め3カ月です。</dd></div>
<div><dt>申込期限</dt><dd>20,000ポイントへの増額申込は2026年11月19日の各店閉店で受付終了。期間内申込者の開通・指定通話は12月31日23:59まで。</dd></div>
<div><dt>月額料金</dt><dd>楽天モバイルの通常の音声プラン（動画セット・データ専用を除く）は割引前で3GBまで月1,078円、20GBまで2,178円、20GB超3,278円。国内通話無料はRakuten Link利用などの条件あり。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は累計4回線目まで0円、同一名義で累計5回線目以降は3,850円。回線利用開始から1年以内の解約では、別途最大1,078円の解約事務手数料がかかる場合があります。</dd></div>
<div><dt>注意点</dt><dd>一人1回。店頭で手続きを完了する前にクーポンコードを確認してください。来店や見積もりだけの抽選は別企画です。 20,000ポイントへの期間限定増額は11月19日の各店閉店で申込受付終了です。店頭の特典すべてが終了した意味ではありません。11月20日以降の新しい申込にこの増額条件は適用しません。期間内申込者には開通・指定通話・分割付与の条件が残ります。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://network.mobile.rakuten.co.jp/campaign/shop-limited-application/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://network.mobile.rakuten.co.jp/guide/commission/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-rakuten-bank-3456-20261109" data-campaign-id="rakuten-bank-3456-20261109" data-carrier="rakuten" data-audiences="mnp new">
<summary><span class="campaign-company">楽天モバイル</span><span class="campaign-offer-title">11/18 10時受付終了：楽天銀行連携の回線契約20,000ポイント</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/11/19 10:49:42（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>受付期間内に専用Webページから申し込み済みで、開通・指定通話・口座連携や受取期限を確認したい人。これから申し込む人のおすすめ対象には含めません。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：回線の初回契約に楽天の期間限定ポイント20,000ポイント。広告の最大28,000は、新規口座向けの別条件を満たした場合の合計です。</dd></div>
<div><dt>対象者</dt><dd>楽天銀行の口座を持つか、公式条件に沿って開設し、楽天回線の音声プランを初めて契約する楽天会員。新しい番号と他社からの乗り換えが対象。動画セットも対象ですが、下の月額は通常プランです。</dd></div>
<div><dt>必須条件</dt><dd>12月31日23:59までに利用開始、Rakuten Linkから10秒以上の対象通話、回線の申込と同じ楽天IDで、楽天銀行のハッピープログラム（楽天IDと口座の連携）を完了。11月9日23:59時点で銀行口座の開設も申込もしていなかった人は、指定の口座開設企画を経由します。</dd></div>
<div><dt>対象外・併用条件</dt><dd>店頭、アプリ内で完結した申込、クーポン未適用、再契約・データ専用は対象外。紹介・通常の初回特典・店頭20,000ポイントは併用不可。端末の特典は公式の併用条件を確認してください。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>専用ページの申込ボタンからWebで開始。本人確認でアプリに移動した場合はWebに戻り、完了前にクーポンが適用されていることを確認。</dd></div>
<div><dt>受取時期・方法</dt><dd>回線契約分は2027年2月から5カ月間、毎月末ごろに4,000ポイントずつ。各回は付与日の3カ月後の月末まで使えます。銀行分は別に受取手続きが必要です。口座開設分は2027年2月、ボーナス金利条件分は3月に銀行の画面で受け取ります。</dd></div>
<div><dt>申込期限</dt><dd>2026年11月18日10:00に新しい申込の受付は終了。期間内申込者の開通・指定通話・口座連携は12月31日23:59まで。</dd></div>
<div><dt>月額料金</dt><dd>楽天モバイルの通常の音声プラン（動画セット・データ専用を除く）は割引前で3GBまで月1,078円、20GBまで2,178円、20GB超3,278円。国内通話無料はRakuten Link利用などの条件あり。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料は累計4回線目まで0円、同一名義で累計5回線目以降は3,850円。回線利用開始から1年以内の解約では、別途最大1,078円の解約事務手数料がかかる場合があります。</dd></div>
<div><dt>注意点</dt><dd>銀行分の最大8,000ポイントは、新規口座開設、アプリの初期設定、ATMまたは他行から一度に5万円以上の入金などで4,000ポイント。さらに指定の支払い設定、公式アカウントのフォロー、ボーナス金利へのエントリーなどを満たすと4,000ポイントです。 公式ページで2026年11月18日の終了案内を確認しました。新しい申込は対象外です。期間内に申込済みでも、残る必須条件や受取手続きは別途必要です。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://network.mobile.rakuten.co.jp/campaign/bank-mobile-joint/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://network.mobile.rakuten.co.jp/fee/saikyo-plan/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://network.mobile.rakuten.co.jp/guide/commission/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-ymobile-sim-5-20261102" data-campaign-id="ymobile-sim-5-20261102" data-carrier="ymobile" data-audiences="mnp new">
<summary><span class="campaign-company">Y!mobile</span><span class="campaign-offer-title">12月1日14:59まで：他社MNPはS・M・Lとも15,000ポイント</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/2 8:13:04（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>店舗サポートのある回線へMNPしたい人。ソフトバンク系以外からの乗り換えで、家族・光回線の割引条件も自分で確認できる人。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：期間中の対象MNPはシンプル3 S・M・LともPayPayポイント15,000円相当（Sの通常5,000円相当に期間限定増額）。新しい番号ではSは対象外、M/Lは5,000円相当。使用者5～18歳の対象新規M/Lは別の5,000円相当増額と合わせて10,000円相当。</dd></div>
<div><dt>対象者</dt><dd>公式オンラインストアでSIM・eSIMのみをシンプル3 S/M/Lで契約し、同時にデータ増量オプションへ加入する個人。</dd></div>
<div><dt>必須条件</dt><dd>開通まで完了し、開通月の翌々月末までに届いたPayPayポイントコードをチャージ。過去の同オンラインストアでの還元歴も確認してください。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ソフトバンク・LINEMO・LINEモバイルのソフトバンク回線および同回線MVNOからの移行、増量オプションなし、未納・キャンセル等は対象外。同一名義・使用者は1回線のみ、他企画と併用できない場合があります。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式オンラインストアのSIM専用ページから申し込み。契約時に対象プランとデータ増量オプションを選択。U18増額は対象年齢の使用者登録が必要です。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通月の翌々月初頃、SMS等でコード送付。同月末までにPayPayへチャージし、期限超過時は再発行されません。</dd></div>
<div><dt>申込期限</dt><dd>S増額の対象申込は2026年11月20日10:00～12月1日14:59（日本時間）。通常企画やU18増額の終了日とは別です。</dd></div>
<div><dt>月額料金</dt><dd>割引前：S5GB月3,278円、M30GB月4,378円、L35GB月5,478円。増量オプション月550円が別途必要、無料キャンペーンの対象条件・終了後課金を確認。光回線・家族・カードの割引は別条件。</dd></div>
<div><dt>手数料</dt><dd>通常のオンライン契約事務手数料は3,850円。12月1日14:59までにシンプル3 S/M/Lを対象の他社乗り換えまたは新しい番号でオンライン申し込みすると、別の手数料無料企画の対象です。ソフトバンク・LINEMOからの番号移行は、ポイント増額の対象外ですが、手数料無料は申込と同日の専用エントリーが条件です。</dd></div>
<div><dt>注意点</dt><dd>12月1日14:59でSの期間限定増額は終了しました。15:00からのSIM契約キャンペーン5は別の掲載項目で確認できます。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.ymobile.jp/store/sp/sim/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.ymobile.jp/sp/price_info_2026/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.ymobile.jp/store/sp/special_sale/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-docomo-mini-sim-202611" data-campaign-id="docomo-mini-sim-202611" data-carrier="docomo" data-audiences="">
<summary><span class="campaign-company">ドコモ</span><span class="campaign-offer-title">旧ドコモminiのSIMのみ契約特典</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/2 8:13:04（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>受付終了前のドコモminiの条件を振り返りたい人。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：MNPはmini10GBで15,000ポイント、4GBで10,000ポイント。新規番号はどちらも5,000ポイント。いずれも期間・用途限定dポイントを5回に分割。</dd></div>
<div><dt>対象者</dt><dd>ドコモオンラインショップでドコモminiのSIMのみを契約する個人。ドコモやahamoからのプラン変更を、他社MNPとして扱いません。</dd></div>
<div><dt>必須条件</dt><dd>同じdアカウントでエントリーし、エントリー当月または翌月までに契約・開通。開通後のエントリーは開通月末まで。進呈時にdポイントクラブ会員である必要があります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>端末同時購入、過去の同企画特典受取、1回線・1アカウントの複数適用等は対象外。同期間の対象プラン契約向け特典と併用できません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式キャンペーンページからエントリーし、ドコモオンラインショップでSIMまたはeSIMのみを契約。店頭の申し込みは本企画の対象経路ではありません。</dd></div>
<div><dt>受取時期・方法</dt><dd>開通の翌々月から5分割。10GBのMNPは毎月3,000、4GBは2,000、新規は1,000ポイントずつ。各回のポイントは進呈日から94日間有効。</dd></div>
<div><dt>申込期限</dt><dd>ドコモminiの新規申込受付は2026年11月30日で終了。</dd></div>
<div><dt>月額料金</dt><dd>割引前：mini4GB月2,750円、10GB月3,850円。光回線・dカード等の割引には別条件。通話料・オプションは別。12月以降の新規mini2と、このminiの条件を混同しないでください。</dd></div>
<div><dt>手数料</dt><dd>ドコモオンラインショップの新規・MNP契約事務手数料は0円。</dd></div>
<div><dt>注意点</dt><dd>ドコモminiの新規受付は2026年11月30日で終了しました。12月1日提供開始のmini2の特典は、公式条件を確認中です。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://onlineshop.docomo.ne.jp/special/sim-campaign" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.docomo.ne.jp/charge/docomo_mini/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.docomo.ne.jp/support/mnp_subscribe/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-softbank-nenmatsu-mobile-sale-20261214" data-campaign-id="softbank-nenmatsu-mobile-sale-20261214" data-carrier="softbank" data-audiences="mnp">
<summary><span class="campaign-company">ソフトバンク</span><span class="campaign-offer-title">年末大感謝 モバイルセール（端末と回線を同時に申し込む人向け）</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/26 8:11:24（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>回線と一緒にPixel 10aを買い替え、端末を返さずに使い続けたい人向けです。今のスマホを使うなら、SIMだけの特典を見てください。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：Google Pixel 10a（128GB）なら、通常108,720円から43,992円引きで端末代は64,728円です。一括払いか24回払いを選びます。割引額は機種と容量で変わります。</dd></div>
<div><dt>対象者</dt><dd>個人名義で他社からソフトバンクへ番号を引き継ぎ、対象のスマホも一緒に購入する人。LINEモバイルからの乗り換えも対象です。</dd></div>
<div><dt>必須条件</dt><dd>公式オンラインショップで対象の機種・容量・支払回数を選び、期限までに購入を完了します。1人1機種1台まで。提供条件書に料金プランや有料オプションの指定はありません。</dd></div>
<div><dt>対象外・併用条件</dt><dd>ワイモバイル・LINEMOからの移行、新しい電話番号での申込、機種変更、法人契約、店舗受け取りは対象外です。「オンラインショップ割」「U18オンラインショップ割」とは併用できません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>ソフトバンクのセールページから対象機種を選び、他社からの乗り換えと自宅などへの配送を指定します。別途エントリーの記載はありません。</dd></div>
<div><dt>受取時期・方法</dt><dd>一括・24回払いは機種代金の総額から引かれます。48回払いが対象の機種では最初の24回に分けて割り引きます。後日受け取るポイントや受取期限はありません。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月25日15時に終了しました。</dd></div>
<div><dt>月額料金</dt><dd>端末代とは別に回線料金がかかります。例としてテイガク無制限は各種割引前で月8,008円です。</dd></div>
<div><dt>手数料</dt><dd>オンラインで自宅などに配送する場合の契約事務手数料は3,850円です。</dd></div>
<div><dt>注意点</dt><dd>公式ページに終了の案内が出ています。割引額は期間中に購入を完了した場合のものです。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.softbank.jp/mobile/campaigns/list/nenmatsu-mobile-sale/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.softbank.jp/mobile/set/common/pdf/mobile/campaigns/list/nenmatsu-mobile-sale/nenmatsu-mobile-sale.pdf" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://www.softbank.jp/mobile/price_plan/data/teigaku-museigen/" rel="noopener noreferrer">公式の条件3</a> ／ <a href="https://www.softbank.jp/support/faq/view/20471" rel="noopener noreferrer">公式の条件4</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-iijmio-voice-25g-20261104" data-campaign-id="iijmio-voice-25g-20261104" data-carrier="iijmio" data-audiences="">
<summary><span class="campaign-company">IIJmio</span><span class="campaign-offer-title">11/4受付終了：音声25GBの月額割引・データ増量</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/11/5 8:03:44（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>11月4日までに申し込んだ人が当時の特典条件を確認するための履歴。現在の新規申込のおすすめには含めません。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：25ギガ音声プランへ新たに申し込むと、組み合わせた月額割引で最大6カ月月900円、5GB増量で30GB。5ギガ音声プランの月550円は最大3カ月の別条件です。</dd></div>
<div><dt>対象者</dt><dd>ギガプランの25ギガ音声SIM・音声eSIMを新たに申し込む人。初回・追加・MNPが対象で、利用中のギガプランの単なる容量変更とは別です。</dd></div>
<div><dt>必須条件</dt><dd>受付期間中に対象サービス・容量で申し込み、利用開始すること。月額割引は申込時と同一容量・音声機能を特典満了まで継続する条件があります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>JALモバイル・BIC SIM、対象外のデータ・SMS回線、容量変更・解約等は対象外または割引終了。指定する一部キャンペーンとは併用できません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>IIJmio公式Webから音声25ギガを選択。eSIMの初期費用割引は公式Webでの新規申込に限り、量販店パッケージ等は対象外です。</dd></div>
<div><dt>受取時期・方法</dt><dd>月額割引と増量は利用開始月から最大6カ月。初月の月額料金とデータ量は日割り。期間内申込なら利用開始が期間外でも対象ですが、利用開始が必要です。</dd></div>
<div><dt>申込期限</dt><dd>2026年11月4日の申込分まで。端末セット特価の21:59という期限と、このSIM月額企画の受付日を混同しないでください。</dd></div>
<div><dt>月額料金</dt><dd>期間内に申し込んだ人向けの過去条件：通常25GB月2,000円→最大6カ月900円、以後は通常料金。音声通話・通話定額は別申込・別料金。通話定額10分＋の最大6カ月無料は同時申込など別条件です。</dd></div>
<div><dt>手数料</dt><dd>期間内に申し込んだ人向けの過去条件：SIMカード初期費用3,300円＋発行手数料。公式Webの新規eSIMは11/4まで初期費用1,650円（対象機能ごと1名義1回線まで）、プロファイル発行料は同日までの別企画を満たす場合に割引。</dd></div>
<div><dt>注意点</dt><dd>申込受付は2026年11月4日で終了しました。期間内に申し込んだ人は、当時の利用開始・継続・容量変更等の条件を確認してください。受付終了により既存申込者の割引が直ちに失効する意味ではありません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://www.iijmio.jp/campaign/mio.html" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://www.iijmio.jp/gigaplan/esim/" rel="noopener noreferrer">公式の条件2</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-mineo-autumn-fit-20260917" data-campaign-id="mineo-autumn-fit-20260917" data-carrier="mineo" data-audiences="mnp new">
<summary><span class="campaign-company">mineo</span><span class="campaign-offer-title">秋のピッタリ割：音声マイピタ最大6カ月割引</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/1 8:08:47（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>速さより月額を抑えた使い方を選び、最大3Mbpsの通信でも自分の用途に合う人。ポイント管理より請求額の割引を好む人。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：音声マイピタ3GB月880円、7GB・15GB月990円、30GB月1,320円、50GB月2,090円（最大6カ月）。3GB・7GBではパケット放題3Mbpsも条件付きで最大6カ月無料。</dd></div>
<div><dt>対象者</dt><dd>期間中に音声＋データのマイピタを新たに申し込む個人。MNP・新規番号とも対象。既存のシングルタイプからデュアルタイプへの変更は別の適用条件あり。</dd></div>
<div><dt>必須条件</dt><dd>11/30までに申し込み、12/31までにmineo側で申込を承諾できること。3GB・7GBの3Mbps割引は、回線とオプション同時申込など対象条件を満たす必要があります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>法人、対象外コース、同回線での特典再適用等は対象外。割引額の異なるマイピタ・マイそく・シングルへの変更や解約で割引は継続されません。公式規約では他キャンペーン適用中でも本特典を適用するとしています。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>mineoの公式申込経路でマイピタのデュアルタイプを選択。3Mbpsオプションを使う場合は、必要なオプションを別途選択してください。</dd></div>
<div><dt>受取時期・方法</dt><dd>利用開始月から最大6カ月、毎月の請求額を割引。初月は請求額に応じた割引となり、ポイント受取操作はありません。</dd></div>
<div><dt>申込期限</dt><dd>2026年11月30日（申込受付終了）</dd></div>
<div><dt>月額料金</dt><dd>割引終了後は3GB月1,298円、7GB1,518円、15GB1,958円、30GB2,178円、50GB2,948円。3GB・7GBの3Mbpsは無料期間後月385円。15GB以上の同オプションは別条件で無料、申込は必要。通話料は別。</dd></div>
<div><dt>手数料</dt><dd>契約事務手数料3,850円。SIMカード発行料440円、eSIMプロファイル発行料は現在無料（提供プラン・対応端末の確認が必要）。</dd></div>
<div><dt>注意点</dt><dd>3Mbpsは高速データ容量の無制限ではありません。最大速度の制限があり、3日間10GB以上利用時の混雑回避制限もあります。通常料金とオプションの自動課金を含めて比較してください。 データ専用（シングルタイプ）の3GBではパケット放題を申し込めません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://mineo.jp/campaign/cp-20260917-1/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://mineo.jp/price/" rel="noopener noreferrer">公式の条件2</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-mineo-motorola-gift-20261126" data-campaign-id="mineo-motorola-gift-20261126" data-carrier="mineo" data-audiences="mnp new return">
<summary><span class="campaign-company">mineo</span><span class="campaign-offer-title">motorola 5機種の購入で電子マネーギフト1,000〜10,000円分</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/29 8:09:08（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>mineoの回線契約や機種変更を予定し、対象motorolaを買いたい人。低価格機も対象なので、ギフト額より端末代と使い方で機種を選べます。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：電子マネーやポイントに交換して使えるEJOICAセレクトギフト。moto g06は1,000円分、moto g37jは1,500円分、edge 70 fusionとedge 60は5,000円分、razr 60は10,000円分です。</dd></div>
<div><dt>対象者</dt><dd>対象端末をmineoで購入する個人。回線の新規申込（乗り換えまたは新しい番号）と同時購入、既存利用者のプラン・タイプ変更に伴う購入、端末追加購入が対象です。</dd></div>
<div><dt>必須条件</dt><dd>対象機種を受付期間内に申し込み、2027年1月31日までにmineoの受付承諾が必要です。支払い状況で対象外になる場合があります。</dd></div>
<div><dt>対象外・併用条件</dt><dd>法人と、お試し200MBコースへの申込・利用中の対象端末購入は対象外。他の割引は各企画の適用条件を確認してください。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>mineo通信サービスを扱う公式Web、店舗、電話から購入。既にmineoを利用中ならマイページの端末追加購入も対象です。</dd></div>
<div><dt>受取時期・方法</dt><dd>mineoの課金開始月を1カ月目として3カ月目の月末までに、マイページへ付与しメールで通知。交換先と有効期限は受け取った案内を確認してください。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月27日で申し込み終了。申込済みの場合は2027年1月31日までにmineoの受付承諾が必要です。</dd></div>
<div><dt>月額料金</dt><dd>マイピタの音声通話付きは通常3GBで月1,298円、7GBで月1,518円。端末代と通話料は別です。</dd></div>
<div><dt>手数料</dt><dd>新規契約の通常事務手数料3,850円、SIMカード発行料440円。A・DプランのeSIMプロファイル発行料は無料で、SプランはeSIM非対応です。</dd></div>
<div><dt>注意点</dt><dd>ギフトは交換して使います。換金や払い戻しはできません。回線解約時にコンテンツユーザー登録も解除すると、マイページで受け取れなくなります。機種によって端末価格と特典額が違うため、購入総額で比べてください。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://mineo.jp/campaign/cp-20261126/" rel="noopener noreferrer">公式の条件1</a> ／ <a href="https://mineo.jp/price/" rel="noopener noreferrer">公式の条件2</a> ／ <a href="https://mineo.jp/price/mypita/" rel="noopener noreferrer">公式の条件3</a></p>
</div>
</details>
<details class="campaign-offer" id="offer-rakuten-x-christmas-3484-20261209" data-campaign-id="rakuten-x-christmas-3484-20261209" data-carrier="rakuten" data-audiences="">
<summary><span class="campaign-company">楽天モバイル</span><span class="campaign-offer-title">サンタを探せ！クリスマスキャンペーン</span><span class="campaign-status">終了</span><span class="campaign-expand">条件・受取方法</span></summary>
<div class="campaign-offer-body">

<p class="campaign-verified">公式情報の確認 2026/12/24 8:12:01（日本時間）</p>
<dl>
<div><dt>向いている人</dt><dd>期限内に応募した人は、12月下旬に公式アカウントからのダイレクトメッセージを確認してください。</dd></div>
<div><dt>特典</dt><dd>現在のおすすめ対象から外しています。過去の特典：抽選で100人に、楽天の期間限定ポイント5,000ポイント。</dd></div>
<div><dt>対象者</dt><dd>楽天会員で、公開設定のXアカウントを持つ人。楽天モバイルの回線契約は応募条件に含まれません。</dd></div>
<div><dt>必須条件</dt><dd>楽天モバイル公式Xをフォローして12月25日時点まで維持し、当選連絡のDMを受け取れるようにします。</dd></div>
<div><dt>対象外・併用条件</dt><dd>非公開アカウント、期限までにフォローを解除した場合、対象の画像や回答がない場合などは抽選対象外。応募は1人1回です。 公式条件に併用不可のキャンペーンはありません。</dd></div>
<div><dt>申込経路・エントリー</dt><dd>公式の料金シミュレーションでサンタが出た結果画面を保存。公式Xの対象投稿を、保存画像とクリスマスに欲しいものを添えて、応募期間中に引用投稿します。</dd></div>
<div><dt>受取時期・方法</dt><dd>12月下旬ごろ、当選者のXにDM。ポイントギフトの受取操作は2027年3月31日23:59まで。受け取ったポイントは進呈日を含め6カ月有効です。</dd></div>
<div><dt>申込期限</dt><dd>2026年12月23日13:59に応募終了。応募済みの方は当選連絡とポイントの受取期限を確認してください。</dd></div>
<div><dt>月額料金</dt><dd>応募に回線契約や有料プランへの加入は不要です。</dd></div>
<div><dt>手数料</dt><dd>応募に契約事務手数料はかかりません。通信料は利用環境に応じてかかります。</dd></div>
<div><dt>注意点</dt><dd>抽選です。回線を契約しても5,000ポイントの受取が確定するわけではありません。</dd></div>
</dl>
<p class="campaign-sources">出典 <a href="https://network.mobile.rakuten.co.jp/campaign/x/christmas2026/" rel="noopener noreferrer">公式の条件1</a></p>
</div>
</details></details>
</section>
{/* mobile-campaigns:end */}

<CharacterDialogue
  image="/images/characters/duo_talk_half.webp"
  lines={[
    { speaker: "ひまり", text: "2万ポイントって書いてあるけど、私も受け取れるの？" },
    { speaker: "らぼまる", text: "まず契約方法を選んで、対象と条件の列を見よう。特典額と毎月の支払いを一緒に比べると選びやすいよ。" },
  ]}
/>

## 料金を見直す前に、請求額と使用量を確認しよう

スマホの通信費に、毎月いくら払っていますか。

請求額は見ていても、「自分の使い方なら高いのか、妥当なのか」までは分かりにくいものです。

<p id="campaign-spending-note">総務省統計局の家計消費状況調査による、2025年のスマートフォン・携帯電話などの通信・通話使用料（1世帯あたり月平均）です。</p>

<dl class="campaign-spending" aria-labelledby="campaign-spending-note">
  <div><dt><GuideIcon icon="house" />全世帯</dt><dd>9,129円</dd></div>
  <div><dt><GuideIcon icon="family" />二人以上</dt><dd>11,464円</dd></div>
  <div><dt><GuideIcon icon="person" />単身</dt><dd>5,383円</dd></div>
</dl>

端末代や自宅のインターネット代は別なので、まずは自分の請求書にある「回線料金」を見比べてみてください。

世帯の請求額は、家族の回線数、通話オプション、端末補償などで変わります。

見る順番は次のとおりです。

1. キャリアのアプリや請求書で、回線料金と端末代を分ける
2. 直近3カ月のデータ使用量を見る
3. 通話オプション、補償、動画サービスなどの追加料金を確認する

<Callout kind="facts" title="実際に使ったデータ量を確認">
  <p>毎月3GBを使う人が30GBプランを契約しているなら、容量を見直せます。利用量が月によって大きく変わる人は、多く使う月の料金と、上限に達したときの速度も確認してください。</p>
</Callout>

## SIMだけで申し込める窓口

<MobileCarrierCTA carrier="iijmio" description="利用量に合うギガプランの容量とSIMの発行費用を確認できます。" />

<MobileCarrierCTA carrier="uq" description="トクトクプラン2、コミコミプランバリューの申込条件を確認できます。" />

<MobileCarrierCTA carrier="ymobile" description="正規取扱店Yステーションでシンプル3の申込条件を確認できます。" />

<MobileCarrierCTA carrier="ahamo" description="40GB・60GB・120GBの段階制と、通話や海外利用の条件を確認できます。" />

<div class="campaign-reader-checks">

<section>

<h2 id="campaign-switch-checklist">乗り換え前に確認する5つのこと</h2>

### 1. MNP予約番号が必要か

現在は「MNPワンストップ」に対応した会社同士なら、予約番号なしで移れる場合があります。対応していない組み合わせではMNP予約番号が必要です。予約番号には有効期限があるため、取得後は早めに申し込みます。

### 2. 違約金や端末の残額

回線を解約しても、分割払い中の端末代がなくなるわけではありません。短期解約などで契約解除料が発生する条件も会社ごとに異なるため、マイページと公式の重要事項を確認します。

### 3. 今のスマホに対応しているか

設定画面などでスマホの型番を調べ、[各社の対応端末](#campaign-normal-fees)から、SIMカードまたはeSIMで通話・通信・SMSが使えるか確認します。同じ機種名でも購入元によって仕様が異なります。SIMロックの解除が必要な場合は、購入元の案内を確認してください。

### 4. キャリアメールを残すか

大手キャリアのメールアドレスを使っている場合、解約後も持ち運ぶ有料サービスがあります。銀行、通販、各種ログインに登録したメールを先に洗い出しておくと安全です。

### 5. 支払い方法と本人確認書類

クレジットカードだけでなく口座振替に対応する会社もありますが、条件は同じではありません。契約者名義、支払い名義、本人確認書類の住所が一致しているかも確認します。

</section>

<section>

## よくある質問

### 携帯代は月いくらなら安いですか？

使うデータ量で候補が変わります。まず請求書で端末代・補償・通話定額を分け、[同じデータ量で使える通常料金](#plan-diagnosis)と比べてください。

### 格安SIMにすると電話番号は変わりますか？

MNPを使えば、現在の電話番号を引き継げます。新規契約を選ぶと新しい番号になるため、申し込み画面で「他社から乗り換え」を選びます。

### 3GBで1カ月足りますか？

自宅や職場のWi-Fiが中心で、外ではメッセージ、地図、短時間のSNSが中心なら足りる可能性があります。外で動画を見る、テザリングする、アプリ更新をする人は不足しやすいです。直近3カ月の使用量で判断してください。

### 通信品質を優先するなら大手キャリアのままがいいですか？

必ずしも一択ではありません。大手のオンライン専用プランやサブブランドも候補です。一方、格安SIMは混雑時間帯の体感に差が出ることがあるため、生活圏と利用時間に合うかを確認します。

### 店舗で相談できる安い回線はありますか？

Y!mobile、UQ mobile、楽天モバイルは店舗で申込や契約後の相談ができます。mineoも対応店舗でプラン変更などを受け付けます。来店前に、希望する手続きの料金と予約の要否を確認してください。ahamoはドコモショップで、本人がWebを操作する際の有料サポートを利用できます。

</section>

</div>

<section class="offer-faq">

## 携帯キャンペーンのよくある質問

### 申し込みだけで特典を受け取れますか？

特典によっては、事前エントリーや、期限までの回線開通が必要です。例えばahamoのSIMのみの乗り換え特典は、エントリー、回線の申し込み、利用開始の条件を案内しています。[ahamoの特典進呈条件](https://ahamo.com/special/lp/dpointcp/001.html)

### 昔契約したことがあっても「初めて」の特典を使えますか？

再契約の可否は、キャンペーンごとの過去の契約や適用履歴の条件で判断します。楽天モバイルの「初めてお申し込み」特典では、対象と対象外の条件が案内されています。再契約の場合は「初めて」の表示だけで判断せず、適用条件を確認してください。[楽天モバイルのキャンペーン条件](https://network.mobile.rakuten.co.jp/campaign/mnp/)

### MNP予約番号は必ず必要ですか？

MNPワンストップを使える組み合わせでは、乗り換え先のオンライン手続きから予約番号なしで進められます。使えない場合は、乗り換え元で予約番号を取得します。[NTTドコモのオンラインMNP手続き](https://www.docomo.ne.jp/support/mnp_subscribe/)

</section>

<h2 id="mobile-activation">SIMを受け取ってから<wbr />開通するまで</h2>

1. **切替前の準備** 旧回線で通話や通信ができるうちに、写真・連絡先と再ログインに必要な情報を準備します。
2. **回線の切替** 新しい携帯会社の案内に沿って、番号を引き継ぐ回線切替を行います。SIMカードは同封の案内どおり装着し、eSIMはWi-Fiが使える場所で追加します。
3. **接続の確認** Wi-Fiを切ってモバイル通信を試し、通話とSMSも確認します。つながらないときは、乗り換え先の初期設定・問い合わせ窓口を確認してください。

[eSIMのしくみと使い方](/articles/what-is-esim/)も確認できます。

## まとめ

- [データ量から回線を選び](#plan-diagnosis)、通常料金と初期費用を確認する
- [キャンペーン早見表](#mobile-campaigns)で契約方法を選び、申込期限、適用条件と特典の受け取り方を確認する
- [乗り換え前の確認](#campaign-switch-checklist)で対応端末や今の契約の残額を調べる
- スマホも買う場合は、[乗り換え時のスマホ価格比較](/articles/mnp-smartphone-price-comparison/)で端末代を比べる

## 参考情報

- [総務省統計局「2025年 家計消費状況調査の概要」](https://www.stat.go.jp/data/joukyou/2025ar/gaiyou/pdf/25gaiyou.pdf)
- [IIJmio「ギガプラン」](https://www.iijmio.jp/gigaplan/)
- [日本通信SIM「合理的なスマホ料金」](https://www.nihontsushin.com/)
- [Y!mobile「月額基本使用料変更のお知らせ」](https://www.ymobile.jp/jusetsu/jusetsu04/)
- [UQ mobile「料金プラン」](https://www.uqwimax.jp/mobile/plan/)
- [ahamo「料金プラン」](https://ahamo.com/plan/)
- [楽天モバイル「料金プラン」](https://network.mobile.rakuten.co.jp/fee/saikyo-plan/)
- [povo「トッピング一覧」](https://povo.jp/topping-list/)
- [LINEMO「料金プラン」](https://www.linemo.jp/plan/)
- [mineo「料金表」](https://mineo.jp/price/)
- [NTTドコモ「MNPを利用した解約」](https://www.docomo.ne.jp/support/mnp_subscribe/)
