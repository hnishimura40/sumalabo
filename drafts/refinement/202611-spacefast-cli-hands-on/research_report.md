# 根拠の照合

## すまラボの検証

- 2026年11月30日、Windows 11、無料のPersonal、sf 0.10.0。案内用の静的HTML2ページを公開した。公開コマンド9.1秒、公開先が開くまで約14秒、初回の導入から17分19秒。
- 編集後の再公開は8.3秒、配信確認まで9.0秒。切り戻しは5.1秒、配信確認まで5.7秒。修正後への再切り替えは5.5秒、配信確認まで6.2秒。
- 公開時の通信記録と、設定前後の本番比較を区別した。前者は3回の閲覧で3送信。後者では2回の閲覧で2送信から0送信に変わった。
- 設定後の公開済み2ページを同日に読み取りで再確認。双方HTTP 200で、計測スクリプト、計測送信、og:imageは現れなかった。

## 公式資料

- [一般公開の発表](https://automattic.com/2026/11/09/meet-spacefast/)・[公式料金表](https://spacefast.com/pricing/)・[料金と利用上限](https://spacefast.com/docs/pricing/#at-the-limit)
- [匿名公開の期限と復旧](https://spacefast.com/docs/anonymous-and-claim/#the-clock)・[CLI](https://spacefast.com/docs/cli/)・[版の履歴](https://spacefast.com/docs/versions/)
- [公開コマンドの直接参照](https://spacefast.com/docs/cli/publish/#space-metadata-flags)・[ログインコマンド](https://spacefast.com/docs/cli/login/#flags)・[共有と閲覧範囲](https://spacefast.com/docs/share/)・[検索登録の仕様](https://spacefast.com/docs/platforms/api/reference/spaces/updatespace/)
- [配信側の閲覧数集計](https://spacefast.com/docs/stats/#where-the-numbers-come-from)・[Superpowersの設定](https://spacefast.com/docs/config-file/#superpowers)・[設定形式の制約](https://spacefast.com/docs/config-file/#the-strict-v1-shape)
