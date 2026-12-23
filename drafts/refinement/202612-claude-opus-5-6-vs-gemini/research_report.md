# research_report｜Claude Opus 5.6 vs Gemini 4 Argon 比較

> 出所：すまラボ夜間本文・独立セッション／Research Pass  
> 調査日：2026年12月24日（日本時間）  
> 掲載枠：morning  
> slug：`202612-claude-opus-5-6-vs-gemini`  
> 保存対象：`drafts/refinement/202612-claude-opus-5-6-vs-gemini/research_report.md`  
> 調査起点：[Google News採用情報](https://news.google.com/rss/articles/CBMiekFVX3lxTE1wSkRrOHc1TTZxbXBlanE2d2EtV3hjaFNsZDExUzJyTWczbXRYZG1PN0lvcUxqSWoyV01qUUVHOGRBUnVhdHhqRmd5VnBFaklROHV6S0ZWQU5FZmlHZVFMR1M0MHFjMGpwYWF4U3hQWXc0enNGUTRtU1Nn?oc=5)  
> 引き継ぎ資料：なし  
> 対象工程：調査・ファクトチェックのみ

## 調査結論

**Claude Opus 5.6が登場した時点で、Google AI StudioではすでにGemini 4 Argonを選べなくなっていた。**

Anthropicは12月21日にOpus 5.6を公開した。一方、Googleは12月15日に開発者向けGemini APIでArgonの提供方法を変更した。既存プロジェクトからArgonを指定すると、別モデルのGemini 4 Carbonが処理する。

ただし、Google CloudにはArgonの提供が続く経路がある。「Argonは全面終了した」とは書けない。

今回の比較で最も重要なのは、過去の性能表に載っているAIと、現在の利用環境で実際に回答するAIが一致するかどうかだ。料金表の単価が同じでも、回答に使う処理量によって費用や待ち時間が変わる点も確認できた。

## 1. facts｜公式一次情報で確認した事実

### 1-1. 発表日と提供状況

| 日付 | 出来事 | 確認根拠 |
|---|---|---|
| 2026年9月30日 | GoogleがGemini 4 Argonを発表。初期提供は限定的 | [Google公式発表](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/?hl=en) |
| 10月13日 | Gemini APIでArgonが一般提供開始 | [Google API変更履歴](https://aistudio.google.com/docs/changelog#10-13-2026) |
| 10月14日 | Google日本法人がGeminiアプリでのArgon提供を案内 | [Google Japan Blog](https://blog.google/intl/ja-jp/company-news/technology/gemini-4-argon-gemini/) |
| 11月11日 | Google日本法人がGemini 4 Carbonの提供を発表 | [Google Japan Blog](https://blog.google/intl/ja-jp/company-news/technology/gemini-4-carbon/) |
| 11月30日 | Gemini APIのArgon・Carbon導入価格が終了 | [Google API変更履歴](https://aistudio.google.com/docs/changelog#12-01-2026) |
| 12月1日 | 通常料金に移行。Argonの提供変更を告知 | [Google API変更履歴](https://aistudio.google.com/docs/changelog#12-01-2026) |
| 12月15日 | AI StudioでArgonの選択終了。既存APIプロジェクトはCarbonへ自動移行 | [Google API変更履歴](https://aistudio.google.com/docs/changelog#12-15-2026) |
| 12月21日 | AnthropicがClaude Opus 5.6とSonnet 5.6を公開 | [Anthropic公式発表](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) |

ArgonのAPI一般提供開始からOpus 5.6の公開までは69日。AI StudioでArgonを選択できなくなってからOpus 5.6の公開までは6日ある。

### 1-2. Argonはどこで使えるのか

| 利用経路 | 12月24日時点で確認できた内容 |
|---|---|
| Google AI Studio | Argonは選択できない |
| Gemini APIの新規プロジェクト | `gemini-4-argon`を呼び出せない |
| Gemini APIの既存プロジェクト | Argon宛てのリクエストはCarbonに自動転送。Carbonの料金が適用される |
| Google CloudのGemini platform | Argonを一般提供モデルとして掲載。終了予定は2027年10月13日以降 |
| 一般向けGeminiアプリ | 10月の提供開始は確認済み。12月24日現在のArgonの直接選択可否は未確認 |

出典は[Gemini APIの提供終了一覧](https://aistudio.google.com/docs/deprecations)、[Google CloudのArgon仕様書](https://docs.cloud.google.com/gemini/platform/models/gemini/4-argon?hl=en)、[Geminiアプリの公式リリース情報](https://gemini.google/jp/release-notes/?hl=ja)。

Google Cloudの仕様書は2026年12月21日更新。ArgonのモデルID、一般提供状態、終了予定を明記している。

**重要な反例**として、Google CloudとGemini APIの提供条件は一致していない。Google全体でArgonが利用できなくなったという説明は誤りになる。

### 1-3. 日本での利用条件

- **Claude Opus 5.6**  
  AnthropicはClaudeアプリの全有料プランで提供すると発表。無料ユーザーの標準モデルはSonnet 5.6。日本は公式対応地域に含まれる。[Anthropic公式発表](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)／[対応地域一覧・2026年11月12日発効](https://www.anthropic.com/legal/supported-regions)

- **Gemini 4 Argon**  
  Google日本法人は10月14日、Google AI Pro・Ultra契約者向けにGeminiアプリで提供を開始したと発表した。この発表だけでは現在の選択可否まで保証できない。[日本向け発表](https://blog.google/intl/ja-jp/company-news/technology/gemini-4-argon-gemini/)

- **Gemini 4 Carbon**  
  Google日本法人は11月11日、有料API利用者とGoogle AI Ultra契約者などへの展開を案内した。Argonで示されていたPro契約者の条件を、そのままCarbonに引き継ぐことはできない。[日本向けCarbon発表](https://blog.google/intl/ja-jp/company-news/technology/gemini-4-carbon/)

- **Google AI Studio・Gemini API**  
  日本は利用対象地域に含まれる。特定モデルの提供終了や契約条件は別に適用される。[Google対応地域一覧](https://aistudio.google.com/docs/available-regions)

## 2. facts｜ベンチマークの測定対象と条件

### 2-1. 両社が公開した評価値

| 試験 | 測っている能力 | Opus 5.6 | Argon | 比較上の注意 |
|---|---|---:|---:|---|
| Terminal-Bench Science 0.1 | 科学分野の課題をコンピューター上で解決する能力 | 79.3% | 57.6% | 別々の評価実行。Google側に採点時間の調整あり |
| AutomationBench | 複数の業務手順をAIが遂行する能力 | 63.0% | 51.3% | Anthropicは1.5。Googleは非公開問題セットを使用 |
| GraphWalks | 長い入力から情報のつながりを追う能力 | 同条件の値を確認できず | 84.2% | Argonの25.6万～100万トークン条件、BFSのF1値 |

出典：

- [Anthropic公式発表・2026年12月21日](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Google DeepMind・Gemini 4 Argonモデルカード、2026年10月時点の評価](https://deepmind.google/models/model-cards/gemini-4-argon/)
- [Google DeepMind・Argon評価方法の原典PDF](https://storage.googleapis.com/deepmind-media/gemini/gemini_4_argon_model_evaluation.pdf)

### 2-2. 比較条件の違い

Anthropicは特記がなければ、各モデルについて公表されている最も高い推論設定の結果を掲載している。

Googleは原則として最高の思考設定を使い、1回の試行で成功するかを評価した。小規模な試験では複数回の結果を平均している。

科学課題のTerminal-Bench Science 0.1について、Googleは採点処理の時間切れを避けるため、検証処理の制限時間を6倍に設定したと明記している。

これは回答生成の時間を6倍にしたという意味ではない。両社の評価環境が完全に同じとは確認できない。

| 再計算 | 数値 | 扱い |
|---|---:|---|
| 科学課題の公表値の差 | 79.3－57.6＝21.7ポイント | 参考差 |
| 業務課題の公表値の差 | 63.0－51.3＝11.7ポイント | 試験版・条件差があるため直接的な優劣判定には使わない |

この数値から、日本語のメール作成、日常会話、旅行計画、写真の説明などでも同じ差が生じるとは言えない。

### 2-3. 前世代からの変化

Anthropicが同じ発表内で示したOpus 5.5との比較は、Argonとの比較より条件を追いやすい。

| 評価項目 | Opus 5.5 | Opus 5.6 | 公表値の差 |
|---|---:|---:|---:|
| Terminal-Bench Science 0.1 | 58.7% | 79.3% | ＋20.6ポイント |
| AutomationBench 1.5 | 27.0% | 63.0% | ＋36.0ポイント |
| Artificial Analysis Intelligence Index v5.1 | 55 | 65 | ＋10点 |
| BenchCAD 2.1・ツール使用 | 65.3% | 91.4% | ＋26.1ポイント |

[Anthropicの比較表・2026年12月21日](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)

具体例として、同じ制限時間でジグソーパズルを操作する試験では、Opus 5.6が5回すべてで13～17分以内に完成し、Opus 5.5は5回とも完成しなかったとAnthropicが報告している。

視覚情報や位置関係を扱う能力の改善を説明する例として使える。試行回数は5回で、他社モデルとの比較結果ではない。

## 3. facts｜API料金と期間の再計算

### 3-1. 公式の標準単価

金額は米ドル。100万トークン当たりの開発者向け料金。

| モデル・適用期間 | 入力 | 出力 |
|---|---:|---:|
| Claude Opus 5.6・12月21日公開時 | $4 | $20 |
| Gemini 4 Argon・導入期間 | $2 | $10 |
| Gemini 4 Argon・12月1日以降の標準料金 | $4 | $20 |
| Gemini 4 Carbon・12月1日以降の標準料金 | $4 | $20 |

出典は[Anthropic公式発表](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)、[GoogleのArgon一般公開発表](https://blog.google/intl/ja-jp/company-news/technology/introducing-gemini4-argon/)、[Googleの12月1日付変更履歴](https://aistudio.google.com/docs/changelog#12-01-2026)。

Googleの導入価格は11月30日まで。通常価格への移行で入力・出力単価はそれぞれ2倍になった。Opus 5.6の公開時点では、この導入価格はすでに終了していた。

### 3-2. 同じ量を使った場合の費用

仮定は1回につき入力1万トークン、課金対象の出力1,000トークン。通常処理でキャッシュ、割引、追加機能、税金を含めない。

| 適用単価 | 1回 | 100回 | 1,000回 |
|---|---:|---:|---:|
| Googleの導入価格 | $0.03 | $3 | $30 |
| Googleの通常価格 | $0.06 | $6 | $60 |
| Opus 5.6の通常価格 | $0.06 | $6 | $60 |

計算式：

- 導入価格＝10,000÷1,000,000×2＋1,000÷1,000,000×10＝0.03ドル
- 通常価格＝10,000÷1,000,000×4＋1,000÷1,000,000×20＝0.06ドル

同じ利用量なら通常単価での差額は0ドル。導入価格と通常価格では1,000回当たり30ドル違う。

### 3-3. 単価が同じでも支払額が変わる反例

通常単価で入力1万トークンを固定し、出力だけを変える。

| 課金対象の出力 | 1回の費用 | 1,000回の費用 |
|---|---:|---:|
| 1,000トークン | $0.06 | $60 |
| 2,000トークン | $0.08 | $80 |

出力が倍になると、この条件では総額が約33.3%増える。

GoogleはCarbonへの移行に伴い、複雑な課題で内部の思考に使うトークンが増え、費用や応答時間が増加する場合があると説明している。[Google API変更履歴](https://aistudio.google.com/docs/changelog#12-01-2026)

この試算は仕組みを示す仮定であり、Carbonが常に2倍の出力を使うという実測ではない。同じ日本語の文章でも、モデルによってトークンの数え方が異なる可能性がある。

### 3-4. 適用期間の照合

| 期間 | 暦日計算 |
|---|---:|
| ArgonのAPI一般提供開始10月13日から11月30日まで | 49日間 |
| 通常価格になった12月1日から12月14日まで | 14日間 |
| ArgonのAPI一般提供開始からOpus 5.6公開まで | 69日差 |

日付ベースの計算。各国の切り替え時刻をそろえた厳密な稼働時間ではない。

## 4. facts｜一般利用者の料金と利用制限

API単価と、スマホやパソコンで契約するClaude・Geminiの月額料金は別体系。

今回確認した単価だけでは、日本の個人向け月額プランが安くなった、高くなった、無料枠が増えたとは判断できない。

一方、AnthropicはOpus 5.6の発表と同時に、対象となる有料契約者の年末年始の利用枠拡大を案内している。

### Claudeの年末年始特典

| 項目 | 公式条件 |
|---|---|
| 対象 | 条件を満たすPro、Max、Ultra、Team、座席単位のEnterprise |
| 開始 | 2026年12月22日午前4時（日本時間） |
| 終了 | 2027年1月4日午前9時（日本時間） |
| 期間 | 317時間、13日と5時間 |
| 内容 | 対象期間中、利用量が通常の半分として上限に計上される |
| 作成日の条件 | 個人アカウントまたは対象組織が日本時間12月22日午前3時より前に作成済み |
| 対象外 | 無料契約、API、追加利用クレジット、一部の法人契約など |

公式の現地時刻は12月21日午前11時から1月3日午後4時まで。冬季の米太平洋時間に17時間を加算した。

条件を満たす既存契約者向けの利用上限リセットは別特典で、使用期限は日本時間12月25日午後4時59分。

[Anthropic公式発表・12月21日](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)／[Claude公式ヘルプ・年末年始特典の適用条件](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion)

恒久的な値下げ、無料版へのOpus開放、API料金半額という説明はできない。

## 5. claims｜第三者評価・報道・比較記事

### 5-1. OrcaRouterの比較記事

[OrcaRouter日本語版](https://www.orcarouter.ai/ja/blog/claude-opus-5-6-vs-gemini-4-argon)／[英語版](https://www.orcarouter.ai/blog/claude-opus-5-6-vs-gemini-4-argon)

- 著者はRowan Sterling。
- 確認した日本語版のページ内公開日は2026年12月21日。
- 採用情報のGoogle News掲載日時は12月23日19時08分40秒（日本時間）。
- 採用見出しと、直接確認した同社の比較記事には表題の違いがある。Google Newsの中継URLから同一ページへの転送は確認できなかった。

同社は、ArgonからCarbonへの移行を踏まえて比較対象を見直すことを提案している。Gemini APIの利用者には妥当な指摘だが、Google Cloudでの継続提供まで含めた全面終了の根拠にはできない。

同社は複数モデルの利用を仲介するサービスを提供している。自社経由の利用を勧める部分は販売上の提案として区分する。

### 5-2. Artificial Analysisの第三者評価

確認日はいずれも2026年12月24日。更新される評価ページであり、固定した公開日として扱わない。

| 評価項目 | Claude Opus 5.6 | Gemini 4 Argon |
|---|---:|---:|
| Intelligence Index | 65点・Max設定 | N/A |
| 総合指数の掲載順位 | 72モデル中1位 | 比較不能 |
| 出力速度のページ表示値 | 128トークン／秒 | 96トークン／秒 |
| 最初の回答が届くまで | 137.56秒・Max | 67.66秒・High |
| Medium設定で最初の回答が届くまで | 9.90秒 | 29.64秒 |

出典は[Artificial Analysis・Claude Opus 5.6](https://artificialanalysis.ai/models/claude-opus-5-6)と[Artificial Analysis・Gemini 4 Argon](https://artificialanalysis.ai/models/gemini-4-argon)。

**速度の読み取りに関する注意**

同社の出力速度は内部の思考を含む出力トークン数を、リクエスト送信から完了までの時間で割った指標。回答が画面に現れるまでの待ち時間とは測定対象が違う。

同社は原則として直近5日間の測定値を集計する方法を説明している。ただし、Argonの提供経路変更後に、当該表示値がどのモデル、どの期間の実測を反映しているかは特定できなかった。

したがって9.90秒と29.64秒を使って「Opusは3倍速い」とは書けない。MaxとHighの結果から「Argonのほうが速い」と断定することもできない。

Argonの総合指数欄のN/Aは、得点が掲載されていないことを意味する。0点として計算してはいけない。

### 5-3. 主要報道による照合

- [AI Watch・2026年12月22日](https://ai.watch.impress.co.jp/docs/news/2166918.html)  
  Opus 5.6の公開、視覚・空間認識の改善、API価格据え置きを報道。公式発表と一致。
- [PC Watch・2026年12月22日](https://pc.watch.impress.co.jp/docs/news/2166729.html)  
  API価格と提供条件を報道。円換算は同記事の採用為替レートに依存するため、今回の標準単価比較には採用しない。

複数媒体によるOpus 5.6の発表報道は確認できた。一方、当該2モデルの比較そのものが広範なニューストレンドになったという証拠は得られていない。

## 6. uncertain｜未確認事項・断定できないこと

| 論点 | 未確認の理由・適用外条件 |
|---|---|
| 日本のGeminiアプリでArgonを現在も直接選べるか | 過去の提供開始は確認したが、現在の契約別モデル選択状況は確定できない |
| Argonの世界全面終了 | Google Cloudの公式仕様が継続提供を示しており、全面終了という説明は成立しない |
| どちらが日本語で優秀か | 同じ日本語課題を同条件で評価した原典を確認できない |
| どちらがスマホで速いか | 国内回線、端末、アプリ、思考設定をそろえた計測がない |
| Argonの現在の総合順位 | 第三者評価ページがN/A |
| 速度指標の測定国・測定拠点 | 個別数値に対応する測定場所を確定できない |
| Argonの最大出力943K | OrcaRouterの表記。Google公式の入出力合計上限と同一条件の数値か未確認 |
| 個人向け月額料金の改定 | 今回のAPI単価変更だけでは裏付けられない |
| アプリの国内人気順位 | 対象ストア、国、集計期間、順位の一次資料なし |
| AI利用者数や乗り換え動向 | ベンチマークやニュース掲載順位からは推測できない |
| 採用情報と直接確認したOrcaRouter記事の完全な同一性 | Google News中継先を確定できず、掲載日と表題にも差がある |

## 7. 採用情報との照合

| 採用時の情報 | 調査結果 |
|---|---|
| ベンチマークを比較できる | 一部の評価項目は確認できる。測定条件を添える必要あり |
| 料金を比較できる | 標準API単価は確認可能。個人向け月額とは区別する |
| 速度を比較できる | 第三者の表示値は確認可能。同条件の直接比較は未成立 |
| 料金・制限・無料枠が変わる | GoogleのAPI導入価格終了とClaudeの期間限定特典は確認。無料枠全般の変更は未確認 |
| 最新AIの性能比較 | Gemini APIではArgonがすでにCarbonへ移行している |
| 話題性 | 採用時点の比較記事は1媒体。広範な流行とは判断できない |

## 8. 読者に伝えるための調査メモ

### 主題の一言説明

AIの比較表に載っている名前と、今そのサービスで回答するAIが違う場合があり、点数や料金を見る前に提供状況を確認する必要がある。

### 関係がある人

- ClaudeやGeminiの有料プランで、利用できるモデルの違いを知りたい人。
- AIを使った文書整理、調査、業務の自動化を行っている人。
- Gemini APIでArgonを指定している開発者やサービス運営者。
- AIの性能ランキングを契約の参考にしている人。

### 今すぐ判断を変えなくてよい人

- 無料アプリで日常的な質問や短い文章作成を行っている人。
- APIを契約しておらず、モデルを個別に指定していない人。
- 現在の回答品質や利用上限に不満がない人。

### 専門用語の言い換え

| 専門用語 | 一般向けの説明 |
|---|---|
| モデル | 質問を理解して回答を作るAIの種類や世代 |
| ベンチマーク | 決められた課題でAIの能力を調べる試験 |
| API | アプリや業務システムからAIを呼び出す仕組み |
| トークン | AIが文章などを処理するときに使う計算単位 |
| 入力料金 | AIに渡した情報量に応じてかかる料金 |
| 出力料金 | AIが回答や内部処理に使った量に応じてかかる料金 |
| 推論設定 | AIが回答を出す前にどれだけ処理するかの設定 |
| 自動転送 | 指定したAIへの依頼を別のAIが引き受ける仕組み |
| 応答開始時間 | 質問を送ってから回答が届き始めるまでの時間 |

## 9. 公式写真・作例・画面の調査記録

以下は編集部内部向けの利用判断資料。公開本文に転載判断の経緯を含めない。

### 9-1. Anthropic

| 調査先 | 確認内容 | 利用判断 |
|---|---|---|
| [Opus 5.6公式発表](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | パズル操作、3Dアニメーション制作の比較作例 | 機能説明に有用。転載条件の確認が取れず保留 |
| [Anthropic Newsroom](https://www.anthropic.com/news) | Media assetsとプレスキットへの導線を確認 | 配布場所の存在を確認 |
| [Anthropic Press Kit](https://www.anthropic.com/press-kit) | 今回の調査手段では配布内容を取得できず | 素材別の許諾、加工条件、署名を確認できない |
| [Anthropic利用規約](https://www.anthropic.com/legal/consumer-terms) | サービスに関する知的財産権の留保を確認 | 発表ページの作例を商用記事へ転載する包括的許諾の根拠にはできない |

**候補となる説明箇所**

Opus 5.5から5.6への視覚認識の改善を説明する部分に、同じパズルの操作作例を配置できる可能性がある。公開動画からの静止画切り出しは行わない。

### 9-2. Google

| 調査先 | 確認内容 | 利用判断 |
|---|---|---|
| [Google Press Corner・Geminiアプリ画像ライブラリ](https://blog.google/image-library/?product=products-gemini-app) | 掲載画像の出版利用について指定クレジットを確認 | 個別素材の特定と条件照合が必要 |
| [Googleメディア利用ガイド](https://partnermarketinghub.withgoogle.com/brands/google/use-cases/books-and-media/) | 商標表示、提携・推薦の誤認防止、正式名称の使用条件を確認 | 画像ライブラリの対象範囲と合わせて判断 |
| [GoogleのArgon発表](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/?hl=en) | Argonの発表用キービジュアル | 記事掲載画像への転載許諾は個別に確認できず |
| [Google Japan・Argon一般公開](https://blog.google/intl/ja-jp/company-news/technology/introducing-gemini4-argon/) | 3D建築物などの作例、机の写真を利用したデモ | 複数ツールを使った作例。Argon単独の成果として使用不可 |
| [Google Japan・Geminiアプリ](https://blog.google/intl/ja-jp/company-news/technology/gemini-4-argon-gemini/) | 一般向けアプリでの提供開始を説明 | 現在の選択画面と混同しない |

Google画像ライブラリの指定クレジットは `Source: Google.`。この条件は同ライブラリの掲載画像に適用される。Googleブログ全体の画像に広げない。

今回、対象モデル・地域・画面の版を照合できる配布原本と、必要な形式変換条件を一緒に確認できなかった。

### 9-3. 公式画像の採用判断

- 確認日：2026-12-24
- 採用可能と確定した画像：0件
- `assets` 相当：`[]`
- 原本SHA256：未取得
- 形式変換許諾：未確認
- 商用編集媒体での個別素材利用：確認未完了
- 見送り理由：Anthropicの配布条件を確認できず、Googleは掲載許諾のあるライブラリ内で対象モデルに適合する個別素材を確定できなかった。

公式発表の図表や作例は参照リンクとして利用できる。第三者の比較画像、画面キャプチャー、実在画面を模した生成画像を代替素材として扱わない。

## 10. 図解設計へ引き継ぐ確認事項

図解制作そのものは今回の工程に含めない。

| 説明したい論点 | 図解に使える確認済み情報 | 公式素材の配置候補 |
|---|---|---|
| 二つのモデルの登場時期 | 10月13日、12月15日、12月21日の時系列 | 発表画像の権利確認後に本文側へ |
| Argonを指定した場合の処理先 | AI Studio、既存API、新規API、Google Cloudの違い | 対象版を確認できた公式画面のみ |
| 試験が測る能力 | 科学課題、業務自動化、長文の情報探索 | 試験の数字と条件を独自に整理 |
| Opusの前世代からの改善 | パズル試験、視覚認識の評価 | Anthropic提供作例の利用条件確認後 |
| API料金 | 入力4ドル、出力20ドル、旧導入価格 | 単価と単位を明記した独自図表 |
| 単価と総額の違い | 1,000回で60ドルと80ドルの仮定例 | 試算条件を図の近くに表示 |
| 速度の意味 | 回答開始までの時間と完了までの処理速度 | 時計や進行表示による模式図 |
| 個人向け契約への影響 | 無料版、有料版、API、期間限定特典の区分 | 利用条件を確認できた公式画面のみ |

公式素材が確認できた場合は番号付き図解とは別に本文中へ配置する。サムネイル、OGP、X用画像には転用しない。

## 11. 調査段階の反証・数値確認

| 検証した仮説 | 判定 | 根拠 |
|---|---|---|
| 現在、両モデルを同じ条件で自由に選べる | 不成立 | Gemini APIの提供変更 |
| Argonはすべての経路で終了した | 不成立 | Google Cloudの提供継続 |
| ArgonはOpusの半額で使える | 現行標準料金では不成立 | 導入価格が11月30日に終了 |
| 単価が同じなら総額も同じ | 条件付き | 課金対象の入出力量が一致する場合に限る |
| Opusがすべての用途で優れている | 根拠不足 | 試験内容・評価条件が異なる |
| 総合指数の欠測は0点を意味する | 不成立 | 第三者評価ではN/A |
| 毎秒の出力量が多ければ回答開始も早い | 不成立 | 測定する時間の範囲が異なる |
| Claudeの無料枠が一律2倍になる | 不成立 | 年末特典は対象有料契約に限定 |

## 12. 次工程への調査上の申し送り

**一次情報で成立する中心論点は、AIの比較表に載ったモデルと、現在その名前で利用できるモデルの違い。**

Opus 5.6とArgonの性能値は、評価条件を明示した過去の公表結果として扱える。現在の利用先を説明する場合はCarbonへの移行とGoogle Cloudの例外を併記する。

料金には同一利用量の試算を添えられる。速度は個別の公表値と測定条件の説明までに限定し、国内での実測順位は作らない。

採用時の「料金・制限・無料枠が変わる」という想定は一部のみ裏付けられた。個人向け月額の変更や無料枠の全面拡大を記事の結論にする根拠はない。
