# 携帯料金と端末価格の掲載範囲

2026年12月5日版。掲載元の一覧は 2026年12月3日の調査ZIP「01_carrier_scope」をもとにした作業用の目録です。掲載欄はすまラボ上の範囲を示します。候補の公式入口は再調査に使い、料金・受付可否・在庫は商品またはプラン単位で確認します。

## 読者の入口

- 今のスマホを使う：[携帯料金とキャンペーン](https://sumalabo.com/articles/mobile-plan-cost-comparison/#plan-diagnosis)。通常料金は data/mobile-sim-plans.mjs を編集し、事業者ごとの確認日、料金、手数料、対応端末、サポートの根拠を記録する。
- 乗り換えと同時に買う：[端末価格と24カ月試算](https://sumalabo.com/articles/mnp-smartphone-price-comparison/)。掲載行の値は data/mnp-device-prices.json。端末を単独で買うときの価格、乗り換え時の直接値引き、返却時の端末負担額、ポイントを個別に扱う。
- 端末だけ買う：[スマホ選び](https://sumalabo.com/categories/smartphone/#device-only)。価格帯、中古、iPhoneとAndroidの既存ガイドへ案内する。

## 販売・契約窓口の目録

| ブランド・窓口 | 公式入口 | 通常料金 | MNP端末価格 |
|---|---|---|---|
| NTTドコモ | [製品](https://www.docomo.ne.jp/product/) | 追加候補 | 商品・返却条件を要確認 |
| au | [オンラインショップ](https://www.au.com/mobile/onlineshop/) | 追加候補 | 番号移行元と返却条件を要確認 |
| ソフトバンク | [製品](https://www.softbank.jp/mobile/products/) | 追加候補 | 買い切りと返却条件を要確認 |
| 楽天モバイル | [製品](https://network.mobile.rakuten.co.jp/product/) | 掲載 | 本店を掲載。楽天市場店は別経路 |
| ahamo | [製品](https://ahamo.com/products/) | 掲載 | 掲載。確認中の行は診断候補から外す |
| Y!mobile | [端末一覧](https://www.ymobile.jp/lineup/) | 掲載 | 本店を掲載。ヤフー店は別経路 |
| UQ mobile | [オンラインショップ](https://shop.uqmobile.jp/shop/lineup/) | 掲載 | 掲載。auへの番号移行価格を混ぜない |
| IIJmio | [端末一覧](https://www.iijmio.jp/device/) | 掲載 | 直販を掲載。BIC SIM・JALモバイルは別経路 |
| mineo | [端末一覧](https://mineo.jp/device/smartphone/) | マイピタを掲載 | 追加候補 |
| LIBMO | [端末セール](https://www.libmo.jp/campaign/sale_tanmatsu/) | 追加候補 | 追加候補 |
| イオンモバイル | [製品](https://aeonmobile.jp/product/) | 追加候補 | 店頭とオンラインの価格を要確認 |
| NUROモバイル | [製品](https://mobile.nuro.jp/product/) | 追加候補 | 取扱機種と販売条件を要確認 |
| HISモバイル | [オンラインショップ](https://onlineshop.his-mobile.com/) | 追加候補 | 新品・中古、販売元を要確認 |
| QTモバイル | [端末一覧](https://www.qtmobile.jp/list/) | 追加候補 | 地域・受付条件を要確認 |
| J:COM MOBILE | [端末一覧](https://www.jcom.co.jp/service/mobile/device/) | 追加候補 | セット割と受付エリアを要確認 |
| BIGLOBEモバイル | [端末](https://join.biglobe.ne.jp/mobile/device/) | 追加候補 | 端末の新規受付を要確認 |
| LinksMate | [端末販売](https://linksmate.jp/terminal/) | 追加候補 | 端末と契約の条件を要確認 |
| BIC SIM | [申込ガイド](https://bicsim.com/guide/) | 追加候補 | 専用の店頭・申込条件を要確認 |
| JALモバイル powered by IIJmio | [JALモバイル](https://www.jalmilelife.jal.co.jp/mobile/) | 追加候補 | IIJmio直販セールの対象外。専用経路を要確認 |
| JALモバイル powered by ahamo | [JALモバイル案内](https://www.jalmilelife.jal.co.jp/mobile/support/) | 追加候補 | マイル連携と端末購入の条件を要確認 |
| 日本通信SIM | [料金](https://www.nihontsushin.com/service/index.html) | 掲載 | 回線比較で案内 |
| LINEMO | [料金](https://www.linemo.jp/plan/) | 掲載 | 回線比較で案内 |
| povo | [トッピング一覧](https://povo.jp/topping-list/) | 30日間の代表額を掲載 | 回線比較で案内 |

地域・特殊経路はZIPの追加候補として保留。ピカラ、KCN、イッツコム、ちゅピCOM、CC9、グリーンシティ、レキオス、CNCI、誰でもスマホ、だれでもモバイル、ジャパネット、スマモバ、エックスモバイル、センターモバイル、LP Mobileは、地域・審査・受付方法の適用範囲を確認してから扱う。

## 端末候補を追加する手順

1. 208機種マスターから用途の穴を探す。価格214行は調査の手掛かりに使う。復元記録、旧価格、海外型番、メーカー公称値、第三者試験は出典と対象型番を維持する。
2. 現行の公式ショップで型番・容量・商品状態・受付表示・価格を確認し、規約の対象プラン・期限と照合する。取扱終了や在庫切れ、出典が一致しない候補は調査記録へ回す。申込ボタンの表示は注文確定時の在庫を保証しない。
3. 必須機能は販売型番を照合して判定する。回線の動作確認は端末仕様のeSIM対応と別に確認する。異なるベンチマークの版やカメラ・バッテリー試験の条件を混ぜない。測定値がなくても、仕様から言える購入判断は根拠を添えてよい。
4. 今回、公式で受付表示を確認した8経路を追加。IIJmioのAQUOS sense11 128GBとnubia Neo 5 GT 5Gは一時在庫切れ表示のため候補に残した。通常料金の確認日はブランド単位で変更する。
5. 価格とキャンペーンの継続確認は[既存の日次手順](daily-price-maintenance.md)と[キャンペーン保守手順](mobile-campaign-maintenance.md)を使う。通常料金は各社の公式改定情報と料金・手数料ページを照合し、確認したブランドの日付だけを更新する。料金未確認の窓口を公開比較へ自動追加しない。
