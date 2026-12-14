<Summary30>
  <ol>
    <li data-summary-point="subject">ここでいうAI秘書とは、指定した時刻にウェブページを調べ、結果を知らせる機能です。</li>
    <li data-summary-point="context">定期実行を設定すると、毎回同じ質問を入力する手間を省けます。</li>
    <li data-summary-point="audience"><p data-reader-scope="relevant">募集開始日が未定のイベントを追う人は、確認先と頻度を指定しましょう。</p><p data-reader-scope="unaffected">予定が決まっている人は、カレンダーの通知で十分です。</p></li>
    <li data-summary-point="answer">まず一度だけ調べてもらい、結果と通知が届くかを確かめてから定期実行に移ります。</li>
  </ol>
</Summary30>



<section id="assistant-basics" className="assistant-chapter">

## 日時が決まっているかで選ぶ

**秘書アプリを探しているなら、まず「日時がもう決まっているか」で考えてみてください。** 土曜の朝に出発することを忘れたくないなら、スマホのカレンダーに通知を設定すれば十分です。

一方で、「来月の見学会の募集が始まったら知りたい」なら、発表日はまだ分かりません。公式ページを定期的に見に行き、前回との違いを知らせるところにAI秘書の出番があります。

<div className="agent-dialogue assistant-dialogue">
  <CharacterBubble speaker="himari" mood="curious" avatarSrc="/images/characters/faces/himari-curious-agent-guide.webp">アプリを閉じたあとも、旅行先のイベント情報に新しい発表があったら教えてくれるの？</CharacterBubble>
  <CharacterBubble speaker="labo" mood="point" avatarSrc="/images/characters/faces/labo-point-agent-guide.webp">対応するAIならできるよ。調べる場所や頻度を決めておけば、こちらがアプリを開いていなくても確認して、必要なときに知らせてくれるんだ。</CharacterBubble>
</div>

**AI秘書とは、予定や条件を設定して、繰り返しの確認や通知を任せられるAIです。** 対応するサービスなら、アプリを閉じている間も設定した仕事を続けられます。

[使い方の違いを図で見る](#assistant-modes) ・ [週1回のチェックを設定する](#assistant-practice)

<details className="assistant-fold">
<summary>任せられる仕事の例と、利用前に知っておきたいこと</summary>

これまで、AIは自分から質問して使うものが中心でした。でも、AIの使い方は少しずつ変わってきています。

例えば、旅行先のイベント情報。旅行の日が近づくたびに、公式サイトを何度も確認することはありませんか？ そんな繰り返しの作業を、AIに任せられるようになっています。旅行だけではありません。

| これまで自分でしていたこと | AIに任せられること |
|---|---|
| スマホが安くなっていないか調べる | 指定した価格を下回ったら知らせる |
| 旅行先のイベント情報を確認する | 新しいイベントが掲載されたら知らせる |
| 好きなメーカーの新製品を調べる | 公式発表を定期的に確認する |
| AIサービスの新機能を追いかける | 毎週、重要な変更をまとめる |
| 施設の休館情報を確認する | 公式のお知らせを定期的に調べる |

すまラボでは、このように継続的な仕事を任せられるAIを「常時動くAI秘書」と呼びます。

大きな特徴は、自分がAIを使っていない時間にも、設定した仕事を任せられることです。

ただし、どんなAIでもできるわけではありません。利用できる機能や料金、日本での提供状況には違いがあります。

また、常時動くといっても、すべての情報を24時間、リアルタイムで監視しているとは限りません。

<aside className="assistant-takeaways">

<h3><img src={diagramImages + "overview-checklist.webp"} width="42" height="53" alt="" loading="lazy" decoding="async" />この記事で分かること</h3>

- チャットAI、作業エージェント、AI秘書の違い
- アプリを閉じてもAIが働ける仕組み
- 日本で利用できるAI秘書と料金
- 公開情報を毎週チェックする設定方法
- 通知、実行履歴、停止方法の確認

</aside>

まずは、毎週調べていることを一つだけAIに任せるところから始めてみましょう。

※本記事は公式資料と公開Webページの確認をもとにした解説です。各製品の全プランでの実機操作や、長期間の定期監視・通知の実測は行っていません。

</details>

</section>

<section id="assistant-modes" className="assistant-chapter">

## 同じ旅行準備で分かる、AIの3つの使い方

<figure className="assistant-figure assistant-figure--three-modes">
  <div className="assistant-modes-intro" aria-hidden="true">
    <strong>同じ旅行準備で比べる</strong>
    <img className="assistant-himari-portrait" src={diagramImages + "use-case-himari-cutout.webp"} width="384" height="256" alt="" loading="lazy" decoding="async" />
  </div>
  <ol className="assistant-modes-flow">
    <li>
      <strong>チャット型AI</strong>
      <img src={diagramImages + "use-case-chat.webp"} width="101" height="59" alt="" loading="lazy" decoding="async" />
      <span>候補を相談する</span>
    </li>
    <li>
      <strong>作業エージェント型</strong>
      <img src={diagramImages + "use-case-agent.webp"} width="108" height="59" alt="" loading="lazy" decoding="async" />
      <span>調べて比較表を作る</span>
    </li>
    <li>
      <strong>常時動くAI秘書型</strong>
      <img src={diagramImages + "use-case-assistant.webp"} width="122" height="61" alt="" loading="lazy" decoding="async" />
      <span>続けて確認し、変化を知らせる</span>
    </li>
  </ol>
  <figcaption>同じ旅行準備でも、任せることが違う</figcaption>
</figure>

<details className="assistant-fold">
<summary>3つの違いを比較表と具体例で読む</summary>

AIの進化を理解するには、難しい専門用語を覚えるよりも、AIに何を任せられるのかを考える方が簡単です。

来月、大阪へ旅行する場面を例に考えてみましょう。



### 3つの違いを比較すると

| 比較項目 | チャット型 | 作業エージェント型 | 常時動くAI秘書型 |
|---|---|---|---|
| 任せること | 相談 | まとまった作業 | 継続的な仕事 |
| 旅行の例 | おすすめを教えて | 比較表を作って | 毎週確認して |
| 受け取るもの | 回答 | 資料・成果物 | 更新情報・通知 |
| 仕事の区切り | 回答まで | 作業完了まで | 終了条件や停止まで |

### チャット型AI：相談する

まず、AIに質問します。

> 来月、大阪に旅行します。雨の日でも楽しめる施設を教えてください。

AIは、水族館や科学館、博物館などの候補を挙げてくれます。

気になる施設があれば、さらに質問できます。

「駅から近い？」

「入場料はいくら？」

「半日でも楽しめる？」

自分で質問しながら、考えを整理していく使い方です。

通常のチャットは、こちらから質問することが出発点です。

回答が終わったあとも、AIが自動的に情報を確認し続けるとは限りません。

### 作業エージェント型AI：仕事を任せる

次は、質問ではなく、まとまった仕事を頼んでみます。

> 大阪市内の屋内施設を調べて、入場料、営業時間、交通アクセス、イベント情報を比較表にしてください。

対応するAIは、Web検索などを使って複数の施設を調べ、情報を整理してくれます。

さらに、条件に合う施設を絞り込んだり、旅行のしおりを作ったりすることもできます。

自分が一つずつ調査する代わりに、一連の作業をAIに任せる使い方です。

ただし、比較表が完成すれば、その仕事はいったん終了します。

その後の新しいイベント情報まで調べ続けてほしい場合は、継続的な実行を別途設定する必要があります。

### 常時動くAI秘書型：その後も見守ってもらう

旅行先の候補が決まったら、次のように依頼します。

> 毎週金曜日に、旅行先の施設の公式イベントページを確認してください。新しいイベントが掲載されたら知らせてください。

対応するAIは、決められた頻度で情報を確認し、条件に合ったときに知らせてくれます。

自分から何度も検索する必要はありません。

旅行先が決まったあとも、旅行当日まで情報収集を任せられるわけです。

この3つは、すまラボが利用者目線で整理した分類です。厳密に異なる3種類の技術というわけではありません。

常時動くAI秘書も、広い意味ではAIエージェントの一種として考えられます。

例えばChatGPTでは、通常のチャットで相談し、Workでまとまった作業を任せ、スケジュール済みタスクで定期的な確認を設定できます。

対象ユーザーには、継続的な仕事を進めるDotsも提供されています。

一つのサービスが、複数の使い方に対応していることもあるのです。

公式情報：[ChatGPTの機能・料金一覧](https://chatgpt.com/pricing/) ／ [dotスタートガイド](https://help.openai.com/ja-jp/articles/20001530-getting-started-with-your-dot)

作業エージェントの仕組みを詳しく知りたい方は、こちらの記事も参考にしてください。

[AIエージェント入門](/articles/ai-agent-guide/)

</details>

</section>

<section id="assistant-triggers" className="assistant-chapter">

## アプリを閉じたあと、何が動いているの？

<ul className="assistant-trigger-links" aria-label="4つの仕組みの詳しい説明">
  <li><a href="#assistant-trigger-reminder"><img src={diagramImages + "trigger-reminder.webp"} width="37" height="34" alt="" loading="lazy" /><span><strong>予約通知</strong><small>指定した日時に一度知らせる</small></span></a></li>
  <li><a href="#assistant-trigger-recurring"><img src={diagramImages + "trigger-recurring.webp"} width="37" height="36" alt="" loading="lazy" /><span><strong>定期実行</strong><small>毎日・毎週など、決めた頻度で調べる</small></span></a></li>
  <li><a href="#assistant-trigger-event"><img src={diagramImages + "trigger-event.webp"} width="32" height="35" alt="" loading="lazy" /><span><strong>イベントトリガー</strong><small>メールの到着などをきっかけに動く</small></span></a></li>
  <li><a href="#assistant-trigger-background"><img src={diagramImages + "trigger-background.webp"} width="42" height="35" alt="" loading="lazy" /><span><strong>バックグラウンド実行</strong><small>頼んだ作業を完了まで続ける</small></span></a></li>
</ul>

**毎週金曜の確認なら、土曜の更新が分かるのは次の金曜です。** すぐの通知が必要なときは、対応するきっかけや公式の通知を確認しましょう。

<details className="assistant-fold" id="assistant-trigger-reminder">
<summary>① 一度だけ通知する「予約通知」</summary>

> 来週の金曜日に、旅行の準備をするよう知らせて。

指定した日時に通知してくれる仕組みです。

スマホのリマインダーに近い使い方で、単純な通知だけならAIを使わなくてもできます。

</details>

<details className="assistant-fold" id="assistant-trigger-recurring">
<summary>② 決まった間隔で調べる「定期実行」</summary>

> 毎週金曜日に、科学館の公式イベントページを確認して。

毎日、毎週など、決められた間隔で仕事を実行する仕組みです。

対応するAIなら、取得した情報を以前の結果と比較し、新しい情報がある場合だけ知らせることもできます。

今回の記事で実践するのは、この使い方です。

</details>

<details className="assistant-fold" id="assistant-trigger-event">
<summary>③ 出来事をきっかけに動く「イベントトリガー」</summary>

> 指定したメールが届いたら、内容を整理して知らせて。

決められた日時ではなく、何らかの出来事をきっかけに仕事を始める仕組みです。

このきっかけを、トリガーと呼びます。

対応するメールサービスなどと連携していれば、新しいメールの到着などを受けてAIが仕事を始められます。

ただし、どんなWebサイトの変更でも、その瞬間に検知できるわけではありません。

一般的なWebページでは、一定間隔で確認する方式が必要になることがあります。

</details>

<details className="assistant-fold" id="assistant-trigger-background">
<summary>④ 一度頼んだ仕事を続ける「バックグラウンド実行」</summary>

> 旅行先を詳しく調べて、比較資料を完成させて。

対応するAIは、アプリを閉じたあともクラウド上で仕事を進め、完成した結果を届けてくれます。

ただし、依頼した仕事が終われば、それで終了する場合があります。

バックグラウンドで作業する機能と、定期的に仕事を繰り返す機能は別です。

</details>

<details className="assistant-fold">
<summary>4つの仕組みの比較表と対応条件</summary>

AIが自分の代わりに仕事を進める仕組みには、いくつかの種類があります。

ここでは、知っておきたい4つの仕組みを紹介します。

### 4つの仕組みの違い

| 仕組み | 仕事を始める条件 | 旅行での使い方 |
|---|---|---|
| 予約通知 | 指定した日時 | 出発前日に通知 |
| 定期実行 | 毎日・毎週などの予定 | 毎週イベント情報を確認 |
| イベントトリガー | 対応する出来事の発生 | 特定のメールが届いたら確認 |
| バックグラウンド実行 | 依頼した仕事の継続 | 比較資料を完成させる |

### 毎週チェックとリアルタイム監視は違う

今回の実習では、毎週金曜日にイベント情報を確認します。

例えば、こんな場合を考えてみましょう。

- 12月4日（金）：AIが公式ページを確認する。
- 12月5日（土）：施設が新しいイベントを発表する。
- 12月11日（金）：AIが再び確認して、新しいイベントを知らせる。

毎週金曜日にしか確認しないなら、土曜日の発表を知るのは、正常に実行できたとしても次の金曜日です。

その間に掲載され、削除された情報は見つけられない可能性もあります。

一方、イベントトリガー型では、対応する出来事の発生を受けて仕事を始めます。

それでも、通信や処理の遅れはあり得ます。

「新しい情報があったら知らせて」と依頼する場合、どのくらいの頻度で確認されるのかが重要です。

ChatGPTにも、Gmail、Slack、GitHubの対応イベントをきっかけにした実行機能があります。

ただし、こちらはWorkと対象の有料プランが必要で、Free・Goでは利用できません。

任意のWebページを即時監視できる機能とも異なります。

公式情報：[ChatGPTのスケジュール済みタスク](https://help.openai.com/ja-jp/articles/10291617-scheduled-tasks-in-chatgpt)

</details>

</section>

<section id="assistant-runtime" className="assistant-chapter">

## AI秘書はどこで動く？ PCを切っても大丈夫？

<figure className="assistant-figure assistant-figure--runtime">
  <img src={diagramImages + "runtime-comparison.webp"} width="1440" height="480" alt="" loading="lazy" decoding="async" />
  <ul className="assistant-figure-labels">
    <li><strong>クラウド型</strong><span>クラウドで完結する仕事なら、自宅のPCを切っても実行できる。</span></li>
    <li><strong>自己運用型</strong><span>AIを動かすPCやサーバーの起動と通信が必要。</span></li>
  </ul>
</figure>

<details className="assistant-fold">
<summary>PCの起動条件、費用、管理の違い</summary>

AI秘書がどこで仕事をしているのかも、知っておきたいポイントです。

大きく分けると、サービス提供会社のクラウド上で動く方式と、自分で用意したコンピューターで動かす方式があります。

### クラウド型：サービス提供会社の環境で動く

クラウド型のAI秘書は、サービス提供会社が用意したコンピューターで仕事を進めます。

公開Webページの確認など、クラウド上で完結する仕事なら、自宅のパソコンを切っても実行できる場合があります。

スマホは、仕事を依頼したり、結果を受け取ったりするための窓口です。

ただし、自宅のパソコンにしかないファイルを直接操作する仕事などは、そのパソコンの起動や通信が必要になる場合があります。

### 自己運用型：自分のPCやサーバーで動く

自分でAIエージェントの実行環境を作る方式です。

自宅のパソコンで動かしていれば、そのパソコンを切ると、通常は仕事も止まります。

一方、常時稼働するレンタルサーバーなどを用意すれば、自宅のパソコンを切っていても動かせます。

ただし、導入や設定、更新、セキュリティ対策などを自分で管理する必要があります。

| 比較項目 | クラウド型 | 自己運用型 |
|---|---|---|
| 動く場所 | 提供会社の環境 | 自分のPC・サーバー |
| 自宅PCの起動 | クラウドで完結するなら不要 | 自宅PCで実行するなら必要 |
| 通信 | クラウド側で必要 | 実行環境で必要 |
| 導入・保守 | 提供会社が主に担当 | 自分で担当 |
| 費用 | 無料枠・契約料金など | 機材・電気代・API料金など |
| 権限管理 | サービスの設定を利用 | 自分で構成・管理 |

どちらの方式でも、通信障害、利用枠の不足、外部アプリとの連携切れなどで、仕事に失敗する場合があります。

また、スマホがオフラインでもクラウドでの仕事は進むことがありますが、通知を受け取るにはスマホ側の通信が必要です。

**「常時動く」と「必ず成功する」は別の話です。**

公式情報：[ChatGPTの定期実行ガイド](https://developers.openai.com/training/walkthroughs/scheduled-tasks) ／ [OpenClawの実行の仕組み](https://docs.openclaw.ai/automation/cron-jobs/how-it-works)

</details>

</section>

<section id="assistant-comparison" className="assistant-chapter">

## 日本で使えるAI秘書を比較する

週1回の公開ページ確認なら、普段のChatGPTに「スケジュール済み」があるか確認してみましょう。**対象の無料アカウントから試せます。**

### 日本での提供状況と料金

確認日：2026年11月29日

| サービス | 日本で使う条件 | 無料利用 | 有料料金の目安 |
|---|---|---|---|
| ChatGPTのタスク | 対象アカウント | あり | Plus 月20ドルなど |
| Dots | 対象Pro・一部Plus | 確認できず | Plus 月20ドル／Pro 月100ドル〜 |
| Muse | 日本提供済み・機能差あり | あり | Power 月20ドル／Maximum 月100ドル |
| Claude Duet | 有料契約＋招待 | 確認できず | Pro 月20ドル〜 |
| OpenClaw | 自分で環境を構築 | 本体無料 | 運用費・AI利用料などは別途 |

料金は代表的な米ドル建ての月払い価格です。日本での最終価格は、税や購入経路などにより異なります。

公式情報：[ChatGPT料金](https://chatgpt.com/pricing/) ／ [Dots利用条件](https://help.openai.com/ja-jp/articles/20001530-getting-started-with-your-dot) ／ [Muse料金](https://www.meta.com/ja-jp/help/subscriptions/1021145227643680/) ／ [Claude料金](https://claude.com/ja/pricing) ／ [Claude Duet利用条件](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) ／ [OpenClaw公式リポジトリ](https://github.com/openclaw/openclaw)

<details className="assistant-fold">
<summary>各サービスの管理方法・利用条件を詳しく見る</summary>

代表的な選択肢として、OpenAIのDots、MetaのMuse、AnthropicのClaude Duet、自己運用型のOpenClawがあります。

また、AI秘書専用のサービスを利用しなくても、ChatGPTのスケジュール済みタスクで定期チェックを設定できます。

まずは、自分が任せたい仕事と利用条件を比べてみましょう。

### 定期チェックと管理方法の比較

| サービス | 継続・定期実行 | 確認・停止方法 |
|---|---|---|
| ChatGPTのタスク | 日時指定・条件付き監視 | Scheduledから管理 |
| Dots | 継続的な仕事・タスク | プロフィール・タスク管理 |
| Muse | リマインダー・定期タスク | Upcoming・会話から取り消し |
| Claude Duet | 継続的な仕事・接続先の確認 | Tasks・連携設定 |
| OpenClaw | スケジュールなどを自己設定 | Automations・実行環境の管理 |

Claude Duetについては、今回の実習と同じ任意の公開Webページの曜日指定監視を設定する具体的な手順は、公式資料から確認できていません。

この表は機能と利用条件を比較したものであり、監視精度や性能の優劣を示す実測比較ではありません。

公式情報：[ChatGPTタスク管理](https://help.openai.com/ja-jp/articles/10291617-scheduled-tasks-in-chatgpt) ／ [Dots管理方法](https://help.openai.com/ja-jp/articles/20001530-getting-started-with-your-dot) ／ [Muse定期タスク](https://www.meta.com/en-gb/help/superintelligence/1484325780075655/) ／ [Claude Duetヘルプ](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) ／ [OpenClaw Automations](https://docs.openclaw.ai/automation/cron-jobs)

### ChatGPTのスケジュール済みタスク：まずは身近なAIで試す

通常のChatGPTから、決められた日時に仕事を実行するよう依頼できます。

公式ヘルプでは、過去の実行結果を利用して変化を確認するモニタリングタスクや、終了条件の設定も案内されています。

対象の無料アカウントでも利用できるため、まず週に一度の確認を試したい人に向いています。

ただし、無料プランでは実行時間や頻度などに制限があります。

Gmail、Slack、GitHubなどとの連携も、対応するアカウントで利用できます。

今回の実践編では、外部アプリを接続せず、公開Webページの定期確認だけを設定します。

公式情報：[ChatGPTのスケジュール済みタスク](https://help.openai.com/ja-jp/articles/10291617-scheduled-tasks-in-chatgpt)

### Dots：ChatGPTを継続的な仕事の相棒にする

Dotsは、ChatGPT内で利用できるOpenAIのパーソナルAIエージェントです。

個々のAI秘書をdotと呼び、名前や外見を設定できます。

専用のクラウドコンピューターで動き、これまでの会話で得た情報や接続済みアプリを活用して、継続的な仕事を進めます。

必要に応じてWorkやCodexに仕事を任せることもできます。

日本では、18歳以上の対象Proユーザーと、一部のPlusユーザーが利用できます。

Plusへの提供は段階的なので、契約すれば必ず利用できるというわけではありません。

代表的な月払い料金は以下のとおりです。

| プラン | 月額 |
|---|---:|
| Plus | 20ドル |
| Pro 100 | 100ドル |
| Pro 200 | 200ドル |
| Pro 500 | 500ドル |

なお、ProからPlusに変更した場合は、すでに利用していたdotへのアクセスを失うと公式ヘルプで案内されています。

対応するメールやカレンダーなどのアプリとの連携も可能です。

停止するには、dotのプロフィールから一時停止を選択します。

ただし、独立して動いている定期タスクやWork・Codexの仕事は、別途停止が必要な場合があります。

すでにChatGPTを利用していて、定期チェックだけでなく、長期的な仕事を任せたい人に向いています。

公式情報：[dotスタートガイド](https://help.openai.com/ja-jp/articles/20001530-getting-started-with-your-dot) ／ [ChatGPT Proの料金](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers)

### Muse：無料からAI秘書を体験したい

Museは、Metaが提供するパーソナルAIエージェントです。

2026年10月に日本でも提供が始まり、iOS、Android、Webから利用できます。

専用のクラウド環境で動き、Webサイトの閲覧や定期的な仕事、リマインダーなどに対応しています。

Gmailなどのメールサービスやカレンダーをはじめ、対応する外部サービスとの連携も可能です。

無料でも利用できますが、使用量に上限があります。

有料プランの公式料金は以下のとおりです。

| プラン | 月額 | 週間利用枠 |
|---|---:|---:|
| 無料 | 0ドル | 上限あり |
| Power | 20ドル | 5億Museトークン |
| Maximum | 100ドル | 30億Museトークン |

トークンとは、AIが情報を処理する際に使われる量の単位です。

ただし、他社のAIサービスとトークン数を単純に比較することはできません。

有料契約にはMetaアカウントと年齢条件があります。また、地域やアカウントによって機能や利用条件が異なります。

定期タスクは、アシスタントのアイコンからUpcomingを開いて確認できます。

不要なタスクは、会話の中で取り消すよう依頼できます。

Activity logでは、AIが行った操作や付与した権限の履歴を確認できます。ただし、すべての定期実行結果が詳細に記録されることまでは確認できていません。

連携したアプリの権限は設定から管理できます。

無料からAI秘書を体験してみたい人にとって、有力な選択肢です。

公式情報：[Muse日本提供のお知らせ](https://about.fb.com/ja/news/2026/10/muse-personal-ai-agent-launches-in-japan/) ／ [Museの料金](https://www.meta.com/ja-jp/help/subscriptions/1021145227643680/) ／ [定期タスクの管理](https://www.meta.com/en-gb/help/superintelligence/1484325780075655/) ／ [操作・権限の確認](https://www.meta.com/en-gb/help/superintelligence/1385290430137537/) ／ [外部アプリとの連携](https://www.meta.com/en-gb/help/superintelligence/1687253048996149/)

### Claude Duet：仕事や連絡を継続的に整理したい

Claude Duetは、Anthropicが提供するパーソナルAIエージェントです。

専用のクラウドコンピューターを使い、メールや予定などを整理したり、調査や資料作成を進めたりします。

Claudeで設定した記憶や連携アプリも活用できます。

2026年11月29日時点で、日本は研究プレビューの対象地域に含まれています。

ただし、次の対象プランのいずれかを契約したうえで、招待を受ける必要があります。

| プラン | 月額 |
|---|---:|
| Pro | 20ドル |
| Max | 100ドル |
| Ultra | 200ドル |

研究プレビュー中は対象プランに追加料金なしで含まれますが、バックグラウンドでの作業も契約プランの利用枠を消費します。

GmailやGoogleカレンダー、Google Drive、Slackなど、対応アプリとの連携を活用するサービスです。

Tasksタブから仕事の進行状況を確認し、完了を管理できます。

連携したアプリはClaudeの設定から解除できます。

ただし、任意の公開Webページを指定曜日に確認する設定方法や、継続監視全体を一括停止する具体的な操作手順については、今回確認した公式資料だけでは確定できませんでした。

利用を開始した際には、自分の画面で仕事の終了方法や連携解除方法を確認してください。

公式情報：[Claude Duetスタートガイド](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) ／ [Claude Duet製品ページ](https://claude.com/product/claude-duet) ／ [Claude料金](https://claude.com/ja/pricing)

### OpenClaw：自分でAI秘書を運用する

OpenClawは、ここまでのサービスとは少し異なります。

AIエージェントを動かすための仕組みがオープンソースとして公開されており、自分のパソコンやサーバーに導入できます。

好みのAIモデル、検索機能、メッセージアプリなどを組み合わせ、自分の使い方に合わせて環境を作ります。

OpenClaw本体のライセンス料金は不要ですが、AIモデルのAPI料金、サーバー代、電気代などは別途発生する可能性があります。

OpenClawでは、Gatewayと呼ばれる実行環境が、設定された定期的な仕事を管理します。

自宅のパソコンで運用している場合は、この実行環境が動いている必要があります。

Automationsから定期タスクや実行履歴を確認でき、不要になった仕事は一時停止または削除できます。

TelegramやDiscordなど、対応するメッセージ経路も組み合わせられます。

自由度が高い一方、更新や障害対応、権限管理、認証情報の保護は利用者側の責任です。

自分のパソコンで動かしていても、外部のAIモデルを利用すれば、情報が外部に送られる場合があります。

初めてAI秘書を使う人が、公開情報を毎週確認したいだけなら、まずはクラウド型の方が手軽でしょう。

OpenClawは、自分で仕組みを作り込みたい人や、運用環境を管理できる人に向いた選択肢です。

公式情報：[OpenClaw公式リポジトリ](https://github.com/openclaw/openclaw) ／ [導入ガイド](https://docs.openclaw.ai/start/getting-started) ／ [実行の仕組み](https://docs.openclaw.ai/automation/cron-jobs/how-it-works) ／ [自動化の管理・停止](https://docs.openclaw.ai/automation/cron-jobs/managing-jobs)

### 結局、どれから始めればいい？

| こんな人 | 検討したい選択肢 |
|---|---|
| ChatGPTをすでに使っている | ChatGPTのタスク |
| 無料から始めたい | 対象のChatGPT無料プラン・Muse |
| ChatGPTで継続的な仕事を進めたい | Dots |
| Claudeを日常的に使っている | Claude Duetの提供状況を確認 |
| 自分でAI秘書の環境を作りたい | OpenClaw |

最初から高額なAI秘書を契約する必要はありません。

まずは、自分が任せたい仕事を一つ決めて、その仕事に対応するサービスを選んでみましょう。

[すまラボ：常時動くAI秘書の比較](/ai/companions/)

</details>

</section>

<section id="assistant-practice" className="assistant-chapter">

## 実践編：公式イベントページを毎週チェックする

ChatGPTの「スケジュール済み」を使い、**大阪市立科学館の公式イベントページを毎週金曜に確認**します。設定に対応しているアカウントで試してください。

<AssistantGuideScreen kind="scheduled" />

<figure className="assistant-figure assistant-figure--weekly-check">
  <ol className="assistant-weekly-flow">
    <li><img src={diagramImages + "weekly-register.webp"} width="86" height="45" alt="" loading="lazy" decoding="async" /><strong>タスクを登録</strong></li>
    <li><img src={diagramImages + "weekly-schedule.webp"} width="82" height="48" alt="" loading="lazy" decoding="async" /><strong>公式ページを定期確認</strong></li>
    <li><img src={diagramImages + "weekly-detect.webp"} width="88" height="47" alt="" loading="lazy" decoding="async" /><strong>前回の記録と比較</strong></li>
    <li><img src={diagramImages + "weekly-alert.webp"} width="72" height="47" alt="" loading="lazy" decoding="async" /><strong>条件に合えば通知</strong></li>
  </ol>
  <ul className="assistant-figure-labels">
    <li><strong>新規あり</strong><span>新しいイベントを通知</span></li>
    <li><strong>変更なし</strong><span>新規情報の通知なし</span></li>
    <li><strong>取得・比較失敗</strong><span>失敗を報告し、基準を維持</span></li>
  </ul>
  <figcaption>初回に比較の基準を作り、その後は毎週金曜に公式ページを確認する流れ。図は実習で想定する動作です。</figcaption>
</figure>

<ol className="assistant-practice-steps">
  <li><a href="#assistant-step-1"><span>1</span>ログイン</a></li>
  <li><a href="#assistant-step-2"><span>2</span>読み取りテスト</a></li>
  <li><a href="#assistant-step-3"><span>3</span>タスク登録</a></li>
  <li><a href="#assistant-step-4"><span>4</span>実行履歴</a></li>
  <li><a href="#assistant-step-5"><span>5</span>通知設定</a></li>
  <li><a href="#assistant-step-6"><span>6</span>停止方法</a></li>
</ol>

まずは[読み取りテスト](#assistant-step-2)で公式ページが読めることを確認します。読めたら、この依頼文を使って登録します。

<CopyablePrompt label="週1回の定期チェック用の依頼文" prompt={weeklyPrompt} heading folded />

<details className="assistant-fold" id="assistant-step-1">
<summary>ステップ1：ChatGPTにログインする</summary>

[ChatGPT公式サイト](https://chatgpt.com/)を開いてログインします。

アカウントを持っていなければ作成してください。

Web版のサイドバーに「スケジュール済み（Scheduled）」という項目があるか確認します。

見つからない場合は、設定から「通知」へ進み、「タスクを管理」が表示されているか確認してください。

公式ヘルプでは、次の利用条件が案内されています。

| プラン | 有効なタスク数の上限 |
|---|---:|
| Free・Go | 3件 |
| Plus | 5件 |
| Pro | 15件 |

無料プランでは、繰り返す仕事は最大1日1回まで設定できます。

実行時刻は、午前・午後・夜などの幅を持たせた時間帯になります。

正確な時刻の指定や1時間ごとの実行には、対象の有料プランが必要です。

機能が表示されない場合は、アカウントの提供条件やアプリのバージョンを確認してください。

公式情報：[ChatGPTのタスク利用条件・上限](https://help.openai.com/ja-jp/articles/10291617-scheduled-tasks-in-chatgpt) ／ [ChatGPTの対応国・地域](https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories)

</details>

<details className="assistant-fold" id="assistant-step-2">
<summary>ステップ2：まず、公式ページを正しく読めるか試す</summary>

いきなり定期チェックを登録する必要はありません。

まず、通常のチャットで以下の文章を入力してみてください。

**読み取りテスト用の依頼文**

<CopyablePrompt label="読み取りテストの依頼文" prompt={readingPrompt} />

回答が表示されたら、自分でも公式ページを開きます。

イベント名や開催日が合っているか、リンクを開けるか確認してください。

今回の記事制作では、実際に科学館の公式ページを開き、開催期間や対象者、申込方法などが掲載されていることを確認しました。

同じ日に似た名前のワークショップが開催されていても、対象年齢や開始時刻が異なる場合があることも確認できました。

そのため、イベント名やURLだけで同じイベントかどうかを判断するのは不十分です。

ページを読み取れない場合は、そのまま定期実行を設定しないようにしましょう。

通常のチャットで正しく読み取れたとしても、定期実行で必ず同じ結果になるとは限りません。

登録後にも確認が必要です。

公式情報：[大阪市立科学館の公式イベントページ](https://www.sci-museum.jp/event/) ／ [ChatGPTの定期実行ガイド](https://developers.openai.com/training/walkthroughs/scheduled-tasks)

</details>

<details className="assistant-fold" id="assistant-step-3">
<summary>ステップ3：定期チェックを登録する</summary>

通常のチャットでの確認ができたら、次の依頼文を入力します。

「スケジュール済み」から「新しいタスク」を選んで設定する方法もあります。

#### 登録されたことを必ず確認する

<AssistantGuideScreen kind="created" />

AIが「分かりました。毎週確認します」と答えただけでは、自動実行が登録されたとは限りません。

「スケジュール済み」を開き、対象のタスクが一覧に表示されているか確認してください。

特に確認したいのは、次の5項目です。

- 毎週金曜日に設定されている。
- 日本時間になっている。
- 次回実行予定が表示されている。
- 新規イベントの通知条件が設定されている。
- 終了日が設定されている。

通知条件などが独立した設定項目として表示されない場合は、保存されたタスクの依頼文を確認してください。

自動終了を設定できない場合は、終了日に手動で停止する予定をスマホのカレンダーなどに登録しておきましょう。

公式情報：[ChatGPTのタスク作成・編集方法](https://help.openai.com/ja-jp/articles/10291617-scheduled-tasks-in-chatgpt)

</details>

<details className="assistant-fold" id="assistant-step-4">
<summary>ステップ4：初回の定期実行と実行履歴を確認する</summary>

最初の定期実行は、新しいイベントを探すための比較基準を作る回です。

すでに掲載されているイベントを、すべて新着情報として通知する必要はありません。

「スケジュール済み」から、登録したタスクを選択します。

最新結果や実行履歴を開いて、公式ページが正常に確認できたか調べます。

公式の操作ガイドでは、最新結果や実行履歴の確認が案内されています。

確認したいのは、次の内容です。

- 最初の定期実行が完了しているか。
- 正しい公式ページを確認したか。
- 比較の基準が作成されているか。
- 次回実行予定があるか。

比較の基準ができていなければ、次回の更新情報を正しく判断できない可能性があります。

最初の数回は、通知の有無にかかわらず履歴を確認することをおすすめします。

なお、依頼文で指定した記録方法や重複通知の抑制が、すべてのアカウントで期待どおりに機能することは保証されません。

公式情報：[ChatGPTの定期実行・履歴管理ガイド](https://developers.openai.com/training/walkthroughs/scheduled-tasks)

</details>

<details className="assistant-fold" id="assistant-step-5">
<summary>ステップ5：通知を受け取れるようにする</summary>

<AssistantGuideScreen kind="notification" />

ChatGPTの設定から「通知」を開きます。

対応する環境では、プッシュ通知、メール通知、または両方を選択できます。

スマホでプッシュ通知を受け取りたい場合は、対応するChatGPTモバイルアプリでタスクを作成し、通知を許可する方法が公式ヘルプで案内されています。

スマホ側やブラウザ側でも通知が許可されているか確認してください。

通知の受信を確かめたい場合は、本番の定期チェックとは別に、一度だけのテスト通知を設定する方法もあります。

<CopyablePrompt label="単発の通知テストの依頼文" prompt={notificationPrompt} />

このテストは、通知が届くかを確認するものです。イベントページの変更検知が正常に動いていることを証明するものではありません。

また、タスク数の上限に達している場合は、不要なタスクを停止するなどしてから試してください。

### 通知は、こんな形で届けば分かりやすい

<aside className="assistant-notification" aria-label="架空の通知見本">

**説明用の見本：実際のイベント発表ではありません。**

大阪市立科学館の新着イベント情報

確認日時：2026年12月11日 18:04（日本時間）

変更内容：前回正常に取得した一覧にはなかったイベントを1件確認しました。

イベント名：冬の星空観察ワークショップ（架空）

開催日：2027年1月16日

概要：冬の星空や星座について学ぶ体験型イベント。

公式リンク：[大阪市立科学館のイベントページ](https://www.sci-museum.jp/event/)

</aside>

実際には、取得できた公式イベント詳細ページへのリンクを優先します。

AIの通知だけで参加を決めるのではなく、予約や申し込みの前には自分でも公式情報を確認してください。



公式情報：[ChatGPTの通知設定](https://help.openai.com/ja-jp/articles/10291617-scheduled-tasks-in-chatgpt)

</details>

<details className="assistant-fold" id="assistant-step-6">
<summary>ステップ6：停止方法を確認する</summary>

<AssistantGuideScreen kind="pause" />

旅行が終わったあとも、情報を調べ続けてもらう必要はありません。

今回のタスクには終了日を設定していますが、途中で止める方法も覚えておきましょう。

ChatGPTの「スケジュール済み」から登録したタスクを開きます。

| 操作 | 意味 |
|---|---|
| 一時停止 | 今後の定期実行を止める |
| 再開 | 一時停止したタスクを再び有効にする |
| 編集 | 頻度や依頼内容を変更する |
| 削除 | 不要なタスクを取り除く |

練習が目的であれば、一度一時停止して、その状態を確認してください。

旅行まで利用したい場合は、必要に応じて再開します。

なお、すでに実行中の仕事がある場合は、その状態も別に確認してください。

アプリを閉じるだけでは、自動実行は止まりません。

公式情報：[ChatGPTのタスク管理・停止方法](https://help.openai.com/ja-jp/articles/10291617-scheduled-tasks-in-chatgpt)

</details>

<details className="assistant-fold">
<summary>実習の設定例と完了チェックリスト</summary>

ここからは、定期チェックを設定してみましょう。

今回使用するのはChatGPTのスケジュール済みタスクです。

日本で利用でき、対象アカウントでは無料から始められます。Dotsの利用は必須ではありません。



### 今回のゴール

大阪市立科学館の公式イベントページを毎週金曜日に確認し、新しいイベントが掲載された場合に知らせてもらいます。

| 設定項目 | 内容 |
|---|---|
| 確認先 | 大阪市立科学館の公式イベントページ |
| 頻度 | 毎週金曜日 |
| 時刻 | 午後6時・日本時間 |
| 無料プラン | 金曜日の夜など |
| 通知条件 | 新規イベントの掲載 |
| 例外 | 初回の基準作成・確認失敗時の報告 |
| 終了日 | 2027年1月29日 |
| 外部アプリ連携 | 不要 |

確認先：[大阪市立科学館の公式イベントページ](https://www.sci-museum.jp/event/)

終了日は練習用です。実際に利用する際は、自分の旅行日程に合わせて変更してください。

### 実習の完了チェックリスト

- <label><input type="checkbox" /> 指定した公式ページを正しく読み取れた。</label>
- <label><input type="checkbox" /> 毎週の定期タスクが登録されている。</label>
- <label><input type="checkbox" /> 次回実行予定と終了日を確認できた。</label>
- <label><input type="checkbox" /> 初回の定期実行結果を確認できた。</label>
- <label><input type="checkbox" /> 実行履歴を確認できた。</label>
- <label><input type="checkbox" /> 通知の受信を確認できた。</label>
- <label><input type="checkbox" /> 一時停止・再開・削除の方法が分かった。</label>

最初の定期実行がまだ行われていない場合は、その項目を未確認のままにしてください。

タスクを作った時点で、すべての確認が終わったことにはなりません。

</details>

</section>

<section id="assistant-permissions" className="assistant-chapter">

## AI秘書に任せる範囲を決める

公開情報の調査と自分への通知から始めましょう。**申し込み・購入・第三者への連絡は自分で確認**します。

<figure className="assistant-figure assistant-figure--stop-controls">
  <ul className="assistant-figure-labels">
    <li>
      <img src={diagramImages + "stop-notifications.webp"} width="46" height="38" alt="" loading="lazy" decoding="async" />
      <div><strong>通知をオフにする</strong><span>通知を止める</span></div>
    </li>
    <li>
      <img src={diagramImages + "stop-schedule.webp"} width="44" height="37" alt="" loading="lazy" decoding="async" />
      <div><strong>定期タスクを停止する</strong><span>今後の定期実行を止める</span></div>
    </li>
    <li>
      <img src={diagramImages + "disconnect-apps.webp"} width="47" height="38" alt="" loading="lazy" decoding="async" />
      <div><strong>アプリ連携を解除する</strong><span>対象アプリへのアクセスを外す</span></div>
    </li>
  </ul>
</figure>

<details className="assistant-fold">
<summary>任せる範囲と、通知・定期実行・アプリ連携の止め方</summary>

AI秘書は、利用者の代わりに行動できるからこそ便利です。

でも、最初から何でも任せる必要はありません。

<div className="agent-dialogue assistant-dialogue">
  <CharacterBubble speaker="himari" mood="curious" avatarSrc="/images/characters/faces/himari-curious-agent-guide.webp">イベントを見つけてくれるのは便利だけど、勝手にチケットを買われるのは困るな。</CharacterBubble>
  <CharacterBubble speaker="labo" mood="point" avatarSrc="/images/characters/faces/labo-point-agent-guide.webp">調べることと、実際に申し込むことを分けよう。お金や大切な情報に関わる操作は、自分で確認してから進めるといいよ。</CharacterBubble>
</div>

### 最初は公開情報の確認だけで十分

| AIに任せる仕事 | 最初のおすすめ設定 |
|---|---|
| 公開Webページを調べる | 許可 |
| 情報を比較・整理する | 許可 |
| 自分に結果を通知する | 許可 |
| メールの下書きを作る | 必要に応じて許可 |
| 第三者へのメール送信 | 人が確認してから |
| 予約・申し込み | 人が確認してから |
| 商品・チケットの購入 | 人が確認してから |
| ファイルの削除 | 原則として許可しない |

対応するサービスに承認や権限の設定がある場合は、依頼文だけでなく、実際の設定画面でも確認してください。

例えばDotsでは、操作の種類に応じて事前確認や利用者への引き継ぎを設定できます。

Museでも、外部アプリやWebサイトへのアクセスについて、許可の範囲を管理できます。

Claude Duetでは、メール送信、支払い、文書への署名、削除などを実行する前に利用者の承認を求めるよう設計されています。

ただし、こうした仕組みがあっても、AIが判断を誤る可能性はあります。

今回のイベント確認では、Gmailやカレンダー、クレジットカード、自宅のファイルとの連携は必要ありません。

使わない権限を与えずに始めることが、安全な利用につながります。

公式情報：[Dotsの確認・カスタムルール](https://help.openai.com/ja-jp/articles/20001530-getting-started-with-your-dot) ／ [Museの権限管理](https://www.meta.com/en-gb/help/superintelligence/1385290430137537/) ／ [Claude Duetの承認機能](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)

### Webページに書かれた指示にも注意

AIが読むWebページやメールには、AIに意図しない操作をさせようとする文章が含まれる可能性があります。

この問題を、プロンプトインジェクションと呼びます。

例えば、調査とは無関係な指示に従わせ、別のサイトに情報を送信させようとするケースです。

AIへの指示だけで完全に防げるものではありません。

そのため、不要な連携や権限を与えず、重要な操作は人が確認する仕組みにすることが大切です。

### 停止方法は3種類ある

AI秘書を利用するときは、次の違いを覚えておきましょう。

| 操作 | 何が止まる？ |
|---|---|
| 通知をオフにする | 対象の通知 |
| 定期タスクを停止する | 対象タスクの今後の定期実行 |
| アプリ連携を解除する | 解除した連携を通じた今後のアクセス |

通知をオフにしても、AIは調査を続けている場合があります。

タスクを停止しても、Gmailなどへの連携権限は残る場合があります。

連携を解除しても、その連携を必要としない定期タスクは続く場合があります。

また、過去に取得した情報や、すでに実行した操作が取り消されるわけではありません。

Dotsのようなサービスでは、秘書本体を停止しても、独立して動いている仕事が続く場合があります。

不要になった場合は、通知設定、タスク一覧、接続済みアプリをそれぞれ確認してください。



公式情報：[Dotsの一時停止と独立したタスクについて](https://help.openai.com/ja-jp/articles/20001530-getting-started-with-your-dot)

</details>

### 通知が来ないとき、何を確認すればいい？

**通知がないときは、まず実行履歴を見ます。** 同じ「通知なし」でも、理由によって対処が違います。

<figure className="assistant-figure assistant-figure--outcomes">
  <img src={diagramImages + "no-alert-outcomes.webp"} width="1440" height="480" alt="" loading="lazy" decoding="async" />
  <ul className="assistant-figure-labels">
    <li><strong>変更なし</strong><span>正常に比較できていれば、次の確認を待つ。</span></li>
    <li><strong>取得・比較失敗</strong><span>公式ページや前回の記録を確認する。</span></li>
    <li><strong>未実行・遅延</strong><span>タスクの状態と次回の予定を見る。</span></li>
  </ul>
</figure>

<details className="assistant-fold">
<summary>通知がない場合の確認手順と対処表</summary>

AI秘書を使ううえで、とても大切なことがあります。

**通知が来ないからといって、新しい情報がなかったとは限りません。**

次のような状況が考えられます。

| 状況 | 確認すること | 対応 |
|---|---|---|
| 変更なし | 正常に実行され、新規掲載なしと確認できている | 次回の確認を待つ |
| 取得失敗 | 公式ページを正しく読み取れなかった | URLやアクセス状況を確認 |
| 比較不能 | 以前の記録を参照できなかった | 比較の基準を確認・再作成 |
| 未実行・遅延 | 予定時刻を過ぎても実行結果が見当たらない | タスクの状態や利用枠を確認 |
| 通知だけ届かない | 新着情報の結果はあるが通知がない | 通知設定を確認 |

これらは確認結果を理解するための分類であり、製品の画面に同じ名称が表示されるとは限りません。

確認するときは、次の順番がおすすめです。

1. タスクが有効になっているか確認する。
2. 実行履歴があるか確認する。
3. 公式ページの取得に成功したか確認する。
4. 前回の情報と比較できたか確認する。
5. 新規情報がある場合は通知設定を確認する。

ChatGPTでは、長期間使われていないタスクや、関連するチャットをアーカイブ・削除した場合などに、タスクが一時停止することがあります。

通知が来なくなったときは、次回実行予定も確認してください。

実行履歴が十分に確認できない場合は、一時的に毎回の結果を報告する設定へ変更する方法もあります。

それでも正常に確認できたか分からない場合は、通知がないことを根拠に「変更なし」と判断しないようにしましょう。

また、今回の実習では新規イベントの掲載だけを通知対象にしています。

既存イベントの中止や日程変更、申込期限の変更も知りたい場合は、別途通知条件に加える必要があります。

特にチケットの発売や申し込みなど、見逃したくない情報では、公式メールマガジンや施設の公式通知も併用すると安心です。

AI秘書は便利な補助役ですが、情報を必ず見つけられることや、通知が必ず届くことを保証するものではありません。

公式情報：[ChatGPTのタスクが一時停止する条件](https://help.openai.com/ja-jp/articles/10291617-scheduled-tasks-in-chatgpt)

</details>

</section>

<section id="assistant-faq" className="assistant-chapter">

## AI秘書について、よくある質問

<div className="assistant-faq-list">

<details className="assistant-faq">
<summary>Q. パソコンの電源を切っても動きますか？</summary>

クラウド上で完結する仕事なら、パソコンを切っても実行できる場合があります。

一方、自宅のパソコンでOpenClawを動かしていたり、AIがそのパソコン内のファイルを操作したりする場合は、端末の起動と通信が必要になることがあります。

</details>

<details className="assistant-faq">
<summary>Q. 無料でも試せますか？</summary>

対象のChatGPT無料アカウントでは、スケジュール済みタスクを利用できます。

Museにも使用量の上限がある無料プランがあります。

ただし、利用枠や提供機能には違いがあります。

個人向けのDotsやClaude Duetは、今回確認した範囲では対象の有料プランが必要です。

</details>

<details className="assistant-faq">
<summary>Q. スマホだけでも使えますか？</summary>

クラウド型のサービスなら、対応するスマホアプリから仕事を依頼したり、通知を受け取ったりできます。

タスク管理画面がアプリで見つからない場合は、Web版も確認してください。

Dotsはスマホアプリに対応していますが、スマホのブラウザ版には対応していません。

</details>

<details className="assistant-faq">
<summary>Q. AIは24時間ずっと監視しているのですか？</summary>

必ずしもそうではありません。

設定された間隔で確認する方式や、対応する出来事をきっかけに実行する方式などがあります。

毎週金曜日に確認する設定では、その間に起きたすべての変化を把握できるわけではありません。

</details>

<details className="assistant-faq">
<summary>Q. 通知が来ないときは、どこを見ればいいですか？</summary>

まず、タスクの実行履歴を確認してください。

正常な実行結果があるか、タスクが停止していないかを確認します。

そのうえで、スマホやブラウザ、サービス側の通知設定を確認しましょう。

</details>

<details className="assistant-faq">
<summary>Q. 連携を解除すると、AI秘書は止まりますか？</summary>

解除したアプリへの今後のアクセスは制限されます。

ただし、そのアプリを必要としない仕事や、公開Webページの定期チェックは続く場合があります。

仕事そのものを止めたい場合は、タスクの一時停止や削除も行ってください。

すでに取得された情報まで消去されるとは限りません。

</details>

<details className="assistant-faq">
<summary>Q. 通知が来なかった回も利用枠を消費しますか？</summary>

サービスによっては消費します。

ページを確認し、前回と比較し、通知が不要だと判断するまでにもAIの処理が必要だからです。

ChatGPTの公式ヘルプでも、結果を投稿しない実行が利用枠を消費する可能性について説明されています。

不要になったタスクは停止し、必要以上に高い頻度で実行しないようにしましょう。

</details>

<details className="assistant-faq">
<summary>Q. 調べる頻度を増やした方が便利ですか？</summary>

必ずしもそうではありません。

頻度を増やすほど、更新情報を早く見つけられる可能性がありますが、利用枠の消費も増える場合があります。

毎週の確認で十分な情報なら、毎時間調べる必要はありません。

何を調べたいか、どのくらい早く知りたいかに合わせて設定しましょう。

公式情報：[ChatGPTのスケジュール済みタスク](https://help.openai.com/ja-jp/articles/10291617-scheduled-tasks-in-chatgpt) ／ [dotスタートガイド](https://help.openai.com/ja-jp/articles/20001530-getting-started-with-your-dot) ／ [Museヘルプセンター](https://www.meta.com/ja-jp/help/superintelligence/1303670544995562/)

</details>

</div>

</section>

<section id="assistant-conclusion" className="assistant-chapter">

## まとめ：毎週調べていることを、一つだけAIに任せよう

公開情報の週1回チェックから始めましょう。登録したら、**実行履歴・通知・停止方法**を確認します。

### 次に読む記事

<div className="assistant-related">

<div>

**自分に合ったAIを選びたい**

[すまラボのAI比較ガイド](/ai/)

相談、調査、文章作成、画像生成など、目的に応じてAIを比較できます。

</div>

<div>

**常時動くAI秘書の違いをもっと知りたい**

[常時動くAI秘書の比較](/ai/companions/)

Dots、Muse、Claude Duet、OpenClawの特徴や利用条件を比較しています。

</div>

<div>

**AIにまとまった仕事を任せてみたい**

[AIエージェント入門](/articles/ai-agent-guide/)

チャットAIと作業エージェントの違いから、調査や資料作成の任せ方まで紹介します。

</div>

</div>

<details className="assistant-fold">
<summary>本記事の調査・検証範囲</summary>

製品・料金・提供条件の確認日：2026年11月29日

| 確認項目 | 確認状況 |
|---|---|
| 各サービスの公式ヘルプ | 資料確認済み |
| 日本での提供条件 | 資料確認済み |
| 代表的な公式料金 | 資料確認済み |
| 科学館の公式ページへのアクセス | 確認済み |
| 掲載イベント情報の取得 | 確認済み |
| 定期監視の判定条件 | 想定ケースで確認 |
| 無料アカウントでのタスク登録 | 実機未検証 |
| スマホへの通知到着 | 実測なし |
| 複数週にわたる監視精度 | 実測なし |
| 終了日での自動停止 | 公式仕様確認・実測なし |

本記事は公式資料に基づく入門ガイドです。定期監視の長期的な実測や、各サービスの性能を比較する実機検証記事ではありません。

サービスの機能、提供条件、料金、操作画面は今後変更される場合があります。

</details>

</section>
