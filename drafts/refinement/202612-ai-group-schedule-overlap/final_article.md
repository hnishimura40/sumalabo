# 3人で会えるのは何時？ グループの返信をAIで整理する日程調整のコツ

---

<p class="lead">「土曜は14時からなら行けるよ」「私は14時45分まで！」。これなら3人でお茶ができそうです。ところが、日曜のやりとりを見ると、10時半からお昼まで空いていそうです。90分もあるなら日曜にしようかな。そう思ったところで、ひとつだけ確かめたいことがあります。日曜の話に、3人とも返事をしていましたか？</p>

<Summary30 title="30秒で分かる">
  <ul>
    <li data-summary-point="subject">ここでいう「予定の重なり」とは、3人がそろってお店にいられる時間のことです。</li>
    <li data-summary-point="context">架空の3人が喫茶店で45分過ごす例で、AIに渡す質問文を作ります。</li>
    <li data-summary-point="audience">幹事が見るのは、最後の人が到着できる時刻と、最初の人が帰る時刻です。</li>
    <li data-summary-point="answer">土曜の14時から14時45分が候補です。日曜は2人が90分空いていますが、もう1人の返事を待ちます。</li>
  </ul>
</Summary30>

<p data-reader-scope="relevant">友だちのグループで、何人もの「何時から」「何時まで」を読み返している人向けです。</p>

<p data-reader-scope="unaffected">候補が一つなら「土曜の14時から14時45分でどう？」と直接聞くほうが手早いでしょう。</p>

<Bridge>
  <FirstAction><strong>まず「3人で45分」のように、人数と長さを決めます。</strong> <a href="#schedule-example">返信を整理する質問文へ</a></FirstAction>
</Bridge>

<Section variants={["stage"]} id="schedule-example">

## 手順1　会場にいられる時間だけをAIに伝える

あなたがAさんで、友だちのBさん、Cさんと週末に近くの喫茶店で会うとします。注文や会計も含めて、店に3人がそろっている時間を45分取りたい。ここまでが今回の条件です。

<section class="article-slide-section">
  <p class="slide-intro">お店で3人一緒に過ごしたい時間を決めます。</p>
  <figure class="article-slide-figure">
    <a href="/images/articles/202612-ai-group-schedule-overlap/slide01.webp" class="article-slide-link"><img src="/images/articles/202612-ai-group-schedule-overlap/slide01.webp" alt="日差しの入る喫茶店の丸テーブルに3色のカップ。「3人で45分」と書かれている。" width="1122" height="1402" loading="lazy" decoding="async" /></a>
    <figcaption>図1　集まる人数と必要な時間</figcaption>
  </figure>
  <div class="slide-reading-note"><p>たとえば、先に来た2人だけで待つ時間は、この45分に含めません。</p></div>
</section>

「14時から行ける」が、家を出られる時刻なのか、お店に着ける時刻なのかで結果は変わります。この例では、3人がお店に着ける時刻と、そこを出る時刻を答えています。

チャット画面の画像を丸ごとAIに渡すと、相手の名前や写真、別の用事まで写ってしまいます。時間に関係するところだけを短く書き出し、名前はA・B・Cに置き換えましょう。[個人情報保護委員会の注意喚起（別添1）](https://www.ppc.go.jp/news/careful_information/230602_AI_utilize_alert/)も、入力する情報とサービスの利用規約などを確かめるよう呼びかけています。

<section class="article-slide-section">
  <p class="slide-intro">AIに入力するメモでは、同じ人にいつも同じ記号を使います。</p>
  <figure class="article-slide-figure">
    <a href="/images/articles/202612-ai-group-schedule-overlap/slide02.webp" class="article-slide-link"><img src="/images/articles/202612-ai-group-schedule-overlap/slide02.webp" alt="スマホの上にA、B、Cと記した3色の吹き出し。" width="1122" height="1402" loading="lazy" decoding="async" /></a>
    <figcaption>図2　名前を記号に置き換えたメモ</figcaption>
  </figure>
  <div class="slide-reading-note"><p>Bさんがあとから時間を訂正したら、その行もBのままにしておくと、誰の予定が変わったかを追えます。</p></div>
</section>

### コピーして試せる質問文

すまラボが作った架空のやりとりです。自分の予定も1人分として入れました。

<blockquote>
  <p>同じ週末の土曜か日曜に、A・B・Cの3人が喫茶店で続けて45分過ごせる時間を探してください。時刻はすべてお店にいられる時間です。</p>
  <p>A「土曜は13時から15時まで。日曜は10時から12時まで空いてるよ」<br />
  B「日曜なら10時半から12時まで！ 土曜は14時から16時までなら行けるよ」<br />
  C「土曜は13時半から。14時45分にはお店を出たいな」</p>
  <p>まず、1人ずつ土曜と日曜の予定を表にしてください。書いていない日は「返事待ち」として、空いていると推測しないでください。3人の時刻が分かる日だけ、最後に来る人と最初に帰る人、3人がそろう時間帯と長さを出してください。45分取れる候補と、追加で聞くことを分けてください。</p>
</blockquote>

「いつ会える？」の一言に添えたいのが、<strong>「書いていない日は返事待ち」</strong>です。[OpenAIの質問の組み立て方](https://help.openai.com/ja-jp/articles/10032626-prompt-engineering-best-practices-for-chatgpt)でも、必要な条件を具体的に伝えることを勧めています。

</Section>

<Section variants={["stage"]} id="schedule-saturday">

## 手順2　土曜の「から」と「まで」を別々に読む

ここからは、すまラボが答え合わせ用に作った表です。自分で試したら、AIの答えを元の返信と見比べてください。

<table>
  <caption>3人が店にいられる時間</caption>
  <thead><tr><th scope="col">誰？</th><th scope="col">土曜</th><th scope="col">日曜</th></tr></thead>
  <tbody>
    <tr><th scope="row">A</th><td>13:00〜15:00</td><td>10:00〜12:00</td></tr>
    <tr><th scope="row">B</th><td><strong>14:00</strong>〜16:00</td><td>10:30〜12:00</td></tr>
    <tr><th scope="row">C</th><td>13:30〜<strong>14:45</strong></td><td>返事待ち</td></tr>
  </tbody>
</table>

土曜の列で、まず「から」の時刻を縦に読みます。Aさんが13時、Bさんが14時、Cさんが13時30分。いちばん遅いのはBさんです。

<section class="article-slide-section">
  <p class="slide-intro">土曜に3人がそろうのは早くても14時です。</p>
  <figure class="article-slide-figure">
    <a href="/images/articles/202612-ai-group-schedule-overlap/slide03.webp" class="article-slide-link"><img src="/images/articles/202612-ai-group-schedule-overlap/slide03.webp" alt="喫茶店の入り口の立て札に「B 14:00」。一番遅く来られるのはBさん。" width="1122" height="1402" loading="lazy" decoding="async" /></a>
    <figcaption>図3　集まれるのはBさんが着く14時から</figcaption>
  </figure>
  <div class="slide-reading-note"><p>13時30分に店に入れるのはAさんとCさんの2人。Bさんが来るまで、あと30分あります。</p></div>
</section>

次に、同じ列の「まで」を拾います。Aさんは15時、Bさんは16時、Cさんは14時45分。いちばん早く帰るCさんに合わせると、14時45分が解散の時刻です。

<section class="article-slide-section">
  <p class="slide-intro">次は、帰る時刻だけを比べます。</p>
  <figure class="article-slide-figure">
    <a href="/images/articles/202612-ai-group-schedule-overlap/slide04.webp" class="article-slide-link"><img src="/images/articles/202612-ai-group-schedule-overlap/slide04.webp" alt="出口が見える席に黄色いバッグ。「C 14:45」と書いた札がある。" width="1122" height="1402" loading="lazy" decoding="async" /></a>
    <figcaption>図4　Cさんが帰る14時45分が区切り</figcaption>
  </figure>
  <div class="slide-reading-note"><p>15時までお茶をする案だと、最後の15分はCさんが抜けてしまいます。</p></div>
</section>

<section class="article-slide-section">
  <p class="slide-intro">3人がそろったところから、最初の1人が帰るまでを数えます。</p>
  <figure class="article-slide-figure">
    <a href="/images/articles/202612-ai-group-schedule-overlap/slide05.webp" class="article-slide-link"><img src="/images/articles/202612-ai-group-schedule-overlap/slide05.webp" alt="「14:00〜14:45」の見出しと、3客のカップに囲まれた「45分」の券。" width="1122" height="1402" loading="lazy" decoding="async" /></a>
    <figcaption>図5　3人に共通する土曜の45分</figcaption>
  </figure>
  <div class="slide-reading-note"><p>14時に45分を足すと、ちょうどCさんが帰る14時45分。3人ともこの時間なら参加できます。</p></div>
</section>

もしAIが「土曜の13時30分から14時45分」と答えたら、Bさんの行を見ればずれを発見できます。[GoogleのGeminiアプリの回答に関する説明](https://support.google.com/gemini/answer/16279220?hl=ja)にも、生成された情報には誤りが含まれることがあると書かれています。

</Section>

<Section variants={["stage"]} id="schedule-sunday">

## 手順3　日曜の90分は、誰の予定が重なった時間？

<CharacterBubble speaker="himari" mood="curious">日曜なら10時半から12時まで、土曜の倍もあるよ。こっちのほうがゆっくりできそう！</CharacterBubble>

<CharacterBubble speaker="labo" mood="point">その90分はAさんとBさんの分だね。Cさんの返信に「日曜」って出てきたかな？</CharacterBubble>

Cさんから返信は来ています。ただし、書かれているのは土曜のことだけです。日曜に来られるかどうかは、まだどちらとも言えません。

<section class="article-slide-section">
  <p class="slide-intro">日曜の90分には、まだCさんの予定が入っていません。</p>
  <figure class="article-slide-figure">
    <a href="/images/articles/202612-ai-group-schedule-overlap/slide06.webp" class="article-slide-link"><img src="/images/articles/202612-ai-group-schedule-overlap/slide06.webp" alt="閉じた封筒が2通。黄色の封筒から疑問符のカードがのぞいている。見出しは「日曜は返事待ち」。" width="1122" height="1402" loading="lazy" decoding="async" /></a>
    <figcaption>図6　Cさんに日曜の都合を聞く</figcaption>
  </figure>
  <div class="slide-reading-note"><p>日曜も候補にしたいなら、「10時30分から12時の間で、45分空いているところはある？」と聞けます。</p></div>
</section>

返事が来たら、同じAIの会話で続けてこう頼めます。

> Cから「日曜は11時15分から12時までなら行ける」と返事が来ました。日曜の欄を埋めて、3人がそろう時間をもう一度計算してください。

この返事なら、3人の予定が重なるのは11時15分から12時まで。ここで初めて、日曜にも45分の候補ができます。

</Section>

<Section variants={["stage"]} id="schedule-reply">

## 手順4　5分ずれたらどうする？ グループに送る一文を作る

ここで、Cさんから日曜の返事が来る前の話に戻ります。土曜の案には、時間の余裕がありません。たとえばBさんから「ごめん、着くのは14時5分になりそう」と届いたとします。

<section class="article-slide-section">
  <p class="slide-intro">Bさんの到着だけが5分遅くなった場合を考えます。</p>
  <figure class="article-slide-figure">
    <a href="/images/articles/202612-ai-group-schedule-overlap/slide07.webp" class="article-slide-link"><img src="/images/articles/202612-ai-group-schedule-overlap/slide07.webp" alt="喫茶店の砂時計とカップ。見出しは「5分遅れたら40分」。" width="1122" height="1402" loading="lazy" decoding="async" /></a>
    <figcaption>図7　14時5分からでは5分足りない</figcaption>
  </figure>
  <div class="slide-reading-note"><p>14時5分に45分を足すと14時50分。Cさんは14時45分に帰るので、3人で過ごせるのは40分です。</p></div>
</section>

少し短くてもよければ、「土曜の14時5分から40分でもいい？」と2人に聞いてみましょう。45分は欲しいなら、日曜の都合をCさんに聞いてみます。Cさんの帰る時刻を勝手に延ばさずに済みます。

<section class="article-slide-section">
  <p class="slide-intro">元の返信どおりなら、土曜の案を2人に送ってみましょう。</p>
  <figure class="article-slide-figure">
    <a href="/images/articles/202612-ai-group-schedule-overlap/slide08.webp" class="article-slide-link"><img src="/images/articles/202612-ai-group-schedule-overlap/slide08.webp" alt="スタンドに立てたスマホから紙飛行機が飛び立つ。見出しは「開始と終了をセットで」。" width="1122" height="1402" loading="lazy" decoding="async" /></a>
    <figcaption>図8　集合と解散の時刻を伝える</figcaption>
  </figure>
  <div class="slide-reading-note"><p>「14時集合」に「14時45分には解散」を添えると、次に予定がある人も返事をしやすくなります。</p></div>
</section>

### 土曜の45分を提案するなら

> 2人とも返信ありがとう！ 土曜の14時にお店で集合して、14時45分には解散でどうかな？

### 日曜の都合も聞きたいなら

> Cさん、日曜の10時半から12時の間で、45分くらい空いてる時間はある？ 分かるときに教えてね。

この2通は使い分けの見本です。土曜に集まれそうなら、まずは1通目だけで十分です。

</Section>

<Section variants={["extra","checklist"]} wide>

## 送信前にスマホで見直す3点

<ul>
  <li><strong>誰の予定？</strong>　自分を含む3人が、その日の都合を答えているか。</li>
  <li><strong>どこで何分？</strong>　現地に着ける時刻から、帰る人が店を出るまでに時間が足りるか。</li>
  <li><strong>どの日の話？</strong>　実際のメッセージには、曜日に日付を添えたか。</li>
</ul>

<ActionButton href="#schedule-example" label="3人の予定を整理する質問文へ" />

残念ながら都合がつかなかったら、[誘いを断る返信をAIで短く整える方法](/articles/202612-ai-decline-invitation-reply/)も参考にしてください。

2026年12月26日に各公式資料を確認しました。会話・時刻・表・返信文はすまラボが作成した練習用の例です。実際のAIの回答はサービスや入力によって変わります。

</Section>
