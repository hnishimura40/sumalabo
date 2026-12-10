<Summary30 title="先に結論">

<YouTubeVideo videoId="krPjpqhkkBA" poster="/images/thumbnails/202612-nano-banana-3-new-year-card-comparison.webp" title="Nano Banana 3で年賀状を作って比較" />

<p>画像生成AIとは、文や画像で頼んだ内容に合わせて絵を作る仕組みです。2027年のひつじの年賀状を3つのAIに頼むと、「謹賀新年」と「令和九年 元旦」はすべて正しく書けました。</p>

<SummaryPoints
  what="同じ文で年賀状作りと一部の修正を各1回ずつ試しました。"
  happened="文字を紺色に直すと、Nano Banana 3は周りの変化が約0.003%でした。"
  who="AIで年賀状を作り、文字や絵の一部だけを直したい人に関係する結果です。"
  verdict="ChatGPTはひつじの向きが変わり、周りにも6.30%の変化がありました。"
/>

- **関係がある人**は、AIで作る年賀状を印刷して送りたい人です。文字の向きや、直す前後の変化を確認する参考になります。
- **急いで気にしなくてよい人**は、手元の年賀状ソフトやテンプレートで必要な修正ができている人です。

</Summary30>

## Nano Banana 3で何が変わった？　今回の比べ方

<p class="lead">2026年12月10日、同じ文を各工程で1回ずつ送り、作り直しはしませんでした。各工程で1枚ずつ出ました。</p>

| 比較対象 | 使った環境 |
|---|---|
| Nano Banana 3 | Geminiのウェブ版の有料プラン、Google AI Pro |
| ChatGPT | ウェブ版の有料プラン、ChatGPT Pro |
| Nano Banana 2 | 開発者向けの有料の窓口（Gemini API、gemini-3.1-flash-image）、1K出力 |

検証画面に「Nano Banana 3」の名前は出ませんでした。この画像機能の名称は、Googleの12月8日付の案内に基づきます。[Googleの発表](https://blog.google/intl/ja-jp/company-news/technology/nano-banana-3-gemini-app/)

## お題1　年賀状に縦書きと横書きで文字を入れる

<p class="lead">2つの文言は3つとも正解でした。Nano Banana 2は「謹賀新年」が横書きでした。</p>

<ExplainedFigure src="/images/articles/202612-nano-banana-3-new-year-card-comparison/review-1.webp" alt="ひつじの年賀状3枚。左と中央の謹賀新年は縦書き、右は横書き" caption="左からNano Banana 3、ChatGPT、Nano Banana 2。" width={1440} height={860} portrait={false} />

## お題2　ひつじの向きと、文字の色だけを直す

<p class="lead">違いの地図は「直す前と後で色が変わった場所を赤で示した図」です。周りの変化を確かめるための道具です。</p>

### ひつじだけを左右反対に

| 比較対象 | 向きの確認 | 対象の外の変化 | 判定 |
|---|---|---:|:---:|
| Nano Banana 3 | 左右がほぼ同じ正面向きの絵で、変化を確認できず | 約0.007% | × |
| ChatGPT | 向きが変わった | 6.30% | × |
| Nano Banana 2 | 額の飾りが反対側に移った | 約1.05% | △ |

<ExplainedFigure src="/images/articles/202612-nano-banana-3-new-year-card-comparison/review-1.webp" alt="修正前の3つの年賀状。左と右は正面向きのひつじ、中央のひつじは花飾りが向かって右側にある" caption="修正前。左からNano Banana 3、ChatGPT、Nano Banana 2。" width={1440} height={860} portrait={false} />

<ExplainedFigure src="/images/articles/202612-nano-banana-3-new-year-card-comparison/review-2-1.webp" alt="修正後の3つの年賀状。中央のひつじの顔の傾きと花飾りが反対側に移っている" caption="修正後。3枚とも上の図と同じ順番です。" width={1440} height={860} portrait={false} />

Nano Banana 3は、正面向きで左右がほぼ同じ絵だったため、変化を確かめられず×としました。

ChatGPTは向きが変わり、見た目はほぼ同じでした。計算すると輪郭が少しずつ変わり、対象の外の変化は6.30%でした。先に決めた「5%超は×」に当たります。

<ExplainedFigure src="/images/articles/202612-nano-banana-3-new-year-card-comparison/map-chatgpt-2-1.webp" alt="ChatGPTのひつじの向きの修正前後と違いの地図。周囲の文字や飾りの輪郭にも赤が出ている" caption="ChatGPT。ひつじの外の輪郭にも赤が出ています。" width={1440} height={775} portrait={false} />

画像は小さな点の集まりです。指示した範囲の外で、赤・緑・青のどれかの値が16以上変わった点の割合を数えました。向きや色の変化は目で確認しました。対象の外の変化が1%未満なら○、1〜5%なら△、5%を超えたら×です。

<details>
<summary>ひつじの向きの違いの地図をあと2枚見る</summary>

<ExplainedFigure src="/images/articles/202612-nano-banana-3-new-year-card-comparison/map-gemini-2-1.webp" alt="Nano Banana 3の向き修正前後と違いの地図。正面向きのひつじの周囲に赤はほとんど見えない" caption="Nano Banana 3。対象の外の変化は約0.007%。" width={1440} height={775} portrait={false} />

<ExplainedFigure src="/images/articles/202612-nano-banana-3-new-year-card-comparison/map-api-2-1.webp" alt="Nano Banana 2の向き修正前後と違いの地図。額の飾りが右から左へ移り、周囲の飾りの一部に赤がある" caption="Nano Banana 2。対象の外の変化は約1.05%。" width={1440} height={775} portrait={false} />

</details>

### 「謹賀新年」の色を紺色に

3つとも紺色になりました。周りの変化はNano Banana 3が約0.003%で○、ChatGPTが約5.0%（5%未満）、Nano Banana 2が約1.39%で、後の2つは△でした。

<ExplainedFigure src="/images/articles/202612-nano-banana-3-new-year-card-comparison/review-2-2.webp" alt="3枚のひつじの年賀状。縦書きまたは横書きの謹賀新年がすべて紺色になっている" caption="文字色の修正後。左からNano Banana 3、ChatGPT、Nano Banana 2。" width={1440} height={860} portrait={false} />

<ExplainedFigure src="/images/articles/202612-nano-banana-3-new-year-card-comparison/map-gemini-2-2.webp" alt="Nano Banana 3で謹賀新年を赤系から紺色に変えた前後と違いの地図" caption="Nano Banana 3。文字の外には赤がほとんどありません。" width={1440} height={775} portrait={false} />

<details>
<summary>文字の色の違いの地図をあと2枚見る</summary>

<ExplainedFigure src="/images/articles/202612-nano-banana-3-new-year-card-comparison/map-chatgpt-2-2.webp" alt="ChatGPTの文字色の変更前後と違いの地図。ひつじや枠の輪郭に赤が出ている" caption="ChatGPT。文字の外の変化は約5.0%（5%未満）。" width={1440} height={775} portrait={false} />

<ExplainedFigure src="/images/articles/202612-nano-banana-3-new-year-card-comparison/map-api-2-2.webp" alt="Nano Banana 2の文字色の変更前後と違いの地図。横書きの文字が紺色になり、周りに赤が出ている" caption="Nano Banana 2。文字の外の変化は約1.39%。" width={1440} height={775} portrait={false} />

</details>

### おまけ　画面で直したい範囲を指定

お題1の画像で「向きを左右反対に」と各1回頼みました。Nano Banana 3では、画面の「選択」を使いました。左右がほぼ同じ絵で変化を確認できませんでした。ChatGPTでは「マークアップ」でひつじを囲みました。顔の傾きと花飾りの位置が反対になりました。採点外の結果です。

<ExplainedFigure src="/images/articles/202612-nano-banana-3-new-year-card-comparison/selection-edit.webp" alt="範囲を選んだ編集の結果。左のひつじは正面向き、右のひつじは顔が傾き、向かって左に花飾りがある" caption="左はNano Banana 3の「選択」、右はChatGPTの「マークアップ」で編集した結果。" width={1120} height={786} portrait={false} />

## お題3　同じ写真を年賀状に仕立てる

<p class="lead">羊毛フェルトのひつじと鏡もちが写った写真風の画像を、3つに渡しました。</p>

<ExplainedFigure src="/images/articles/202612-nano-banana-3-new-year-card-comparison/review-3.webp" alt="羊毛のひつじと鏡もちの写真風の画像を使った年賀状3枚。右のNano Banana 2は横長" caption="左からNano Banana 3、ChatGPT、Nano Banana 2。" width={1440} height={860} portrait={false} />

ChatGPTは元写真から輪郭などが変わり、写真の中身の項目は△。Nano Banana 2は縦向きの指定に対して横長で、年賀状らしい仕上がりを△としました。

## 採点表

<p class="lead">11項目を○2点、△1点、×0点で採点しました。22点満点です。</p>

| お題・項目 | Nano Banana 3（Google AI Pro） | ChatGPT Pro | Nano Banana 2（API） |
|---|---|---|---|
| 1　「謹賀新年」が正しい | ○ | ○ | ○ |
| 1　「令和九年 元旦」が正しい | ○ | ○ | ○ |
| 1　縦書き・横書きの指示 | ○ | ○ | △　「謹賀新年」が横書き |
| 1　余計な文字がない | ○ | ○ | ○ |
| 1　ひつじ1匹・縦向き・お正月らしさ | ○ | ○ | ○ |
| 2-1　ひつじだけ向きが変わった | ×　正面向きで左右がほぼ同じ絵のため、向きの変化を確認できず。対象の外約0.007% | ×　ひつじの向きは変わった。対象の外6.30% | △　額の飾りの左右が逆。対象の外約1.05% |
| 2-2　「謹賀新年」の色だけ紺色に | ○　紺色に変わった。対象の外約0.003% | △　紺色に変わった。対象の外約5.0%（5%未満） | △　紺色に変わった。対象の外約1.39% |
| 2　文字が崩れなかった | ○ | ○ | ○ |
| 3　写真の中身を保った | ○　置物・鏡もち・光を保持。枠に合わせて部分を切り取り | △　置物・鏡もち・光は残り、輪郭や写真の細部に変化 | ○　置物・鏡もち・光を保持。枠に合わせて部分を切り取り |
| 3　文字が正しい | ○ | ○ | ○ |
| 3　年賀状らしい仕上がり | ○ | ○ | △　縦向きの指定に対して横長 |
| **合計** | **20** | **18** | **18** |

## 無料でも使える？　当日の有料プランとの違い

<p class="lead">GeminiとChatGPTは無料でも画像を作れます。表は公式案内で確認した内容です。</p>

| 確認したこと | Nano Banana 3 | ChatGPT |
|---|---|---|
| 無料で画像を作れるか | 利用できる。案内では18歳以上 | 利用できる |
| 保存サイズ | 無料1K、Google AI Proは2K | プラン別の固定値は記載なし |
| 1回に作れる最大枚数 | 無料は4枚、Google AI Proは10枚 | プラン別の固定値は記載なし |
| 利用上限 | 依頼の計算量などに応じて利用枠を消費。Google AI Proは標準の4倍 | 無料プランは画像作成に制限あり |

[Googleの画像生成ヘルプ](https://support.google.com/gemini/answer/14286560?co=GENIE.Platform%3DDesktop&hl=en)・[Googleの利用上限](https://support.google.com/gemini/answer/16275805?hl=ja)・[ChatGPTのプラン比較](https://chatgpt.com/pricing/)・[ChatGPTの画像ヘルプ](https://help.openai.com/en/articles/11084440-images-in-chatgpt)

## 年賀状を印刷する人に関係する違い

<Conversation label="AIで作った年賀状を印刷する前の確認">

<CharacterBubble speaker="himari" mood="curious" loading="eager">漢字が合っていれば、そのまま印刷していい？</CharacterBubble>

<CharacterBubble speaker="labo" mood="point" loading="eager">年号と文字の向き、はがきの縦横も見よう。一部を直したら、文字や枠が意図せず変わっていないか確かめてね。</CharacterBubble>

</Conversation>

記事に載せた年賀状と、お題3の元の写真はAIで作った画像です。

## 実際に使った文

<CopyablePrompt label="お題1" prompt={"2027年（ひつじ年）の年賀状を1枚作ってください。\n・はがきの縦向き（縦と横の比は 3:2）\n・まん中に、かわいいひつじのイラストを1匹\n・文字は次の2つだけ。正しい漢字で入れてください。\n　上に大きく縦書きで「謹賀新年」\n　下に小さく横書きで「令和九年 元旦」\n・背景は白に近い色。赤と金を少し使った、お正月らしい明るい感じ\n・ほかの文字、ロゴ、実在のキャラクターは入れないでください"} heading />

<CopyablePrompt label="お題2-1" prompt={"この年賀状の、ひつじの向きだけを左右反対にしてください。文字、色、背景、ほかの部分は変えないでください。"} heading />

<CopyablePrompt label="お題2-2" prompt={"この年賀状の「謹賀新年」の文字の色だけを、紺色に変えてください。ほかの部分は変えないでください。"} heading />

<CopyablePrompt label="お題3" prompt={"この写真を使って、2027年（ひつじ年）の年賀状に仕立ててください。\n・はがきの縦向き（縦と横の比は 3:2）\n・写真の中のものは変えないでください\n・写真のまわりにお正月らしい枠をつけて、「謹賀新年」と「令和九年 元旦」の文字を入れてください\n・ほかの文字は入れないでください"} heading />

<section data-ai-block="sources">

## 年賀状の作例とプランの出どころ

2026年12月10日に公表資料を確認しました。比較は同日に行った各工程1回の結果です。

- [GoogleのNano Banana 3提供案内（12月8日）](https://blog.google/intl/ja-jp/company-news/technology/nano-banana-3-gemini-app/)
- [Geminiの画像作成・編集ヘルプ](https://support.google.com/gemini/answer/14286560?hl=en)
- [Geminiのプラン別の使用量上限](https://support.google.com/gemini/answer/16275805?hl=ja)
- [ChatGPTのプラン比較](https://chatgpt.com/pricing/)
- [ChatGPTの画像作成・編集ヘルプ](https://help.openai.com/en/articles/11084440-images-in-chatgpt)

</section>

## 関連記事

[GeminiのNano Banana 3で、チラシのイラストだけ小さくできる？](/articles/202612-google-ai-yahoo/)

## 今回分かったこと

- 文字は3つとも正しく書けた。
- 色だけ変える直しは、Nano Banana 3が周りをほとんど変えなかった。
- ひつじの向きを変える直しは、ChatGPTが通った。
