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
