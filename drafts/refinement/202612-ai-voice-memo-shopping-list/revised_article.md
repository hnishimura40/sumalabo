# 「牛乳2本、やっぱり1本」スマホの音声メモをAIで買い物リストにするコツ

<p class="lead">卵売り場でスマホを開いたら、買い物リストに卵がありません。さっき台所で「卵も」と話した覚えはあるのに、書き忘れたのか、家に残っていたのか思い出せない。こんな日のために、メモを短くする前にひと工夫してみましょう。</p>

<Summary30 title="30秒で分かる">
  <ul>
    <li data-summary-point="subject">文字起こしとは、話した内容を文章にすることです。ここでは文字になった後のメモをAIで整理します。</li>
    <li data-summary-point="context">「牛乳2本、やっぱり1本」と言い直したら、後で決めた1本だけを残します。</li>
    <li data-summary-point="audience">家族に買い物を頼むときは、残りを調べていない品を「家で確認」に分けます。</li>
    <li data-summary-point="answer">売り場で使うのは「買う」欄。取り消した理由は元のメモに残すと、迷ったときに戻れます。</li>
  </ul>
</Summary30>

<p data-reader-scope="relevant">冷蔵庫や戸棚を開けながら思いついた順に話す人、家族に買い物を頼みたい人に向いています。</p>

<p data-reader-scope="unaffected">決まった品を二つ、三つ買う日なら、手元のメモに直接書き込むほうが早いでしょう。</p>

<Bridge>
  <FirstAction><strong>元のメモに「やっぱり」「いらない」「見てから」が残っているか確認しましょう。</strong> <a href="#ai-voice-memo-shopping-list-example">そのまま使える質問文へ</a></FirstAction>
</Bridge>

<Section variants={["stage"]} id="ai-voice-memo-shopping-list-1">

## 手順1　話した内容を文字で見直す

音声でメモを作るとき、途中で思い出したことをきれいに言い直そうとすると、何を買うつもりだったか忘れることがあります。いったん最後まで話し、文字になったものを見直してみましょう。

Androidのキーボードアプリ「Gboard」なら、メモを入力する場所を選んでマイクのボタンを押し、話した内容を文字で残せます。使える言語や端末には条件があります。[GoogleのGboardで音声入力する手順](https://support.google.com/gboard/answer/2781851?hl=ja)

### 練習用のメモ

<blockquote>
  <p>牛乳2本。食パンは6枚切りを1袋。卵も……あ、まだあったから卵はいらない。洗剤は詰め替えが残ってるか見てから。牛乳はやっぱり1本で。あとバナナ。</p>
</blockquote>

もし「卵はいらない」の「いらない」が抜けていたら、後から文章だけを読む人には、買うつもりだったように見えます。AIに渡す前に、取り消した言葉と数字だけでも先に確かめておきます。

</Section>

<Section variants={["stage"]} id="ai-voice-memo-shopping-list-example">

## 手順2　AIに「家で確認」の欄を作ってもらう

品名を抜き出すだけなら、牛乳も卵も洗剤も候補になります。ここで知りたいのは、どれを買うと決めたかです。「買う」と「買わない」の二択にすると、洗剤の行き先がありません。

### コピーして使える質問文

<blockquote>
  <p>次の買い物メモを「買う」「家で確認」「買わない」の三つに分けてください。買う物だけにチェック欄を付け、1品ずつ改行してください。</p>
  <p>同じ品物の数量を言い直していたら、最後に決めた数を残してください。切り方やサイズと購入数は両方残します。数量が分からないときは「指定なし」と書き、推測しないでください。「家で確認」と「買わない」には短い理由を付けてください。</p>
</blockquote>

この後に手順1のメモを貼ります。質問文に分け方と書き方を入れたのは、[OpenAIの質問の組み立て方](https://help.openai.com/ja-jp/articles/10032626-prompt-engineering-best-practices-for-chatgpt)でも勧めているように、何をしてほしいかを具体的に伝えるためです。

食パンの「6枚切り」は商品を選ぶ手がかりで、「1袋」は買う量です。家族に「食パン1袋」とだけ伝えると、いつもと違う厚さのパンを持ち帰るかもしれません。

<CharacterBubble speaker="himari" mood="curious">バナナって、普通は1房でいいんじゃない？</CharacterBubble>

<CharacterBubble speaker="labo" mood="point">1本だけ欲しい日もあるよね。メモにない数は、買い物を頼む前に決めよう。</CharacterBubble>

### 5品の答え合わせ

下の表は、例文を読んで作った見本です。AIの返事の言い回しが違っても、右の理由と数が合っているかで確認できます。

<table>
  <caption>売り場に持っていく物と、家で判断する物</caption>
  <thead><tr><th scope="col">品物</th><th scope="col">分け方</th><th scope="col">残しておく情報</th></tr></thead>
  <tbody>
    <tr><th scope="row">牛乳</th><td>買う</td><td>最後に言い直した1本</td></tr>
    <tr><th scope="row">食パン</th><td>買う</td><td>6枚切りを1袋</td></tr>
    <tr><th scope="row">バナナ</th><td>買う</td><td>数量の指定なし</td></tr>
    <tr><th scope="row">洗剤</th><td>家で確認</td><td>詰め替えの残りを見る</td></tr>
    <tr><th scope="row">卵</th><td>買わない</td><td>家に残っていた</td></tr>
  </tbody>
</table>

</Section>

<Section variants={["stage"]} id="ai-voice-memo-shopping-list-3">

## 手順3　売り場で見るのは「買う」欄だけにする

家を出る前に洗剤の置き場を確認します。残りがあって今日は買わないと決めたら、売り場で見るのは次の3行です。バナナの数は自分で売り場で決めることにします。

### ここでチェックを付けられます

<ul>
  <li><label><input type="checkbox" /> 牛乳　1本</label></li>
  <li><label><input type="checkbox" /> 食パン　6枚切りを1袋</label></li>
  <li><label><input type="checkbox" /> バナナ　数量は売り場で決める</label></li>
</ul>

このページにはチェックを保存する機能がありません。買い物に持ち出す分は、いつものメモアプリに移します。

iPhoneのメモでは、チェックリストのボタンを押してから1品ずつ改行します。AndroidのGoogle Keepなら、新しいリストを作るか、既存のメモをリストに変更できます。[iPhoneのメモでチェックリストを作る方法](https://support.apple.com/ja-jp/102296) ／ [Google Keepでリストを作る方法](https://support.google.com/keep/answer/6395451?co=GENIE.Platform%3DAndroid&hl=ja)

自分が買う日は売り場で数を決められますが、家族に託す日は事情が変わります。「明日の朝食べる分を2本」など、自分で数を決めてから渡しましょう。卵が気になったら、元のメモにある「まだあった」の一言が答えです。

</Section>

<Section variants={["extra","checklist"]} wide>

## 家を出る前の見直し

<ul>
  <li><strong>話した直後</strong>　数字と言い直し、特に「いらない」が文字に残っているか読む。</li>
  <li><strong>出かける前</strong>　「家で確認」に残った品を見に行き、買うかどうか決める。</li>
  <li><strong>家族に頼むとき</strong>　数量が決まっていない品だけ相談し、買う物を1品1行で送る。</li>
</ul>

<ActionButton href="#ai-voice-memo-shopping-list-example" label="そのまま使える質問文へ" />

頼みごとによってAIを選びたい人は、[AIアシスタントの使い分け](/articles/202607-ai-assistant-use-cases-gemini-chatgpt-claude/)も参考にしてください。

2026年12月12日に確認した公式の操作案内を基にしています。機種やアプリの版で表示が異なる場合があります。例題は架空のメモを使い、音声の聞き取り精度は評価していません。

</Section>
