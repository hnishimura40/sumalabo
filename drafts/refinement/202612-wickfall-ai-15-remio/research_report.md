# research_report.md — Wickfallの15分AIゲーム制作ベンチマーク構想

- 出所　すまラボ夜間本文・独立Codexセッションの Research Pass。提案者の原文、ゲームの公開コード、OpenAIの公式発表とサポート資料を確認。
- 調査日　2026年12月14日（JST）
- 保存先　`drafts/refinement/202612-wickfall-ai-15-remio/research_report.md`
- 調査の起点　採用情報で指定された [remioの記事](https://www.remio.ai/post/wickfall-ai-benchmark-proposal-sets-a-15-minute-limit)

---

## facts

- **制限時間内のゲーム制作でAIを比べる案が投稿された。** Hacker Newsで `armcat` が、Wickfallの制作例をもとに、AIに一度だけ指示してゲームを作らせる比較方法を提案した。提案上の「15分」は制作に使える時間の上限の例。既製素材、画像生成、外部ライブラリを使わず、動作確認に必要なツールには例外を設ける案も挙げている。投稿日は2026年12月12日とremioが記載。Hacker News原文の取得表示は相対日付だった。 [提案者の原文](https://news.ycombinator.com/item?id=50864361) · [remioの掲載記事](https://www.remio.ai/post/wickfall-ai-benchmark-proposal-sets-a-15-minute-limit)
- **公開コードでゲームの内容を確認できる。** `acatovic/wickfall` の公開リポジトリにある *Wickfall · The Hollow Belfry* は、ホタル15匹を集め、敵7体を倒してほこらに入る2D横スクロールゲーム。READMEは、絵や効果音を実行時にコードで作ると説明している。公開HTMLは同梱のJavaScriptを読み込み、音のコードはブラウザの機能で効果音を合成する。ゲームの初回公開日は未確認。確認対象は2026年12月14日に取得した `main` の内容。 [開発元のREADME](https://github.com/acatovic/wickfall#readme) · [公開HTML](https://raw.githubusercontent.com/acatovic/wickfall/main/index.html) · [効果音のコード](https://raw.githubusercontent.com/acatovic/wickfall/main/game.js)
- **公開コードにはゲームの動作を調べるテストが含まれる。** 開始地点からほこらまで進んでクリアできるか、やり直したときに進行状況が保持されるかなどを確認するテストがある。調査ではテストの記述を確認した。 [公開テストコード](https://raw.githubusercontent.com/acatovic/wickfall/main/tests/game.test.cjs)
- **GPT-6.3 Astraの提供はOpenAIが発表している。** 2026年12月11日、OpenAIは対象プランのChatGPTとCodexで段階的な提供を開始し、APIで `gpt-6.3-astra` を提供すると発表した。2026年12月14日確認時点で、日本はChatGPTとOpenAI APIのサポート対象国に含まれる。 [OpenAIのモデル発表](https://openai.com/index/introducing-gpt-6-3-astra/) · [サポート対象国・地域](https://help.openai.com/ja-jp/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories)

## claims

- **「15分で制作」は提案者の自己申告。** `armcat` は、GPT-6.3 Astraを高い推論設定で使い、1回の指示から追加指示なしで約15分かかったと述べている。追加スキル、外部依存、既製素材、画像生成を使わず、手直しもしていないという説明も同じ投稿と返信にある。remioはこの説明をもとに報じている。 [提案者の投稿と返信](https://news.ycombinator.com/item?id=50864361) · [remioの掲載記事](https://www.remio.ai/post/wickfall-ai-benchmark-proposal-sets-a-15-minute-limit)
- **大規模な商業ゲームを参照する採点案も挙がった。** 提案者は、そうした作品との出来の差を評価に使うアイデアを例示した。採点項目、配点、実測値は原文で確認できなかった。 [提案者の原文](https://news.ycombinator.com/item?id=50864361)

## uncertain_points

| 論点 | 2026年12月14日（JST）時点の確認結果 |
| --- | --- |
| 制作時間とAIの利用実態 | 指示文の全文、生成ログ、計測開始・終了の基準、AI自身による試行やテストの回数、利用した製品・実行環境、公開前の編集履歴は確認できなかった。公開コードから確認できるのは、取得時点の成果物の構成と実装。 [提案者の原文](https://news.ycombinator.com/item?id=50864361) · [公開リポジトリ](https://github.com/acatovic/wickfall) |
| ベンチマークの対象・条件・結果 | 想定される評価対象は、制約下で指示からゲームを作る能力。正式な課題集、共通の実行環境、採点基準、独立した追試、同一条件でのモデル別結果や前版との差は未確認。提案資料に対象国や国別集計の記載は見当たらない。 [提案者の原文](https://news.ycombinator.com/item?id=50864361) |
| 日本でのデモ利用 | 開発元はGitHub PagesのデモURLと、WebGL2対応ブラウザでのオフライン起動方法を案内している。デモURLは今回の取得経路では内容を確認できず、日本からの実機動作、日本語対応、地域別の提供条件は未確認。OpenAIの日本での提供状況は上記のとおり。 [開発元のREADME](https://github.com/acatovic/wickfall#readme) · [案内先のデモ](https://acatovic.github.io/wickfall/) |
| アプリ順位・話題性 | 採用情報の「2位」は指定のGoogleニュースRSS内の掲載位置を示す。観測は2026年12月14日04:30 JSTで、採用情報上の媒体数は1、トレンド判定は未確認。アプリストア順位やAIモデル順位の根拠は確認できなかった。 |

## 採用情報との照合

採用見出しの「15分で評価」は、原文では**ゲームを作る時間の上限案**を指す。もう一つの「15分」はWickfall制作例に関する本人の申告で、採点にかかる時間は示されていない。remioの記事が直接リンクする提案者の投稿を確認した。採用情報のRSS掲載時刻は2026年12月12日16:20 UTC（日本時間12月13日01:20）。remioのページ上では相対表示だったため、掲載時刻は採用情報の記録として扱う。 [remioの掲載記事](https://www.remio.ai/post/wickfall-ai-benchmark-proposal-sets-a-15-minute-limit) · [提案者の原文](https://news.ycombinator.com/item?id=50864361)

記事で説明できる論点は、短時間で作ったゲームを評価する際に、起動・操作・クリアといった動作と、遊びやすさや見た目をどう測るか。モデルを比較するには、同じお題、計測範囲、使用できる道具、採点方法が必要になる。現時点の資料で説明できるのは比較方法の提案と制作例までで、モデルの優劣や旧版からの改善幅を判断できる比較結果は未確認。 [提案者の原文](https://news.ycombinator.com/item?id=50864361) · [公開テストコード](https://raw.githubusercontent.com/acatovic/wickfall/main/tests/game.test.cjs)
