# 収納ケースは棚に何個入る？ AIと一緒に外寸・内寸を読み分けるコツ

<p class="lead">幅62cmの棚に、幅20cmの収納ケースを3個。手元の電卓では2cm余ります。ところが、左右の端とケースの間に1cmずつすき間を空けると、今度は2cm足りません。どうしてでしょうか。</p>

<Summary30 title="30秒で分かる">
  <ul>
    <li data-summary-point="subject">外寸とは、ケースの外側の大きさのことです。内寸とは、中に物を入れられる部分の大きさのことです。</li>
    <li data-summary-point="context">横に3個並べると、すき間は両端に2か所、ケース同士の間に2か所。合計4か所です。</li>
    <li data-summary-point="audience">幅62cmの棚で、すき間を各1cm以上取りたいなら、幅20cmのケースは2個まで。幅19cmなら3個並びます。</li>
    <li data-summary-point="answer">架空の4候補をAIと比べる例では、取っ手まで棚に収まり、裁縫箱も入ると分かるのはAだけです。</li>
  </ul>
</Summary30>

<p data-reader-scope="relevant">ネットで同じ収納ケースをまとめて買おうと、何店かの商品ページを開いている人向けです。</p>

<p data-reader-scope="unaffected">手元に同じ箱がそろっているなら、棚に並べて、よく使う物を取り出すところまで試すのが早いでしょう。</p>

<Bridge>
  <FirstAction><strong>棚の内側を測って、幅・奥行き・高さの順にメモしましょう。</strong> <a href="#box-question">AIに試せる質問文へ</a></FirstAction>
</Bridge>

<Section variants={["stage"]} id="box-measure">

## 手順1　棚の空きとケースの外寸を見比べる

棚のいちばん左から右まで測ると、両脇の板の厚みまで含んでしまいます。ケースを置きたい段で、板と板の間を測ります。

[図1]

棚の手前に扉の金具が出ていたら、ケースが通るかも確かめます。奥行きは奥の板から手前の縁まで、高さは棚板の上からすぐ上の板の下までです。

次は収納ケースの説明です。「幅」と書かれた数字が二つ出てきたら、どちらの欄にあるかを見ます。

[図2]

たとえば[アイリスオーヤマの薄型ボックスの仕様](https://www.irisohyama.co.jp/products/storage-furniture/closet-storage/closet-lid-storage/flat-screen-box)を見ると、UG-475の商品サイズの幅は475mmで、内側の幅は約390mmです。同じケースに47.5cmと約39cmの二つの幅があるわけです。

</Section>

<Section variants={["stage"]} id="box-gap">

## 手順2　3個並べるなら、すき間を4か所分足す

ここからは架空の例です。棚の内側は幅62cm、奥行き32cm、高さ22cm。棚の左右の端とケース同士の間に、それぞれ1cm以上のすき間を取りたいとします。1cmはこの家で決めた希望です。

[図3]

- **幅20cmを3個**　20×3＋4＝64cm。棚の幅を2cm超えます。
- **幅20cmを2個**　すき間も3か所に減るので、20×2＋3＝43cm。棚に置けます。
- **幅19cmを3個**　19×3＋4＝61cm。必要なすき間を取って、さらに1cm余ります。

<CharacterBubble speaker="himari" mood="curious">幅19cmで、奥行きは31cm。うちの棚は32cmあるから、これを3個でいいかな？</CharacterBubble>

<CharacterBubble speaker="labo" mood="point">その31cm、取っ手も入ってる？　本体だけで31cmなら、取っ手が2cm出ると棚から1cmはみ出すよ。</CharacterBubble>

[図4]

</Section>

<Section variants={["stage"]} id="box-question">

## 手順3　AIに「棚に並ぶか」と「裁縫箱が入るか」を分けて聞く

3個のケースを、裁縫道具、布、型紙に一つずつ使うことにしました。裁縫道具は手持ちの裁縫箱に入れたまま収納したいので、裁縫箱の外寸も測っておきます。

[図5]

[OpenAIの質問の組み立て方](https://help.openai.com/ja-jp/articles/10032626-prompt-engineering-best-practices-for-chatgpt)では、条件を具体的に伝える方法を紹介しています。今回は置く向きやすき間の取り方まで含めて、一度に試せる質問文にしました。

[図6]

### コピーして使える質問文

<blockquote>
  <p>架空の収納ケースA〜Dを比べてください。数字はすべてcmで、幅×奥行き×高さの順です。向きは変えません。</p>
  <p>棚の内側は62×32×22。同じケースを横一列に3個並べます。左右の端とケース同士の間は各1以上空けます。取っ手まで棚に収めます。奥行きと高さには追加の余白を求めません。</p>
  <p>うち1個の中に外寸16×26×13の裁縫箱を入れます。内寸はそのまま使える直方体の大きさです。</p>
  <p>A　取っ手込みの外寸19×30×18、内寸17×27×15。<br />
  B　本体の外寸19×31×18、取っ手は正面からさらに2出ます。内寸17×27×15。<br />
  C　外寸19×30×18、取っ手付き。奥行きに取っ手を含むかも、どれだけ出るかも記載なし。内寸17×27×15。<br />
  D　取っ手込みの外寸19×30×18、内寸15×27×15。</p>
  <p>候補ごとに、すき間を含む必要な幅の計算式、取っ手込みの奥行き、棚に3個置けるか、裁縫箱が入るかを表にしてください。分からない数字は推測せず、販売店への質問を一つ添えてください。</p>
</blockquote>

</Section>

<Section variants={["stage"]} id="box-results">

## 手順4　判定を保留した理由まで答え合わせする

次は、編集部が例題を計算した答えです。どれも3個を並べるのに必要な幅は19×3＋4＝61cm。高さは18cmで、上に4cm残ります。

<table>
  <caption>架空の4候補と、幅62cm・奥行き32cm・高さ22cmの棚</caption>
  <thead><tr><th scope="col">候補</th><th scope="col">取っ手込みの奥行き</th><th scope="col">棚に3個</th><th scope="col">裁縫箱</th></tr></thead>
  <tbody>
    <tr><th scope="row">A</th><td>30cm</td><td>置ける</td><td>入る</td></tr>
    <tr><th scope="row">B</th><td>31＋2＝33cm</td><td>1cmはみ出す</td><td>入る</td></tr>
    <tr><th scope="row">C</th><td>不明</td><td>保留</td><td>入る</td></tr>
    <tr><th scope="row">D</th><td>30cm</td><td>置ける</td><td>幅が1cm不足</td></tr>
  </tbody>
</table>

Aの内寸は幅17cm、奥行き27cm、高さ15cm。裁縫箱を入れると、幅と奥行きに各1cm、高さに2cmの余裕があります。Dは外寸がAと同じでも、内側の幅は15cm。幅16cmの裁縫箱が入りません。

[図7]

Cは、取っ手を含めて32cm以内と分かれば候補に加わります。AIが「30cm」と言い切っても、商品説明のどこに「取っ手込み」とあるかを探しましょう。[OpenAIも、大切な情報は元の資料で確かめるよう案内しています。](https://help.openai.com/ja-jp/articles/8313428-does-chatgpt-tell-the-truth)

[図8]

</Section>

<Section variants={["extra","checklist"]} wide>

## 注文前に、手元で確かめる3点

- **サイズの選択欄**　カートに入れたのは、寸法を調べたサイズと同じか。
- **内寸の注記**　仕切りや底の丸みがあっても、しまいたい物が入るか。
- **出し入れ**　ケースと同じ大きさに切った紙を棚に置き、手前まで動かしてみる。机や扉にぶつからないか。

<ActionButton href="#box-question" label="自分の棚の寸法で質問文を試す" />

商品説明の数字を別の例でも読み比べたい人は、[イヤホンの「最大30時間」の読み方](/articles/202612-earphone-battery-hours-anc/)も参考にしてください。

2026年12月26日にメーカーの仕様とOpenAIの案内を確認しました。棚とケースA〜D、裁縫箱は練習用の設定です。図は寸法の見方を示すイメージです。

</Section>
