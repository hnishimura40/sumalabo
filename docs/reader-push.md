# すまラボの新着通知

## 読者の操作

本番トップの「新着記事」または「記事一覧」で「新着通知を受け取る」を押し、端末の確認画面で通知を許可する。同じ場所の「通知を解除する」で登録を削除する。端末・ブラウザごとに登録する。

iPhone・iPadではSafariの共有メニューから「ホーム画面に追加」を選ぶ。「ウェブアプリとして開く」がある場合はオンにし、追加したアイコンから起動して登録する。通知を拒否した場合は、端末やブラウザの通知設定を変更してから開き直す。

## 公開と配信

- 本番のCloudflare Pagesで既存の SUMALABO_REVIEW_KV、VAPID_PUBLIC_KEY、VAPID_PRIVATE_KEY、VAPID_SUBJECT、REVIEW_NOTIFY_SECRET を使う。公開処理にも一致する REVIEW_NOTIFY_SECRET が必要。鍵や購読情報をログに残さない。
- 保存領域は既存KV内の reader:v1:subscription: と reader:v1:batch: に限定する。運営者の購読一覧は参照しない。通知権限はブラウザ側で同一サイトに共有される場合があるため、個別解除はサイトのボタンを使う。読者用ワーカーは /reader-push/sw.js、対象範囲は /reader-push/。
- 標準の npm run deploy:production で更新直前の本番 /reader-feed.json と新ビルドの一覧を比較する。初回や旧一覧を取得できない場合は送らない。確認用URL指定、検証省略、ドライラン、公開失敗時も送らない。直接アップロードだけでは配信処理は動かない。
- 公開検証と事後検査の成功後、新しく一覧に加わった公開時刻到来済みの ready・published 記事だけを送る。更新だけなら送らない。送信APIは本番のビルド、記事の存在、正規URLを再確認する。プレビューURLや任意の文面を受け付けない。
- 15件ごとに処理し、同じ記事・同じページの処理記録を7日間保存する。KVの反映遅延や同時実行に対する完全な重複排除は保証しない。期限切れ、404、410の購読は削除する。配信先の応答が遅い場合も全体で120秒で打ち切り、自動再送はしない。
- 公開結果の steps.readerNotify で配信サービスの受付数 sent、失敗数 failed、失効数 expired を確認する。受付数は端末への到着数とは異なる。通知の警告は記事公開を取り消さない。購読者が増えたときはKV利用量と配信時間を確認する。公開登録APIの大量アクセスにはCloudflare側のレート制限を検討する。

## 確認

```sh
npm run build
node --test tests/sumahon/reader-push.test.mjs tests/sumahon/review-security.test.mjs tests/sumahon/production-deploy.test.mjs tests/sumahon/search-notify.test.mjs
node scripts/sumahon/reader-push-browser-qa.mjs
```

ブラウザ試験はローカルのChromeでビルド済みファイルを読み、通知権限・購読・通信を模擬する。実機確認では本番反映後にテスト端末で登録し、次の通常公開で通知が1回届くこと、タップ先の記事、解除を確認する。確認のためだけに既存読者へ一斉送信しない。
