# final_article.md — 2026年12月26日 図解版の本文（部品は記事MDXで読み込み）
---
<div className="agent-editorial-intro">

**AIエージェント**は、目標に合わせて道具を選び、途中の結果を見ながら次の作業を決める仕組みです。

</div>

<section className="agent-chapter agent-chapter--summary">

## 30秒で分かる基本

<AgentGuideFlow label="旅行のしおりを作る例" steps={[["map","旅の条件を伝える"],["research","AIが調査・修正"],["note","しおりを確認"]]} />

<ul>
  <li data-summary-point="subject"><p data-reader-scope="relevant">調査や資料作りを頼むなら、目標を日本語で。</p></li>
  <li data-summary-point="context">商品比較、Excelの表、プレゼン資料、Webサイトに。</li>
  <li data-summary-point="audience"><p data-reader-scope="unaffected">相談だけならチャットで十分。日常の調査にプログラミングやGitHubの知識は不要。</p></li>
  <li data-summary-point="answer"><strong>日本で無料から</strong>　対象機能・アカウント・利用枠を確認。権限と個人情報の管理、成果物や送信・購入・削除の確認は自分で。</li>
</ul>

<AgentGuideDialogue lines={[{"speaker": "ひまり", "text": "AIって、質問に答えてくれるものだと思ってた！"}, {"speaker": "らぼまる", "text": "相談もできるし、対応する道具があれば仕事まで頼めるんだ。まずは自分で確認できる小さな仕事から始めよう。"}]} />

</section>

<section className="agent-chapter agent-chapter--differences">

## チャットAIと何が違う？

<div className="agent-editorial-spread">

<div className="agent-spread-copy">

雨の日の家族旅行なら、どこまで頼みますか？

**相談する**　「日帰りの候補は？」次の調査は自分で決めます。

**作業を任せる**　「営業日と家族の交通費・入場料を調べ、予算に合う施設の比較表としおりを作って」

**継続して見守る**　「宿泊費が予算内なら知らせて」毎日の確認には定期実行機能が必要です。

</div>

<figure className="article-slide-figure agent-guide-figure">
  <picture>
    <source media="(min-width: 700px)" srcSet="/images/articles/ai-agent-guide/three-ways-editorial.webp" width="1360" height="617" />
    <img src="/images/articles/ai-agent-guide/how-to-delegate-imagegen.webp" alt={"相談、作業を任せる、継続して見守るという3つの使い方を、候補の回答、比較表の成果物、通知で比較"} width="1122" height="1402" loading="lazy" decoding="async" />
  </picture>
  <figcaption>同じ旅行の例で、AIに相談する、作業を任せる、継続的に見守ってもらう場合を比べています。</figcaption>
</figure>

</div>

**見分けるポイントは、途中の判断をどこまで任せられるか。** 休館なら別の施設を探すなど、状況に合わせて作業や道具を選びます。チャットでも検索やファイル作成など複数の工程を進められる場合があり、任せられる範囲は製品や設定で変わります。

[Anthropicの設計ガイド](https://www.anthropic.com/research/building-effective-agents)／[OpenAIの設計ガイド](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/)

</section>

<section className="agent-chapter agent-chapter--uses">

## 生活や仕事で何を任せられる？

受け取りたいものから、頼み方を考えてみましょう。使える道具や接続先によって、任せられる仕事は変わります。

<AgentUseCases />

[ChatGPT Workの活用例](https://learn.chatgpt.com/docs/get-started-with-work)／[Claude Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)／[Gemini Tasks](https://support.google.com/gemini/answer/17094507?hl=ja)

<AgentGuideDialogue lines={[{"speaker": "ひまり", "text": "パワポの作り方を教えてくれるだけじゃなく、資料まで作ってくれるの？"}, {"speaker": "らぼまる", "text": "そう。対応するサービスなら、ファイルそのものを作れるよ。数字や文章、見た目が正しいかは使う前に確かめようね。"}]} />

</section>

<section className="agent-chapter agent-chapter--examples">

## 実際の成果物を見てみよう

<div className="agent-case-grid">

<div className="agent-case-card">

<span className="agent-case-badge">事例 1</span>

### すまラボの記事制作

<img className="agent-case-icon" src="/images/articles/ai-agent-guide/article-case-icon.webp" alt="" width="224" height="224" loading="lazy" decoding="async" />

この記事も、人が編集方針を決め、AIの原稿を読んで監査や修正を依頼しました。

<AgentGuideFlow label="すまラボの記事制作" steps={[["list","人が方針を決定"],["edit","AIが調査・執筆"],["research","人が読み直す"]]} />

AIは公式情報を調べ、原稿と図解を作成。初心者への伝わりやすさ、技術的な正確さ、サイト掲載上の問題を点検し、修正した原稿と素材を整理しました。

<details className="agent-case-details">
<summary>制作の流れと図解を見る</summary>

<figure className="article-slide-figure agent-guide-figure">
  <img src="/images/articles/ai-agent-guide/article-production-imagegen.webp" alt={"すまラボの記事制作で実際に行った、調査、原稿・図解の作成、監査、修正の工程と成果物"} width="1122" height="1402" loading="lazy" decoding="async" />
  <figcaption>編集の方針は人が決め、調査、原稿、図解の作成と修正を複数回に分けてAIに頼みました。</figcaption>
</figure>

</details>

</div>

<div className="agent-case-card">

<span className="agent-case-badge">事例 2</span>

### 架空の施設データから旅行比較ページを作る

<img className="agent-case-icon" src="/images/articles/ai-agent-guide/travel-case-icon.webp" alt="" width="224" height="224" loading="lazy" decoding="async" />

**大人2人と子ども2人で12,000円以内**（食費を除く）。片道90分以内で指定日に営業する屋内施設を、架空のデータからAIが選びました。

<AgentGuideBudget />

[成果物サンプルを開く（HTML）](/examples/ai-agent-guide/travel_comparison.html) ／ [練習用の架空データ（CSV）](/examples/ai-agent-guide/travel_input.csv) ／ [検算結果（JSON）](/examples/ai-agent-guide/travel_result.json)

<details className="agent-guide-capture">
  <summary>サンプルの画面を見る</summary>
<figure className="article-slide-figure agent-guide-figure">
  <img src="/images/articles/ai-agent-guide/06_demo_capture.webp" alt={"架空データ5施設を条件で絞り込んで作成した旅行比較ページの実際の表示"} width="780" height="2972" loading="lazy" decoding="async" />
  <figcaption>作成したHTMLの表示例。施設名と料金には架空のデータを使っています。</figcaption>
</figure>
</details>

用意したデータをHTMLにまとめた実演です。実際の旅行では訪問日の営業状況や最新料金を公式サイトで確認してください。

</div>

</div>

</section>

<section className="agent-chapter agent-chapter--mechanics">

## なぜAIが仕事を進められるの？

<div className="agent-editorial-spread agent-editorial-spread--loop">

<div className="agent-spread-copy">

**施設Bは休館。次に調べるのは、代わりの施設Dです。** 比較表を作る途中でも、結果に合わせて作業を変えます。

### 作業を進めるための6つの要素

- **目標と指示**　訪問日・予算を指定。3件未満なら見つかった分と未確認点だけ報告。
- **AIモデル**　営業日の確認や料金計算など、次の作業を選ぶ。
- **道具**　検索、計算、ファイルへの保存を実行。
- **作業記録**　営業日・出典・除外理由を次の判断に使う。
- **権限**　読めるファイルや予約などの操作を制限。
- **実行環境**　クラウドか手元のPCかで、参照先や継続条件が変わる。

</div>

<div className="agent-loop-visual">

<figure className="article-slide-figure agent-guide-figure">
  <img src="/images/articles/ai-agent-guide/agent-loop-imagegen.webp" alt={"候補を調べ、休館を発見し、候補を入れ替えて比較表を作る例。追加の調査が必要なら作業へ戻る"} width="1122" height="1402" loading="lazy" decoding="async" />
  <figcaption>営業日の確認結果によって、調べる候補が変わります。作業を続ける条件や承認のタイミングは製品によって異なります。</figcaption>
</figure>

<details className="agent-case-details">
<summary>六つの要素の関係を図で見る</summary>

<figure className="article-slide-figure agent-guide-figure">
  <img src="/images/articles/ai-agent-guide/agent-components-imagegen.webp" alt={"AIモデル、指示、道具、作業記録、権限、実行環境の関係を示す図"} width="1122" height="1402" loading="lazy" decoding="async" />
  <figcaption>モデルが選んだ作業を許可された道具が実行し、戻ってきた結果を次の判断に使います。</figcaption>
</figure>

</details>

</div>

</div>

同じモデルでも、メールを読むには接続と許可が、表を保存するには保存用の道具が必要です。

[Google Cloudの基本概念](https://cloud.google.com/resources/core-concepts-ai-agents)／[Anthropicの設計ガイド](https://www.anthropic.com/research/building-effective-agents)

</section>

<section className="agent-chapter agent-chapter--terms">

## 生成AI・Thinking・Deep Researchとの違い

言葉が増えると難しく感じますが、まずは「何をするための機能か」で整理すれば大丈夫です。

| 言葉・機能 | 主に何をする？ |
| --- | --- |
| 生成AI | 文章・画像などを生成する技術。現在の多くのエージェントの中核にもなる |
| チャット | 会話で質問、相談、文章作成などを行う入口 |
| 推論・Thinking | 複雑な問題に対し、より多くの処理を使って考える方式・機能 |
| Deep Research | 複数の情報源を調べ、根拠付きの報告にまとめる機能 |
| 作業エージェント | 道具を使い、必要な工程を選んで目標に向けて進める |
| コーディングエージェント | プログラムの作成・修正・テストに重点を置く |
| スケジュール実行 | 指定時刻や条件で作業する仕組み |
| 常時AI秘書 | 記憶やアプリ連携などを組み合わせ、継続的に支援する使い方 |

これらは排他的な種類ではありません。例えば、推論を使う作業エージェントも、調査に特化したエージェントもあります。Deep Researchは調査向けのエージェント的機能といえます。ChatGPTのDeep researchでは接続アプリを読み取りに使用し、書き込みには使用しないと説明されています。[Deep research公式ヘルプ](https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt)

昔からあるRPA（定型操作の自動化）は、手順が決まっている作業に便利です。AIエージェントは状況に応じた作業選択が特徴。両方を組み合わせることもできます。[MicrosoftのRPA解説](https://www.microsoft.com/en-us/power-platform/products/power-automate/topics/robotic-process-automation/what-is-rpa)

</section>

<section className="agent-chapter agent-chapter--tools">

## AIはどうやってファイルやパソコンを操作するの？

<AgentGuideDialogue lines={[{"speaker": "ひまり", "text": "AIがネットの画面でボタンを押すこともできるの？"}, {"speaker": "らぼまる", "text": "対応する機能ではできるよ。でも自分のパソコンを使う場合と、AIが用意された別のコンピューターを使う場合があるんだ。"}]} />

| 道具の種類 | 具体的な仕事 |
| --- | --- |
| Web検索 | 公開情報を検索して読む |
| ブラウザー操作 | 対応するサイトを開き、クリックやフォーム入力を行う |
| アプリ連携 | 許可されたメールやカレンダーなどのデータを読み、対応範囲内で操作 |
| コード実行 | 計算や集計、ファイル作成、テストを行う |
| パソコン操作 | 許可されたアプリや画面を操作する |

ChatGPT Workのブラウザーは、クラウド上の別のコンピューターで動きます。サイトの読み取りやクリック、入力などを行えると案内されています。ログインや確認、利用規約、サイト側の制約などで止まることもあります。[ChatGPT Workのブラウザー](https://learn.chatgpt.com/docs/browser)

また、**Excelで開けるファイルを新しく作ることと、自分が使っているExcelのブックを直接編集することは別です。** 後者には対象ファイルのアクセスや専用機能が必要な場合があります。「添付の表を読み、新しいファイルに保存して」など、読み元と保存先を伝えましょう。[Workのファイルとアプリ連携](https://help.openai.com/en/articles/20001278-creating-and-editing-documents-spreadsheets-and-presentations-with-chatgpt-work)

</section>

<section className="agent-chapter agent-chapter--environment">

## スマホを閉じても、作業は続くの？

エージェントだから必ず続く、というわけではありません。仕事をどこで実行するかと、サービスが継続実行をサポートしているかで変わります。

<figure className="article-slide-figure agent-guide-figure">
  <img src="/images/articles/ai-agent-guide/where-agents-run-imagegen.webp" alt={"スマホで依頼した後、クラウドのコンピューターで作業する場合と、手元のパソコンとの接続を要する場合を比較"} width="1122" height="1402" loading="lazy" decoding="async" />
  <figcaption>クラウドで継続できる機能も、利用上限や認証、本人確認待ちで止まる場合があります。</figcaption>
</figure>

クラウドとは、サービス側が用意したインターネット上のコンピューターです。例えば、クラウドで作業を継続できるChatGPT WorkやClaude Coworkでは、対応する工程をアプリを閉じた後も進められます。一方、手元のPC内のファイルやローカルアプリが必要な工程では、PCが起動し、必要なアプリが接続されている必要があります。[Workの端末連携](https://learn.chatgpt.com/docs/get-started-with-work)／[Claude Coworkの端末対応](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile)

<AgentGuideDialogue lines={[{"speaker": "ひまり", "text": "スマホでお願いして、帰ったらパソコンで成果を見られることもあるんだね。"}, {"speaker": "らぼまる", "text": "そういう使い方に対応するサービスもあるよ。手元のPCが必要なのか、クラウドだけで完結するのか確認しよう。"}]} />

</section>

<section className="agent-chapter agent-chapter--choice">

## どのAIエージェントを選べばいい？

代表例を、目的と利用条件で整理します。2026年11月29日に確認した公式情報に基づく案内で、性能順位や実機比較ではありません。日本の個別アカウントでの提供状況、料金・機能・利用枠は利用画面と公式ページで確認してください。

| 機能・サービス | 向いている用途と利用条件 |
| --- | --- |
| ChatGPT Work | **調査や分析、資料・ファイルの作成、対応サイトでの作業**。Free・Goはデスクトップ版で制限付き。Plus・ProはWeb・スマホにも対応 |
| Claude Cowork | **ファイル整理や資料作成、複数工程の仕事**。有料プラン。手元のPC操作には接続が必要 |
| Gemini Tasks | **調査、ファイル作成、定期的な確認**。日本では有料AI契約なしでも対象。年齢・アカウント等の条件あり |
| Manus Agentモード | **調査、スライドやWebサイトなどの制作**。FreeではManus 2.0 Lite。利用枠はクレジット制 |
| Perplexity Computer | **調査、資料やアプリの作成など**。有料Proに週次利用枠。条件や追加クレジットを確認 |

[ChatGPTのプラン比較](https://chatgpt.com/pricing/)／[ChatGPT WorkとCodex](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)／[Claude Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)／[Gemini Tasks](https://support.google.com/gemini/answer/17094507?hl=ja)／[Manus](https://help.manus.im/en/articles/17768086-what-are-the-differences-between-chat-mode-and-agent-mode)／[Perplexity ComputerのPro利用枠](https://www.perplexity.ai/ja/hub/blog/perplexity-pro-now-includes-weekly-computer-usage)

作業を任せる以外に、プログラムの修正・テストなどを行う**CodexやClaude Code**、継続的な支援を目指す**ChatGPTのDots**のような入口もあります。Dotsは段階提供のため、対象外のアカウントでは利用できません。[Codex](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)／[Claude Code](https://code.claude.com/docs/en/overview)／[Dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

すまラボでは、目的別に[AI比較ガイド](/ai/)と[作業エージェントの比較](/ai/agents/)も用意しています。まずは自分がすでに使っているAIで小さな仕事を試し、必要な機能が足りなければ他のサービスや有料プランを検討しましょう。

</section>

<section className="agent-chapter agent-chapter--start">

## 無料で試す手順

最初から有料契約する必要はありません。通常の無料チャットで以下の依頼を試し、対応するエージェント機能も利用できるなら、同じ仕事で比べてみましょう。すでにChatGPTを使っているなら、Freeのデスクトップ版でもWorkを制限付きで使えると案内されています。スケジュール済みタスクは利用できるアカウントで、有効なタスク数や実行頻度に条件があります。料金比較表とタスクのヘルプでFreeの記載が異なるため、自分の画面に「スケジュール済み」があるか確かめてください。[ChatGPTのプラン比較](https://chatgpt.com/pricing/)／[ChatGPTのスケジュール済みタスク](https://help.openai.com/ja-jp/articles/10291617-scheduled-tasks-in-chatgpt)

<div className="agent-how-to-grid">

<div className="agent-how-to">

### 方法A：Gemini Tasksで試す

1. [Gemini](https://gemini.google.com/)を開き、個人のGoogleアカウントでログイン。
2. 18歳以上、個人のGoogleアカウント、履歴オンなど、公式ヘルプの利用条件を確認する。
3. パソコンのWeb版なら、入力欄の下にある「タスク」を選ぶ。スマホ版では端末別の公式手順を参照する。入口が見当たらなければアカウント・アプリの条件を確認する。
4. 下の短い依頼文を送り、進捗を見る。承認を求められたら、操作の内容を確認する。
5. 結果の表と出典を開き、条件が合うか確かめる。

日本ではGoogle AIサブスクリプションなしでもTasksを利用できると案内されています。職場・学校のアカウントは対象外で、端末の条件もあります。[Gemini Tasksの公式手順](https://support.google.com/gemini/answer/17094507?hl=ja)

</div>

<div className="agent-how-to">

### 方法B：Manusの無料Agentモードで試す

1. [Manus](https://manus.im/)を開き、アカウントにログイン。
2. Freeで利用可能なAgentモード（Manus 2.0 Lite）を確認する。
3. Agentモードで下の依頼文を送る。
4. 途中の結果や利用可能なクレジットを確認する。
5. 出力された比較表の出典と条件を自分で照合する。

ManusではChatモードでもAgentモードでもクレジットを使用します。使えるモデルと枠は契約・時期によって変わるため、画面の表示を確認してください。[モードと利用条件](https://help.manus.im/en/articles/17768086-what-are-the-differences-between-chat-mode-and-agent-mode)

</div>

</div>

この操作説明は公式資料に基づく一般的な流れで、2026年11月29日の日本の無料アカウントで実機画面を確認したものではありません。名称や配置が異なる場合は、公式の端末別手順を参照してください。

### まずは短い依頼文で試してみよう

<CopyablePrompt label="入門　商品比較" prompt={"予算3万円以内のコードレス掃除機を3つ調べ、価格・重さ・特徴を比較表にして。公式サイトと販売ページのURLを付けてね。購入はしないでください。"} />

もう少し詳しく頼みたいときは、次の依頼文を使えます。

<CopyablePrompt label="初級　条件付きの商品比較" prompt={"送料・税込み3万円以内のコードレス掃除機を3つ調べてください。重量（本体のみか付属品込みかも記載）、通常モードでの連続使用時間、価格、保証、口コミの傾向を比較表にしてください。公式仕様・販売価格・口コミを区別し、出典URLと確認日を付けてください。不明な情報は不明と記載し、条件に合う候補が足りなければそのまま報告してください。購入や外部送信はしないでください。"} />

<AgentGuideDialogue lines={[{"speaker": "ひまり", "text": "最初から長い指示を書く必要はないんだね。"}, {"speaker": "らぼまる", "text": "うん。まず短く頼んで、結果を見て条件を追加しよう。最初は公開情報の調査と下書きまでにすると試しやすいよ。"}]} />

</section>

<section className="agent-chapter agent-chapter--prompts">

## 上手な頼み方と、うまくいかなかったときの修正

複雑な仕事を頼むときは、目的・条件・使う情報・完成形・任せる範囲を伝えると、行き違いを減らせます。例えば、旅行の比較なら次のように頼めます。

<CopyablePrompt label="応用　家族の旅行比較" prompt={"大阪駅から日帰りで行ける、雨でも楽しめる屋内施設を3つ比較してください。\n目的：家族で相談し、行き先を1つに絞るため。\n条件：訪問日［年月日］、人数［大人と子どもの人数・年齢］、公共交通で片道90分以内。家族全員の往復交通費＋入場料の予算は［金額］円以内（食費を除く）。\n情報源：施設公式サイト、交通機関の公式情報を優先。\n出力：施設名、訪問日の営業状況・営業時間、移動ルートと片道時間、家族全員の往復交通費、入場料の内訳と合計、交通費＋入場料の総額、予算との差額、予約の要否、向いている人を比較表にしてください。料金・営業時間・経路の出典URLと確認日を付けてください。\n不明項目は不明とし、概算の根拠や仮定も明記。予算や営業時間を確認できない候補は確定候補に混ぜず、参考候補としてください。3件見つからなければ条件を変えず報告してください。\n任せる範囲：調査と表の作成まで。予約・購入・外部への送信はしないでください。"} />

結果がずれたときは、全部を最初からやり直すのではなく、正しい部分を残し、変更したいところを指定しましょう。

| 困ったこと | 追加で伝える例 |
| --- | --- |
| 条件に合わない | この2候補は残して、片道90分を超える候補だけ入れ替えて |
| 情報が怪しい | この料金の根拠ページを確認し直して。不明なら不明と書いて |
| 作業が広がりすぎた | 今回は比較表まで。予約や購入は検討しないで |
| ファイルが見つからない | 実際に作ったファイルを示し、未完了ならその旨を教えて |
| 途中で止まった | 現在の状態、残りの作業、私の操作が必要な点を教えて |

また、長い仕事は区切って任せるのも手です。まず調査を終え、方向性を確認した後に、資料の作成を頼む。間違った方向に作業が進むのを減らせます。利用上限や承認待ちの場合は、同じ依頼を重複させる前にタスクの状態を確認しましょう。

</section>

<section className="agent-chapter agent-chapter--safety">

## 安全性と料金：ここだけは人が確認しよう

AIも間違えます。**出典と主張、数字と数式、ファイルが開くか、操作が反映されたか**を自分で確かめましょう。

[長時間作業の失敗例に関するAnthropicの報告](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents)

### 最初は公開情報とコピーしたファイルで試す

<div className="agent-editorial-spread agent-editorial-spread--safety">

<figure className="article-slide-figure agent-guide-figure">
  <picture>
    <source media="(min-width: 700px)" srcSet="/images/articles/ai-agent-guide/permissions-editorial.webp" width="1360" height="591" />
    <img src="/images/articles/ai-agent-guide/permissions-imagegen.webp" alt="公開情報の調査と下書きの作成はAIに任せ、送信・購入・削除は人が確認する" width="1122" height="1402" loading="lazy" decoding="async" />
  </picture>
  <figcaption>最初は公開情報と下書きから。送信・購入・削除に進むときは、対象と操作内容を人が確認します。</figcaption>
</figure>

<dl className="agent-access-checks">
  <div>
    <dt><AiGuidePictogram name="folder" /> 原本を残す</dt>
    <dd>調査は公開情報、編集はコピーから。原本を変えるときはバックアップを取り、対象を限定。</dd>
  </div>
  <div>
    <dt><AiGuidePictogram name="mail" /> 実行前に止める</dt>
    <dd>送信・予約・購入は準備まで。削除・公開も含め、対象と影響を確認して必要な操作だけ許可。</dd>
  </div>
  <div>
    <dt><AiGuidePictogram name="lock" /> 接続を絞る</dt>
    <dd>パスワード、カード情報、個人情報、機密は安易に入力しない。職場の資料は組織が許可した環境内で扱う。</dd>
  </div>
</dl>

</div>

手元のPCのファイルも外部で処理される場合があります。**保存先・外部送信・学習利用の設定・接続権限**を確認しましょう。

AIがWebやメールに潜む偽の指示に従う危険があります（プロンプトインジェクション）。**「送信しないで」と書いても送信権限は残ります。** 権限を必要最小限に絞り、製品・設定ごとに承認を求められるタイミングを確認してください。

[Claude Coworkの安全な利用](https://support.claude.com/en/articles/13364135-use-claude-cowork-safely)／[Anthropicの攻撃対策解説](https://www.anthropic.com/research/prompt-injection-defenses)

<AgentGuideDialogue lines={[{"speaker": "ひまり", "text": "便利だからといって、メールやフォルダー全部をつなぐ必要はないんだね。"}, {"speaker": "らぼまる", "text": "その仕事に必要なものだけ使えるようにするのがおすすめ。大切なものはコピーを作っておこう。"}]} />

### 月額だけでなく、完成までにかかる費用を見る

検索や計算を繰り返すと、短い質問より利用枠を多く使うことがあります。[Manus](https://manus.im/help/credits)は作業内容や長さに応じてクレジットを消費します。

**[Perplexity ComputerのProプラン](https://www.perplexity.ai/ja/hub/blog/perplexity-pro-now-includes-weekly-computer-usage)で使う順番**

<AgentGuideFlow label="Perplexity ComputerのProプランで利用枠を使う順番" steps={[["calendar","週次の利用枠"],["budget","残りのクレジット"],["alert","設定次第で追加費用"]]} />

自動補充は公式案内では初期設定でオフ。接続するAPIなどは別料金のことがあります。

- **契約前**　月払い・年払い、税込額、利用枠の更新時期、自動購入の設定、解約条件を確認。
- **試した後**　完成までの消費量、確認や修正の手間、使いやすさ、利用頻度で有料化を判断。

</section>

<section className="agent-chapter agent-chapter--faq">

## よくある質問と、次に読む記事

<div className="agent-faq-list">

<div className="agent-faq-item">

### プログラミングやGitHubは必要？

日常の調査や資料作成は、自然な言葉で依頼できるサービスなら不要です。GitHubは主にソフトウェアのファイルと変更履歴を管理・共有するサービスで、サイトやアプリを開発するときに出てくることがあります。[GitHub公式入門](https://docs.github.com/en/get-started/start-your-journey/creating-a-repository-for-your-project-on-github)

</div>

<div className="agent-faq-item">

### AIエージェントはスマホだけで使える？

スマホに対応している機能なら、スマホから依頼し、クラウドで仕事を進め、結果を受け取れる場合があります。PCのファイルを直接操作する仕事には、PC側の接続が必要になる場合があります。

</div>

<div className="agent-faq-item">

### MCPやSkillsは何？

MCPはAIと外部の道具・データをつなぐ共通規格です。Skillsは対応サービスで特定の仕事の進め方や知識を再利用する仕組みを指すことがあります。日常の最初の依頼では覚えなくても大丈夫です。名称や実装はサービスによって異なります。[MCP公式説明](https://modelcontextprotocol.io/docs/getting-started/intro)／[ClaudeのSkills](https://support.claude.com/en/articles/12512176-what-are-skills)

</div>

<div className="agent-faq-item">

### AIを複数使うと正確になる？

複数のエージェントが調査や確認を分担するマルチエージェントという構成があります。ただし、複数が同じ誤った情報を採用することもあり、処理量が増える場合もあります。必ず品質が上がるわけではありません。[Anthropicの調査システムの解説](https://www.anthropic.com/research/multi-agent-research-system)

</div>

</div>

<div className="agent-editorial-conclusion">

### まとめ：まず一つ、仕事を任せてみよう

AIエージェントは、AIを相談だけでなく作業にも活用する仕組みです。最初は公開情報を使った商品比較など、答え合わせができる小さな仕事から。完成形と任せる範囲を伝え、結果を確認しながら、できることを少しずつ広げましょう。

<AgentGuideDialogue lines={[{"speaker": "ひまり", "text": "じゃあ、まずは買いたい商品の比較から頼んでみようかな。"}, {"speaker": "らぼまる", "text": "いいね！ 出典を確かめて、気になるところを頼み直してみよう。それが仕事を任せる第一歩だよ。"}]} />

次に読みたい記事：[AI比較ガイド（無料・有料プランを選ぶ）](/ai/) ／ [作業エージェントの比較（仕事に合うサービスを探す）](/ai/agents/)

</div>

</section>
