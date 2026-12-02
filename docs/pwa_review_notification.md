# PWAレビュー画面 + Web Push通知

すまラボ自動化が新しい Preview 記事を作ったとき、iPhone のホーム画面に追加した PWA から記事確認・承認できるようにする仕組みのドキュメント。

## 全体像

```
[Windows タスク / Claude Code]
       │
       │ 自動処理で記事生成・サムネ生成・Preview push・PR作成 完了
       │
       ▼
POST /api/push/notify-review-ready
   (REVIEW_NOTIFY_SECRET 必須)
       │
       ├── KVへ review:item:{slug} と review:index を upsert
       └── KVに保存済みの全 Web Push 購読へ VAPID 署名付きで通知送信
       │
       ▼
[Service Worker] /sw.js
   - push イベントで通知表示
   - notificationclick で /review/ または Preview 記事URLへ遷移
       │
       ▼
[ホーム画面PWA] /review/
   - GET /api/review-items で確認待ち一覧を表示
   - 「記事を見る」ボタンで Preview 記事へ
   - 承認は Preview 記事ページ末尾の「この記事を承認して公開」ボタンから
```

## 構成ファイル

| ファイル | 役割 |
|---|---|
| `public/site.webmanifest` | 運営用。既存インストールの識別子と起動画面は `/review/?utm_source=pwa`、対象範囲は `/review/` |
| `public/reader.webmanifest` | 一般ページのホーム画面追加用。識別子・起動画面は `/` |
| `public/sw.js` | Service Worker。`push` 受信で通知表示、`notificationclick` で画面遷移 |
| `src/pages/review.astro` | 確認待ち記事一覧画面と「通知を有効にする」UI |
| `functions/api/review-items.ts` | GET（一覧）／POST（登録、secret必須） |
| `functions/api/push/subscribe.ts` | Web Push subscription を KV に保存 |
| `functions/api/push/notify-review-ready.ts` | VAPID 署名付きで全購読へ通知。オプションで KV に item 登録 |

## 必要な Cloudflare 環境変数

Cloudflare Pages → Settings → Environment variables（Production と Preview の両方に登録推奨）

| 変数名 | 必須 | 用途 |
|---|---|---|
| `SUMALABO_REVIEW_KV` | 必須（KV binding） | review items と push subscriptions の保存先 |
| `REVIEW_NOTIFY_SECRET` | 必須 | 自動処理側がレビュー登録・通知送信 API を呼ぶときの共有秘密 |
| `VAPID_PUBLIC_KEY` | 必須 | base64url、未圧縮 P-256 公開鍵（65バイト、先頭 0x04） |
| `VAPID_PRIVATE_KEY` | 必須 | base64url、P-256 秘密鍵スカラー（32バイト） |
| `VAPID_SUBJECT` | 必須 | VAPID JWT の `sub`。`mailto:you@example.com` または `https://sumalabo.com/` 等 |

### VAPID鍵の作り方（一例）

ローカルで `web-push` CLI が使える環境なら：

```
npx web-push generate-vapid-keys
```

出力された `Public Key` / `Private Key` を Cloudflare の環境変数に設定する。

### KV namespace の作成と binding

```
wrangler kv:namespace create SUMALABO_REVIEW_KV
# → 生成された id をメモ
```

Cloudflare Pages の Settings → Functions → KV namespace bindings に
`Variable name: SUMALABO_REVIEW_KV` で id を紐付け。

## iPhoneでホーム画面に追加する手順

1. Safariで `https://sumalabo.com/review/` を開く（または本番ドメインの `/review/`）
2. 共有メニュー → 「ホーム画面に追加」
3. 名前「すまラボレビュー」を確認して追加
4. ホーム画面のレビュー用アイコンをタップ → 全画面PWAとして起動

## 通知を許可する手順

1. ホーム画面PWAで `/review/` を開く（スタートURLが `/review/` なので起動と同時）
2. 「通知を有効にする」ボタンをタップ
3. iOS の権限ダイアログで「許可」をタップ
4. 「通知を有効にしました。」のステータスが出れば購読完了
5. 以降、自動処理が通知トリガーAPIを叩くと iPhone のロック画面・通知センターに通知が出る
6. 通知をタップ → PWAが開き `/review/` または該当 Preview 記事へ遷移

注意：

- **iOS/iPadOS 16.4 以降のホーム画面追加版PWAでのみ通知可**。Safariブラウザの通常タブでは通知不可。
- 初回の権限ダイアログは「通知を有効にする」をタップしたユーザー操作の中で出る必要がある（自動で出ない）。

## 自動処理側からの呼び出し

### CLI から（推奨）

`scripts/run/notify-review-ready.mjs` を直接または `npm run sumahon:notify-review-ready` 経由で実行する。`REVIEW_NOTIFY_SECRET` は環境変数から読まれる。

```
REVIEW_NOTIFY_SECRET=<secret> \
npm run sumahon:notify-review-ready -- \
  --slug 202605-xxx \
  --title "..." \
  --branch preview/xxx \
  --previewUrl "https://<host>/articles/202605-xxx/" \
  --prUrl "https://github.com/.../pull/N" \
  --thumbnail "/images/thumbnails/202605-xxx.png" \
  --sourceCheckPassed true
```

`logs/preview/{slug}.notify.json` にAPIレスポンスが保存され、終了コードは以下のとおり：

- `0` … 通知送信成功（API側 `ok: true`）
- `2` … 通知が送れなかったが致命ではない（`REVIEW_NOTIFY_SECRET` 未設定、接続失敗、401など）
- `1` … 引数エラー等で実行不能

呼び出し元（Windowsタスク等）は `2` を **warning** として扱い、後続を継続できる。

### `article:import-generated` からの自動呼び出し

`npm run article:import-generated` の **commit/push 完了直後** に、内部で `notifyReviewReady()` がベストエフォートで呼ばれる。失敗してもimport自体は成功扱いのまま継続する。`logs/preview/{slug}.notify.json` に結果を保存し、最終出力JSONに `notifySent` / `notifySkipped` / `notifySubscribers` / `notifyDelivered` / `notifyFailed` / `notifyLogPath` が含まれる。

ローカルから実行する場合、以下の環境変数を設定しておく：

```
REVIEW_NOTIFY_SECRET=<secret>            # 必須（未設定だと自動でskipされる）
REVIEW_NOTIFY_API_URL=https://sumalabo.com/api/push/notify-review-ready  # 任意（既定この値）
SUMALABO_PREVIEW_BASE_URL=https://sumalabo.com  # 任意（previewUrl組立用）
SUMALABO_PR_URL=https://github.com/hnishimura40/sumalabo/pull/123  # 任意（既知ならcommit時に渡せる）
```

## Windows タスクからの直接呼び出し（手動 / 緊急用）

`article:import-generated` 経由で通知がスキップされたとき、または別フローで通知だけ送りたいときに使う。

PowerShell の例：

```powershell
$secret = $env:REVIEW_NOTIFY_SECRET
$body = @{
  item = @{
    slug = "202605-iphone-18-pro-dynamic-island-top-left-rumor"
    title = "iPhone 18 Pro、Dynamic Islandはあんまり変わらない？普通の人向けに要点を整理"
    branch = "preview/iphone-18-dynamic-island-rumor"
    previewUrl = "https://<preview-host>/articles/202605-iphone-18-pro-dynamic-island-top-left-rumor/"
    prUrl = "https://github.com/hnishimura40/sumalabo/pull/17"
    thumbnail = "/images/thumbnails/202605-iphone-18-pro-dynamic-island-top-left-rumor.png"
    status = "review"
    sourceCheckPassed = $true
  }
} | ConvertTo-Json -Depth 4

Invoke-RestMethod -Method Post -Uri "https://sumalabo.com/api/push/notify-review-ready" `
  -Headers @{ "X-Notify-Secret" = $secret; "Content-Type" = "application/json" } `
  -Body $body
```

bash の例：

```bash
curl -X POST "https://sumalabo.com/api/push/notify-review-ready" \
  -H "X-Notify-Secret: $REVIEW_NOTIFY_SECRET" \
  -H "Content-Type: application/json" \
  -d @- <<'JSON'
{
  "item": {
    "slug": "...",
    "title": "...",
    "branch": "preview/...",
    "previewUrl": "https://.../articles/.../",
    "prUrl": "https://github.com/.../pull/N",
    "thumbnail": "/images/thumbnails/....png",
    "sourceCheckPassed": true
  }
}
JSON
```

API はレスポンスとして `{ ok, sent, failed, subscribers, item, title, previewUrl, prUrl, failuresSample }` を返す。`failed` が 0 でない場合は `failuresSample` を見て購読切れ（404/410 はKVから自動削除）等を確認する。

## Previewの停止操作

- 通知から`/review/`またはPreview記事URLへ遷移する
- Preview記事末尾には停止専用のvetoボタンだけを表示する
- vetoは`/api/veto-preview`へ記録され、PR mergeやdeployは実行しない
- 承認・公開実行ボタンは設けない

## セキュリティ

- `VAPID_PRIVATE_KEY` / `REVIEW_NOTIFY_SECRET` は **Functions 側でのみ参照**。`PUBLIC_` プレフィックスは使わない
- 通知を登録するとき、運営画面は認証後に Cloudflare から `VAPID_PUBLIC_KEY` を取得します。秘密鍵はサーバー側で署名するときだけ使います。
- `/api/push/notify-review-ready` は `REVIEW_NOTIFY_SECRET` がないと拒否
- レビュー一覧の取得、通知購読の保存、プレビューの停止には運営者の認証が必要です。自動処理は本番 API に既存の `X-Notify-Secret` を送信します。
- 通知はpayloadなしで送るため、機密情報は通知本文に含まれない。詳細はService WorkerからAPI再取得で表示

### 運営者コードの使い方

1. 通知用の環境変数を設定済みの運営端末で `node scripts/run/review-operator-code.mjs` を実行します。本番用コードは発行から24時間有効です。プレビュー用は同じコマンドの末尾に対象の `https://〈デプロイ名〉.sumalabo.pages.dev` を指定してください。コードは指定したオリジンでのみ有効です。
2. 本番の `/review/` で「一覧を開く・再読み込み」または「通知を有効にする」を押し、コードを入力します。プレビューの停止は対象プレビュー用のコードを使います。画面を再読み込みすると入力したコードは消去されます。
3. 保護の導入前から通知を利用している端末では、一度「通知を有効にする」を押して既存の購読を認証してください。本人確認済みの購読に通知が届きます。

通知は対応するブラウザの HTTPS プッシュサービスに限り送信します。公開状態の確認 API は一般利用時に KV を変更しません。

### 既存レビューの切り替え（初回の保守作業）

本番・プレビューは同じ運営用 KV を使います。新しい Functions は初回の移行完了までレビュー取得・登録・停止を HTTP 503 で保留します。一般の記事閲覧は継続できます。保守時間中は夜間処理・自動公開・運営者による記事操作を一時停止し、移行は本番から一人で行います。Cloudflare Workers KV は拠点間の反映に時間がかかります。

1. 更新版の Functions を本番に反映し、通知用秘密を設定済みの運営端末で `node scripts/run/review-storage-migration.mjs` を実行してください。`state: prepared` と旧索引の件数、索引外を含む全レビュー件数、待機・停止件数、内容を照合する SHA-256 値を確認します。この段階では書き込みはありません。
2. `node scripts/run/review-storage-migration.mjs --activate 〈照合値〉` で有効化します。差分を検出した場合は HTTP 409 で停止するため、保守時間内に一度目の集計から再確認します。旧レビューの全レコードと索引を一つの専用キーに同時に保存します。旧端末の通知購読はコピーしません。
3. `node scripts/run/review-storage-migration.mjs` を再実行し、`state: active`、同じ照合値、同じ件数を確認します。本番のレビュー画面を運営者コードで開いて一覧を照合します。移行後の追加・停止・状態変更は専用キーに追記されるため、同じ照合値で有効化を再実行しても保持されます。
4. `node scripts/run/review-storage-migration.mjs --retire-index 〈照合値〉` で、旧デプロイが一覧表示に使う索引を空にします。旧データが移行時点から変わっていれば HTTP 409 で停止します。`state: retired` を確認し、拠点への反映を待って現行画面の一覧と自動処理の再開を確認してください。旧レビューの個別レコードと元の索引は保持されます。旧プレビューの記事画面の停止ボタンは旧領域にしか反映されないため、操作には更新版のプレビューを使います。

移行時の一括読み取りは100件ずつ、最大3,000件・旧データ4 MiBまでです。処理上限や破損データで停止した場合は書き込み前に件数・容量と Cloudflare の KV 読み取りを確認してください。以前のデプロイ固有URLには引き続き旧コードが存在するため、旧経路を閉じる場合は Cloudflare Access の適用範囲を確認します。

## 失敗時の確認ポイント

| 症状 | 主な原因 | 対処 |
|---|---|---|
| 通知用の公開鍵を取得できない | 運営者認証が期限切れ、または Cloudflare の実行環境で公開鍵が未設定・形式不正 | 運営者コードで再認証し、対象環境の `VAPID_PUBLIC_KEY` が未圧縮 P-256 公開鍵の base64url 表記か確認 |
| 「通知許可が得られませんでした。」 | iOS側でブラウザ通知拒否、または旧Safariで開いた | ホーム画面追加版PWAで開き直して再試行 |
| 「購読の保存に失敗しました」 | KV namespace 未binding | Cloudflare Pages の Functions → KV bindings 設定 |
| 通知が来ない（API は ok 返す） | iOS デバイスがロックされていて Apple Push Notification Service が遅延 | 数分待つ、画面起こす |
| `sent=0, failed=N` | 古い購読が全て gone (404/410) | 通知許可をやり直して再subscribe |
| 401「secret一致しません」 | `REVIEW_NOTIFY_SECRET` が一致していない | 環境変数とリクエストヘッダーを再確認。下記の `/api/push/check-secret` で一致確認 |
| `failures` に複数のpush serviceエラー | VAPID JWT が拒否されている／鍵不一致 | `VAPID_PUBLIC_KEY` と `VAPID_PRIVATE_KEY` がペアか再確認 |

## secretの一致確認（`/api/push/check-secret`）

Cloudflare 側の Secret 値は管理画面で表示できないため、ローカル側で持っている `REVIEW_NOTIFY_SECRET` と Cloudflare に登録された値が一致しているかは目視で確認できない。これを安全に確認するための専用エンドポイント `POST /api/push/check-secret` を用意している。

応答には一致したかどうかだけを含めます。空白や改行の混入は運営端末で確認します。

### curl

```
curl -X POST https://sumalabo.com/api/push/check-secret \
  -H "X-Notify-Secret: $REVIEW_NOTIFY_SECRET"
```

### PowerShell

```powershell
Invoke-RestMethod -Method Post -Uri "https://sumalabo.com/api/push/check-secret" `
  -Headers @{ "X-Notify-Secret" = $env:REVIEW_NOTIFY_SECRET }
```

### 返り値の読み方

| 返り値 | 意味 | 対処 |
|---|---|---|
| HTTP 200、matched が true | 一致 | 通知を送信できます |
| HTTP 401、matched が false | 不一致または設定なし | 端末と Cloudflare の設定を確認してください |

## 既知の制限

- 本実装は **payload なし Web Push**（VAPID 認証のみ）。通知本文の動的内容（記事タイトル等）は Service Worker で `/api/review-items` を再取得する形にすると、通知バナーに直接出せる。
- 通知バナーに記事タイトルを出すには RFC8291 のペイロード暗号化（aes128gcm + ECDH）が必要。Cloudflare Workers の Web Crypto で実装可能だが、本実装では省略している。
- バナー本文を固定文言「確認待ちの記事があります」にしているのはこの理由。

## 関連ドキュメント

- `functions/api/veto-preview.ts` — Previewの停止専用API
- `docs/uwsc_chatgpt_file_attach_test.md` — 自動化サムネ生成フロー
