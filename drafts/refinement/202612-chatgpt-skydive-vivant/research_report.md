# ChatGPT Skydive × 『VIVANT』AIハヤト　取材メモ

2026年12月16日・日本時間｜すまラボ 記事・動画の事前調査｜映画の内容とドラマの結末は扱わない

## いちばん比較しやすいのは、欲しい場面が見つかるまでのやり取り

『VIVANT』第2シーズン初回のハヤトは、人の指示を受けて映像を調べ、結果を示す。OpenAIが今回見せたのは、Macで動画を開き、画面を見ながらプレーヤーの再生位置を動かし、人が声で探し方を変えるところまで。最初に見逃したのが重要だ。人が画面を見ているから、AIが探している途中で注文を変えられる。

当初の「声で会話できるAI」という見立てを修正。実機報告では、Skydiveは操作や文字で応答した。声を出すのは人間で、返事の代わりに映像が動く。劇中の高山みなみさんの声を期待するファンにも、この違いは分かりやすい。

## 一番先に確認する映像

[OpenAI公式発表の6分21秒から](https://www.youtube.com/watch?v=suIHOhNhgao&t=381s)の約50秒。以下は公開された文字起こしと複数の実演記録を照合した時刻の目安。配信全編の直接視聴や編集用のフレーム確認はしていない。

| 発表配信の位置 | 実演者の注文と画面の変化 | 何を確かめられるか |
|---|---|---|
| [6分21秒付近](https://www.youtube.com/watch?v=suIHOhNhgao&t=381s) | 動画を開き、サングラスの男性がステージ上で大きく映る所を探すよう依頼 | 人が時刻を知らなくても、場面の特徴を伝えられる |
| [6分36秒付近](https://www.youtube.com/watch?v=suIHOhNhgao&t=396s) | プレーヤーの再生位置が動く。実演者が最初は見逃したと説明 | 成功だけを抜き出すと、精度を誤解させる |
| [7分02秒前後](https://www.youtube.com/watch?v=suIHOhNhgao&t=422s) | ステージ上の場面に絞り、そこで一時停止するよう言い直す | 途中の指示で操作を修正。フレーム単位の正確さや全場面の検出は未証明 |
| [7分30秒付近](https://www.youtube.com/watch?v=suIHOhNhgao&t=450s) | 別の実演で、じゃんけんを画面から判定して得点を表示 | 画面の変化を追い、注釈を重ねる別例。カメラアプリの映像が画面に映っている |

時刻と経緯は[配信の文字起こし](https://www.usetranscribe.io/yt/suIHOhNhgao/skydive-chatgpt-tool)、[国内の時刻付き解説](https://note.com/kaisha_ai_media/n/n84830ae6b9fe)、[AI時短ラボの配信記録](https://www.ai-jitan-hub.com/news/openai-skydive-chatgpt-mac-computer-use)で照合。[MacStoriesの記者向け実演](https://www.macstories.net/stories/openais-skydive-redefines-computer-use-again/)でもQuickTime Playerで同種の操作を確認。別の実演なので所要時間や成否を混ぜない。

## ハヤトとどこまで重なるか

| 観点 | 作中 | 12月時点のSkydive |
|---|---|---|
| 人の声 | 指示や質問に声で返す。声は高山みなみさん | 声・文字で依頼できる。話し終わる前に動き始める場合がある。国内の試用例では操作と画面上の文字で応答 |
| 情報の範囲 | 複数のカメラやSNSの映像を分析する設定 | 許可されたMacの画面でアプリを操作。実演は開いた動画の中から条件に合う場面を探したもの |
| 結果の見せ方 | 周囲のモニターを使って状況を説明 | ポインター、図、文字を画面に重ねられる。操作場所を示すだけの依頼もできる |
| 判断の限界 | 複数の情報から推論を示す | 特徴が一致する場面を探せても、人物の身元や行動の意図、事件への関与を裏付けられない |

[TBS公式の登場人物](https://www.tbs.co.jp/VIVANT_tbs/chara/)と[初回報道](https://realsound.jp/movie/2026/07/post-2471756.html)を参照。第2シーズン初回は通算第11話。初回報道のリンク先には具体的な筋書きがある。映像検索を指示する日本語の例を、劇中の実際のせりふとして紹介しない。

**ファン向けの裏話**　[TBS制作陣のインタビュー](https://innovation.tbs.co.jp/neo_interview/1220/)によると、ハヤトの部屋は700枚超のLEDパネルで360度を囲み、画面の一部にVeo 3を使用した。劇中のハヤト、撮影に使った生成AI、OpenAIの新機能の三者を区別する。公式コラボや開発の関連を示す根拠は見つからなかった。

## 何が新しいかを反対側から確かめる

- [Appleの2025年3月発表](https://www.apple.com/jp/newsroom/2025/03/apple-intelligence-features-are-now-available-in-more-languages/)でも、対応端末の「写真」で言葉からビデオの特定場面を探せる。自分のライブラリの検索だけなら、まずここを試せる。
- [ChatGPTの通常の音声機能](https://help.openai.com/en/articles/20001274-chatgpt-voice)にもデスクトップでのタスク依頼や進捗確認がある。声で頼むこと自体は以前から可能。
- [OpenAIの説明](https://openai.com/ja-JP/index/meet-skydive/)では従来は静止画の取得と操作を繰り返した。今回はデスクトップの映像と音声を連続してモデルに送り、操作中も画面の変化を追える。今回の比較では、再生位置を自分で動かさず、見ながら途中で言い直せる点に絞る。
- [国内ライターの実機記録](https://www.techno-edge.net/article/2026/12/15/6014.html)には、Logic Proで再生位置を指定した例と、音声の返答がなかったとの記述がある。[別の利用者](https://note.com/masa_wunder/n/n178768645602)は作図中の修正に成功し、追加画像の探索には失敗。[日本のPro 100の試用報告](https://bluesnyaiper.com/chatgpt-skydive-guide/)は文字指示。日本語の曖昧な「そこ」「少し戻して」での成功率は不明。

## 日本から使う条件と費用

OpenAIの[発表](https://openai.com/ja-JP/index/meet-skydive/)は米国12月14日付、[国内報道](https://www.watch.impress.co.jp/docs/news/2164793.html)は15日。日本は順次提供の対象。[専用ヘルプ](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac)ではmacOS 26以上とMac用ChatGPTデスクトップアプリが必要。一般の[アプリ動作条件](https://help.openai.com/en/articles/9275200-downloading-the-chatgpt-macos-app)とは異なる。Windows版は開発中で提供日未発表。スマホ単体、ブラウザー版、Free・Go・Plus・Business Standardは今回の対象外。

| 対象 | 日本のApp Storeの月額表示例 | 通常速度の週あたり目安 | 最速 |
|---|---:|---:|---:|
| Pro 100 | 16,800円 | 5時間 | 対象外 |
| Pro 200 | 30,000円 | 10時間 | 対象外 |
| Pro 500 | 84,000円 | 25時間 | 2.7時間（約2時間42分） |
| Business Premium席 | 契約による | 5時間 | 対象外 |

金額は[日本のApp Storeのアプリ内購入表示](https://apps.apple.com/jp/app/chatgpt/id6448311069)で、Web決済の請求額とは限らない。時間は共有枠をすべてSkydiveに充てた場合。通常と最速の時間は合算しない。[公式の利用料表](https://help.openai.com/en/articles/12642688-chatgpt-rate-card-plus-and-pro-plans)によると、聞き取り中は無言の時間も消費。枠を使い切っても使えるクレジットがあると継続し得る。クレジット払いは秒単位で、1分換算で通常50、最速500。API向けの利用料と混同しない。

**速さの数字**　OpenAIの自社評価。従来の同一モデル（GPT-6.1 Terra、高速設定）と比較し、画面の新情報を見てクリックするまでが通常17倍・最速26倍。別の評価であるOSWorld 2.1では作業1件あたり約11分から約2分、精度は同程度。人間比や、場面探しの時間、全作業の短縮率には転用できない。

**操作とデータ**　画面収録・操作権限と、音声を使う場合はマイクの許可が必要。公式発表とヘルプでショートカットの説明に差があるため、停止は画面のStopを案内する。聞き取りはマイクをミュート、終了はDockのQuit。×は最小化。画面映像・音声は送信される。OpenAIはそれらを保存せず、Skydiveアプリのデータを学習に使わないと説明。安全確認に該当した場合は文字起こし・画面要約・操作記録が残る場合がある。別途開いたChatGPTやCodexの会話には通常の設定が適用される。

## 今取り上げる根拠と、重複を避ける方法

- 12月11〜13日は映画が2週連続動員1位。公開10日で動員671万人、興収105億円を突破した。[興行通信社](https://www.kogyotsushin.com/)・[12月14日付の集計記事](https://www.cinematoday.jp/news/N0158538)。[TBS FREEの第21話ページ](https://cu.tbs.co.jp/episode/28983_2118774_1000173582)の配信予定では12月19日正午から第22〜24話。タイミングの候補は今からこの週末まで。作品の動員から動画の再生数は推定できない。
- すまラボの[7月27日記事](https://sumalabo.com/articles/202607-vivant-ai-hayato-reality-check/)は「ハヤトの能力は実現できるか」、[12月7日記事](https://sumalabo.com/articles/202612-vivant-ai-hayato-ai-assistants/)は「依頼して席を離れられるAI秘書3種」。今回は「画面の前にいるから、探している途中で言い直せる」。記事では使える端末と費用、動画では見逃しと修正の経緯を優先する。
- [AIハヤトの実現可能性を扱った他社記事](https://chot-inc.com/columns/vivant-ai-hayato-feasibility)、[Claude Codeによる再現動画](https://www.youtube.com/watch?v=oUYJHq4Vozc)、[通常版ChatGPTとの場面探し比較](https://note.com/kaisha_ai_media/n/n84830ae6b9fe)がすでにある。12月16日に「Skydive」「スカイダイブ」と「VIVANT」「AIハヤト」の組み合わせを一般検索とYouTube・note・Xの公開検索結果で確認。同じ比較の目立つ先行例は見つからず。網羅検索ではなく、国内検索量や時間別再生数は未測定。日本初や急上昇とは言えない。

## 実機検証をする場合に残る問い

自作の短い動画に、らぼまるがサングラスをかけて座る場面と、かけたまま立ち上がる場面の両方を入れる。正解の時刻を先に記録し、最初はサングラスだけを条件にする。探索中に「立ち上がったところ」と条件を加え、さらに少し戻す。指示が通ったか、止めた位置のずれ、言い直した回数、経過時間、利用枠の変化を記録する。音声と文字で分け、失敗例も残す。これは未実施の試験案。

現環境はWindows。今回の調査は公開資料の照合まで。実機がない場合は公式実演の解説と明示し、映像は自作の説明図と公式リンクを使う。ドラマや映画の本編、俳優の顔や声を使わず、ひまりとらぼまるのオリジナル例で伝えられる。説明用の再現を実際の製品画面として扱わない。
