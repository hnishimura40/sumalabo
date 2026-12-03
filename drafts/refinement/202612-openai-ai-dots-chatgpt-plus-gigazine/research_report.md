# research_report.md — Research Pass

- **題材**　OpenAIが継続作業を任せられるAIアシスタント「Dots」をChatGPT Plusへ提供拡大
- **出所**　OpenAIの製品発表、リリースノート、ヘルプ、製品ガイド、安全性評価資料。調査の起点はGIGAZINEの2026年12月3日11:15（日本時間）掲載記事。
- **確認日**　2026年12月4日（日本時間）。利用条件は公式資料で確認。日本のPlusアカウントでの実機確認は未実施。

---

OpenAIは2026年12月2日、Dotsの提供対象を日本を含む対応地域の18歳以上のChatGPT Plus利用者へ広げた。Dotsは、依頼した作業や定期チェックを、会話と会話の間にも進められるAIアシスタント。Plusの契約に含まれ、1日あたりの作業量には上限がある。 [OpenAIの発表](https://openai.com/ja-JP/index/bringing-dots-to-more-people-in-chatgpt/)・[12月2日のリリースノート](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)・[対応国一覧](https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories)・[料金・利用枠の案内](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

## facts（公式一次情報で確認）

- **今回変わったのは利用できるプラン。** Dotsの初発表は2026年9月29日。12月2日の発表でPlusへ対象が広がった。同日のリリースノートには、欧州経済領域（EEA）、英国、スイスのPro利用者への提供拡大も記載されている。対象地域と年齢条件は、12月2日の案内に基づく。 [9月29日の初回発表](https://openai.com/index/introducing-dots/)・[12月2日の発表](https://openai.com/ja-JP/index/bringing-dots-to-more-people-in-chatgpt/)・[リリースノート](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- **日本のPlus利用者には、個人用ワークスペースからの確認手段がある。** PCのブラウザで `chatgpt.com/dots` を開くか、ChatGPTのデスクトップアプリまたは最新版のiOS・Androidアプリで設定する。スマートフォンのブラウザは非対応。 [対応国一覧](https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories)・[セットアップ案内](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)
- **Plusには利用枠がある。** DotsはPlusの契約に含まれる。OpenAIは1日あたりの作業量の上限を一時的に引き上げている。上限に達しても会話はできるが、リセットまでは別スレッドで新しい作業を始められない。ChatGPT WorkやCodexに任せた作業は、それぞれの利用枠を消費する。 [料金・利用枠の案内](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)
- **「常時稼働」は、会話を離れている間にも作業を続けられるという意味。** クラウド上の専用コンピューターで進める作業は、手元のPCを切っていても続けられる。利用者が設定した予定の定期チェックのほか、許可された連携先の情報を自発的に読み、変化を拾って知らせる仕組みがある。手元のPCへのアクセスは別途許可が必要で、初期設定では無効。 [製品ガイド](https://learn.chatgpt.com/docs/dots)・[タスクとバックグラウンド調査](https://learn.chatgpt.com/docs/dots/tasks-and-memory)・[PC接続の案内](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)
- **バックグラウンドの調査は読み取りの範囲で行う。** 許可された情報の読み取りや非公開メモの保存ができる。送信や連携先の更新を伴う作業には、利用者が与えた指示と、操作ごとの権限・承認ルールが適用される。Activityでは進行中の作業、完了した作業、見守っている事項を確認できる。 [タスクとバックグラウンド調査](https://learn.chatgpt.com/docs/dots/tasks-and-memory#proactive-research)・[12月2日のリリースノート](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- **Dots本体と周辺機能では提供条件が異なる。** 購入決済のChatGPT Walletは米国の対象Plus・Pro利用者向けで、日本は対象外。iMessage・RCSによる連絡は、米国・カナダ・メキシコの一部Pro利用者向けのベータで、Plusは対象外。Dots専用メールアドレスと会議参加支援は、12月2日の発表では今後の機能として案内されている。 [12月2日の発表](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)・[連絡手段の案内](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)
- **Plus版の主な初期搭載モデルはGPT‑6.2 Sol。** OpenAIはPlusへの拡大に際して、主にこのモデルを使用すると記載した。併載の評価は、買い物や予約、メッセージなどを想定したOpenAI自身の安全性試験。評価対象は試験環境内の操作で、日本での利用実績やアプリ順位は扱っていない。 [Plus拡大時のシステムカード](https://deploymentsafety.openai.com/expanding-dots-to-chatgpt-plus)

## claims（報道・提供元による利用例）

- **GIGAZINEの見出しと主要な説明は一次情報と一致する。** Plusへの対象拡大、日本での提供、Plus契約に含まれることは公式資料で裏付けられる。GIGAZINEは掲載時点で段階提供中と記載。ChatGPT Learnにも段階提供の記述が残る一方、調査時に直接取得したリリースノートとHelp Centerは、対応地域の18歳以上のPlusで利用できると案内している。 [GIGAZINE](https://gigazine.net/news/20261203-openai-dots-for-chatgpt-plus/)・[ChatGPT Learnの提供条件](https://learn.chatgpt.com/docs/dots#access)・[リリースノート](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)・[Help Center](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)
- **11月19日にPlusで試験提供が始まったという記述は、公式の記載範囲が狭い。** 同日のリリースノートで確認できるのは、Dots用タブを含む新しいモバイル画面を一部の対象Plus利用者にも表示するという案内。独立したDots試験提供の開始日としては未確認。 [GIGAZINE](https://gigazine.net/news/20261203-openai-dots-for-chatgpt-plus/)・[11月19日のリリースノート](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- **請求額の値上がりや予定の重複を知らせるのは、OpenAIが示した利用例。** 日本の利用者で節約や返金が実現した事例は確認していない。説明に使うなら、連携したカレンダーを確認して予定の重複を知らせる例が、継続作業の意味を伝えやすい。 [OpenAIの利用例](https://openai.com/ja-JP/index/bringing-dots-to-more-people-in-chatgpt/)

## uncertain（未確認・未公表）

- **個別アカウントでの表示状況と配布完了日。** 日本が提供対象に含まれることは確認済み。公式資料間に段階提供と提供済みの記述差があり、国内の全対象アカウントに表示された日付や個別アカウントでの表示は未確認。読者向けには対象条件と公式の確認先を示せる。 [提供条件](https://learn.chatgpt.com/docs/dots#access)・[表示されない場合の案内](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)
- **1日あたりの具体的な作業量と、一時的な上限引き上げの終了日。** 確認した料金案内には数値と日付が記載されていない。 [料金・利用枠の案内](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)
- **アプリ順位、報道の広がり、実利用での性能差。** 採用時のGoogle News観測は2026年12月4日04:30ごろ（日本時間）で、確認媒体は1社。フィード内の掲載位置はアプリストア順位とは別の指標。国内外の順位、独立した性能比較、提供拡大と利用増加の因果を支える資料は確認していない。

## 参照資料の日付

- **2026年12月2日公開**　Plusへの提供拡大、機能例、Walletの提供地域、今後の機能。 [OpenAI製品発表](https://openai.com/ja-JP/index/bringing-dots-to-more-people-in-chatgpt/)
- **2026年12月2日付の項目**　年齢・地域、Proの拡大、Activity、利用の入口。11月19日付の項目は一部Plus向けモバイル画面の記述を照合。 [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- **2026年12月2日公開**　Plus版の主な初期搭載モデルとOpenAIの安全性評価条件。 [Expanding Dots to ChatGPT Plus System Card](https://deploymentsafety.openai.com/expanding-dots-to-chatgpt-plus)
- **2026年9月29日公開**　Dotsの初回発表。 [Introducing dots](https://openai.com/index/introducing-dots/)
- **初回公開日を確認できなかった更新型資料。2026年12月4日閲覧**　参加条件、料金、対応端末、日本の掲載、継続作業と権限。 [Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)・[ChatGPT対応国一覧](https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories)・[Meet dots](https://learn.chatgpt.com/docs/dots)・[Tasks and memory](https://learn.chatgpt.com/docs/dots/tasks-and-memory)
- **2026年12月3日11:15（日本時間）公開**　採用情報と報道本文の照合。 [GIGAZINE](https://gigazine.net/news/20261203-openai-dots-for-chatgpt-plus/)
