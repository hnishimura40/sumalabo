# 端末まとめ・iPhone 18 Proの価格保守

既存の「すまラボ 携帯キャンペーン毎日更新」の実行時刻は毎朝8:00（日本時間）。本書の指示文をその定期実行に追記すると、同じ起動で価格ページ2本を確認する。公開記事と価格履歴の変更は最新mainから作成した専用checkoutで行う。

## 1回分の手順

1. 実行ログにはユーザープロファイル配下の .sumalabo/state/price-maintenance/runs/ に実行日時を付けたフォルダーを使う。PowerShellでは $run = Join-Path $env:USERPROFILE (".sumalabo/state/price-maintenance/runs/" + (Get-Date -Format "yyyyMMdd-HHmmss")) で指定する。
2. node scripts/automation/daily-price-maintenance.mjs check $run を実行する。official-mnp.json（掲載行と5社の新規候補の入口）、official-iphone.json（価格・条件の出典）、check.json（巡回結果）を確認する。HTTPの取得成功は候補の検出に使う。同じ機種・容量・申込経路の価格と適用条件を、公式ページの表示を選んで確認する。Windows上でNodeのTLS接続がahamoで失敗する場合は、証明書を通常どおり検証するWindows標準curlへ切り替わる。HTTP 403・認証・画像認証が出た場合はそこで止め、公式に閲覧できる別の出典がある範囲で補完する。確認できなければ行を確認中にする。
3. $run の reviewed.json に { "mnp": { "observations": [] }, "iphone": { "observations": [] } } の形で、公式確認できた行を記録する。端末まとめでは観測の id、outcome（verified / unavailable / ended）、checkedAt、evidenceUrl、evidenceNote、values を入れる。既存行の values は正本と同じ価格・条件・期限・出典。新規行の values は正本と同じ id、carrier、model、storage、normalYen、mnpYen、real、plan、option、eligibility、period、endsAt、officialUrl、termsUrl、specs、specUrl をすべて含める。値引き開始と適用期間を公式条件で確認した行のみ追加する。終了日は分単位の「まで」の場合、その分が終わった次の分の開始時刻を設定する。終了済みの条件の確認には公式告知が必要で、一覧からの消失だけでは終了扱いにしない。
手動で一部の確認結果だけを復旧する場合は、reviewed.json のトップに "scope": "partial" を追加する。照合していない行は維持する。通常の毎朝の実行では全行を対象にする。

4. iPhone側は正本と同じ観測行を使い、各金額・対象・条件・出典と実際の observedAt を入れる。公式確認できない行は status を unconfirmed、prices を null にして理由を記録する。確認結果が得られない行があっても他の行の反映は進める。前回値と確認日時は過去の確認済み観測から表示し、確認中の行は価格比較の順位に入れない。主要な価格の0円・空欄や大幅変動（1万円以上、または1,000円以上かつ20%以上）は反映せず、前回値を保持する。費用が発生しないことを公式で確認した項目の0円は正規の内訳として扱う。
5. node scripts/automation/daily-price-maintenance.mjs review $run (Join-Path $run 'reviewed.json') を実行し、review.json で各ページの更新・失敗・保留・終了件数と理由を確認する。確認済み・確認中・終了の行を独立検品したら同じコマンドに --apply を付けて反映する。掲載額が確認できないものに時刻を付け直さない。確認から48時間を過ぎた行に経過を表示する。変更を検品し、対象を絞ったPRを作成する。マージと本番公開は4:30・8:00の起動処理と競合しない時間帯に、既存の本番公開手順に従う。両方の本番ページで価格・確認日・確認中表示を照合する。
6. 公開を確認できたら node scripts/automation/daily-price-maintenance.mjs record $run <本番mainコミット> を実行する。公開なしなら理由に応じて no-change または blocked を使用する。publication.json がその実行の結果、price-maintenance/latest.json が最新の集計。司令室の既存の毎朝6:30更新がこの集計を取り込む。8:00に走った分は次の司令室更新で表示される。価格・出典の個別記録は非公開の実行フォルダーに置く。

## 既存の8:00定期実行に追記する指示文

> 携帯キャンペーン保守と同じ毎朝8:00の実行に、端末まとめとiPhone 18 Pro 256GBの2本を入れてください。この追記は従来のiPhone 18 Proの価格巡回・反映部分を置き換え、同じ処理を重複実行しません。最新mainの別checkoutで docs/daily-price-maintenance.md の手順1〜6を実施します。端末まとめは、楽天モバイル・ahamo・Y!mobile・UQ mobile・IIJmioの公式オンラインショップを巡回し、価格・適用条件・終了日を行ごとに照合します。新しい値引きは必須項目がすべて公式で確認できた機種のみ追加し、終了済みの価格は外してください。iPhone 18 Proの巡回は同じ実行で継続し、取得失敗の原因を記録して公式で補完します。取得できない行は前回値と確認日を残して確認中にし、他の公式確認済みの行は検品から公開まで進めてください。空欄・0円の価格や大幅変動は公開せず、失敗・保留・更新の数と理由を実行記録に残してください。公式情報の確認・検品、PR、マージ、本番公開、公開確認を行い、publication.json に結果を保存してください。新規の定期実行やWindowsタスクの登録、4:30の夜間パイプラインの変更は不要です。既存の表現方針を適用してください。

## 取得漏れを残さないための確認（毎朝8時）

1. 手順2の直後に `discovery.json` の `pending`、`bands`、`problems` と `official-mnp.json` の `scan.sources` を確認する。従来の5社の入口と掲載行に加え、ahamoの公開価格JSON、ワイモバイルのAndroid・iPhone公開JSON、楽天のAndroid値引き特典2ページ、UQのMNP割引表と機種詳細、IIJmioの新しいセール・のりかえ価格告知を巡回する。すべての端末の網羅を保証するものではない。出典の追加・移転、読み取り失敗、容量別の表示、対象者別条件は公式検索とブラウザで補う。iPhoneの `results[].offers` は取得できなかった出典が影響する機種・容量・販売店を示す。
2. 一括1円、100円以下、1,000円以下、1万円以下の順に、既存表にない会社と機種と容量の組み合わせを当日調べる。外部比較表は見落とし発見にだけ使う。外部のみ、矛盾、在庫不明、価格不明は優先して公式で確認する。外部の価格・説明・リンクを掲載の根拠にしない。空の検索結果、対象外の会社、同じ名前の別容量、販売開始前、色限定、受付終了、中古を区別する。一括と月々の金額、割引額、返却、下取り、ポイントは別々に照合する。
3. 公式で新品の購入経路・在庫、契約区分、移行元、金額、条件、期限、仕様まで確認した新規候補は、既存の全行を残して手順3の `mnp.observations` に追加し、独立検品と公開手順を進める。対象外を公式で確認した候補だけ、`mnp.decisions` に `key`、`outcome: "excluded"`、公式の `url`、`checkedAt`、具体的な `reason` を記録できる。翌日の再検出は妨げない。未確認を除外として消さない。価格の照合が成立しても在庫や掲載条件の確認を省略しない。
4. 巡回は終了コード2で要補完、1で処理障害。2でも記録を開き、確認済みの行は更新できる。`scope: full` は掲載済み全行を調査する指定。公開結果 `status` と、取得結果 `acquisition`（complete、partial、failed）は別に読む。未確認や保留を含む日は公開に成功しても全件確認と報告しない。価格の要確認件数と主な理由を伝える。前日からの未処理は非公開の `mnp-pending.json` から引き継ぐ。確認済みの公開、または変更不要の記録を残すまでは未処理を減らさない。検証時は `SUMALABO_PRICE_RUNS_DIR` も専用の空の保存先に設定し、本番の台帳を上書きしない。
