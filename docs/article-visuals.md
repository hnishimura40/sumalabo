# 通常記事を図で伝える

対象は今後の新規記事と本文を改訂する記事。改訂時は読者の判断に関わる節から直す。過去記事の一括変換や価格・日付だけの定期更新には適用しない。

## 読者の問いに合わせる

| 読者の問い | 図に移す部分 | 本文に残す部分 |
| --- | --- | --- |
| いくら違う？ | 条件と単位が同じ数値を、ゼロから始まる横棒で比較 | どちらを選ぶとどう違うか、対象・期間・例外・出典 |
| 何から始める？ | 実際の順番に沿ったイラストと短い動詞 | 始める前の条件、やり直せない操作、つまずきやすい所 |
| 自分はどちら？ | 条件ごとに次の行動を示す分岐図 | 判断できない場合の確認先、対象外となる条件 |
| いつ変わる？ | 発表、開始、締切を並べた年表 | 基準日と時間帯、予定と確定の区別 |
| 何が起きた？ | 一場面で理解できるなら既存の絵や実際の画面 | 何が変わったか、影響を受ける人、未確認の点 |

1. 初稿で各節の問いを決め、図で答えられる長い説明を選ぶ。短いニュースでは、一文で伝わることを図に重ねない。
2. 図案と組版では既存の図・スライド・表から使う。図一つで一つの問いに答える。長文を画像に貼り込まず、本文の重複を削る。公式の表や操作できる診断を残す必要があれば、一つのデータから描画する。
3. レビューで原資料と値、単位、基準日、対象範囲、分母を照合する。通貨、月払いと年払い、購入と返却、異なる測定条件は別々に扱う。未確認や対象外をゼロとみなさない。数値のない順位を作らない。
4. 画像だけに注意点や結論を閉じ込めない。図のそばに短い読み取りの一文を置き、画像なら代替テキスト、概念図なら図注を付ける。色だけで判別させない。320px、390pxとPCで、明暗両方の文字・図・操作を確認する。

記事ごとの画像枚数、図の配置、広告表示、出典、既存の公開検査は従来どおり。夜間v3の本文図8枚とサムネは維持する。MDX部品は指定画像の枚数に数えない。AI専用v2、価格の自動更新欄、独自の診断や比較ページはそれぞれの仕様に従う。

## 文章量の確認

既存の記事検査で、図表のない節がおよそ500字以上なら `article-visual-review` と見出しが出る。これは見直しの目安。図や説明を機械的に増減せず、読者にとって比較しやすいかを確認する。参考情報やFAQ、別仕様の専用テンプレートは対象外。自動検査の対象は今回のMDXで、過去記事を巡回して書き換える処理はない。

## 通常のMDXで使える例

既存図で説明が済む場合は重ねて追加しない。以下は架空の例。公開時は記事で裏付けた値、出典、条件、リンクを使う。必要な部品だけを読み込む。

```mdx
import ComparisonBars from "../../src/components/article/ComparisonBars.astro";
import DecisionFlow from "../../src/components/article/DecisionFlow.astro";
import IllustratedSteps from "../../src/components/IllustratedSteps.astro";
import Timeline from "../../src/components/article/Timeline.astro";
import TimelineItem from "../../src/components/article/TimelineItem.astro";

<ComparisonBars
  title="ひと月の支払額"
  basis="同じ容量・税込・割引なし"
  unit="円"
  source="説明用の架空の料金表"
  items={[{label:"プランA", value:1000}, {label:"プランB", value:1500}]}
/>

<IllustratedSteps label="申込みの流れ"
  steps={[["list", "条件を見る"], ["edit", "入力する"], ["research", "内容を確認"]]} />

<DecisionFlow question="今のスマホを使い続けますか？"
  branches={[
    {condition:"使い続ける", action:"回線料金を比べる", href:"/articles/mobile-plan-cost-comparison/"},
    {condition:"買い替える", action:"端末代を含めて比べる", href:"/articles/mnp-smartphone-price-comparison/"}
  ]} />

<Timeline>
  <TimelineItem date="4月1日">申込受付を開始</TimelineItem>
  <TimelineItem date="4月30日" hot>受付終了予定</TimelineItem>
</Timeline>
```

- 横棒は同じ単位の非負の値を2件以上指定する。長さは最大値に対する比率。各棒に数値が付く。出典のURLがあれば `href` に指定する。控除や負値は表に分ける。
- 手順は3段階。絵の名前は `src/lib/ai-pictograms.ts` を参照する。3段階に収まらない操作は、実画面や既存のステップ図を活用する。
- 分岐は2〜4件。選択肢に漏れがないか確認し、各条件に行動を一つ対応させる。リンクは任意。
- 複数項目を精査する用途には既存の `ComparisonTable`、別の尺度を持つ独立した数値には `NumCards` を使える。
