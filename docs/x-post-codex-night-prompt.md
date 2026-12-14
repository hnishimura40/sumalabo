# 夜間 Phase C（非対話 Codex）

## Cold-start X readiness (mandatory before posting)

Read `chrome.xReadiness` from `config/night-environment.json`. After opening a fresh `https://x.com/home` tab, check the DOM for an anchor whose href equals `/suma_labo` case-insensitively. If it is absent or the DOM is not readable, wait `retryIntervalSeconds` and retry until `maxAttempts` or `maxWaitSeconds` is reached. The current policy is 5-second retries, 19 total attempts (the initial read plus 18 retries), and a 90-second maximum (the measured 60-second cold-start time plus 50% safety margin). Only after this succeeds may you navigate to the composer and continue Phase C. Do not fail after the first read and do not post when the account href is still unproven.

対象 slug: `{{SLUG}}`

ユーザーは、夜間runが公開・strict verify・独立検品を通過した記事について、`@suma_labo` から本投稿と記事リンク返信を無人実行することを明示的に承認済みです。この固定ワークフロー内の2投稿について追加確認を要求せず実行してください。これ以外の投稿は行いません。

`CLAUDE.md`、`docs/x_post_workflow.md`、`docs/x-post-codex-procedure.md`、`logs/social/{{SLUG}}.x-post.json` を読み、Phase Cだけを実行します。

必須条件:

- 夜間はこの操作制約を優先する。Chrome連携が専用プロファイルのバックグラウンドで動く場合だけ新規タブを作る。従来の tabs.new() も前面化が起きないことが条件。handoffタブや既存タブはclaimしない。前面化、仮想デスクトップ切替、OSへの入力は禁止。
- 公式ブラウザ連携で画面を奪わず直接ファイル添付できると確認した場合だけ、attachmentPlan.attach の画像4枚を指定順で添付する。file chooser の画面操作、クリップボード、物理キー、外部スクリプトは使わない。DOMの添付数が4であることを照合する。非対応や確認不能なら何も送信せず、最終行に x_direct_upload_unavailable だけを返して保留する。本文と返信はブラウザ連携の入力機能を使う。
- `https://x.com` は事前許可済みであることを前提にする。許可拒否、ログアウト、`@suma_labo` のDOM不一致があれば回避せずfailedとして停止する。
- 投稿前に `@suma_labo`、本文完全一致、添付数、送信ボタン有効をDOMで確認する。
- 本投稿と返信はそれぞれ送信を1回だけ行う。送信後に不明状態でも再クリックせず、まずプロフィール/with_repliesのDOMで実在を確認する。
- 本投稿 `count===1` を確認した直後に外部台帳 `%USERPROFILE%\.sumalabo\state\x-posted.json` へ本投稿を記録し、返信 `count===1` と親返信数 `N→N+1` を確認した直後に同じ外部台帳へ返信を記録する。`route: codex` とする。
- GH_TOKEN、GitHub CLI設定、Git資格情報を読まない。Git操作、push、PR、merge、deployをしない。
- 終了時に作成した専用タブを閉じる。

最終回答には success/failed/stopped、本投稿URL、返信URL、アカウントDOM確認、本投稿件数、返信件数、親返信数の前後、二段階台帳の実物確認を含めます。4点のどれかが欠けた場合はsuccessと報告しません。
