# Research Pass｜Googleの画像生成・編集AI「Nano Banana 3」

## 出所

- 調査確認日　2026年12月10日（日本時間）
- 対象　`drafts/refinement/202612-google-ai-yahoo/research_report.md`
- 調査の起点　「Google 画像生成AIの新モデル発表 - Yahoo!ニュース」。採用データの掲載日時は2026年12月9日11時52分18秒、掲載状況の観測は12月10日4時30分ごろ。いずれも日本時間。Google Newsの技術欄4位、AI・生成AI欄18位は、同じ配信元の見出しの掲載位置。 [採用時のGoogle Newsリンク](https://news.google.com/rss/articles/CBMiUEFVX3lxTFBpZTZJWDM3c0hVczRSeGsxRGhuUlpwd0xzVnVreW5jdXhDZGM3LXFIQ3RDRHJHeld2S19ybkhkX2NCUWlqcHptVGd6OWMyRHp0?oc=5)
- 照合結果　指定のRSSリンクからYahoo!ニュースの記事本文は取得できなかった。Googleの12月8日付発表と、12月9日付の国内報道が扱う新モデルは「Nano Banana 3」で一致した。発表内容と利用条件の根拠には、Googleの公式発表、ヘルプ、モデルカード、料金表を使用した。 [Google Japan Blogのモデル発表](https://blog.google/intl/ja-jp/company-news/technology/nano-banana-3/) [ケータイ Watchの12月9日付報道](https://k-tai.watch.impress.co.jp/docs/news/2163099.html)

## facts｜一次情報で確認した事実

1. **Googleは12月8日付で、画像生成・編集モデル「Nano Banana 3」を発表し、順次提供を始めた。** Geminiアプリでは新モデルの導入と同時に、画像を作る画面と編集画面を刷新した。画像の中で直したい物を選んで色や大きさを変えたり、消したりできる。透明な背景の画像の生成、テンプレートを選べるギャラリー、参考画像や色などを使ったスタイルの保存も案内されている。 [Google Japan Blogのモデル発表、2026年12月8日](https://blog.google/intl/ja-jp/company-news/technology/nano-banana-3/) [Geminiアプリの発表、2026年12月8日](https://blog.google/intl/ja-jp/company-news/technology/nano-banana-3-gemini-app/)

2. **日本のGeminiウェブアプリは提供対象。条件を満たせば無料プランでも利用できる。** 日本と日本語はウェブアプリの公式対応一覧にある。GoogleはNano Banana 3を18歳以上のGeminiユーザーに提供すると案内しており、画像機能にはログインが必要。新しい作成画面で一度に生成できる画像は通常最大4枚、Google AI ProとUltraでは最大10枚。これは一度の生成で出せる枚数。日本向けの個人プランの表示は無料が月額0円、Proが月額2,900円、Ultraが月額14,500円から。 [Geminiアプリの発表、2026年12月8日](https://blog.google/intl/ja-jp/company-news/technology/nano-banana-3-gemini-app/) [ウェブアプリの対応国・言語](https://support.google.com/gemini/answer/13575153?hl=ja) [画像機能の利用要件](https://support.google.com/gemini/answer/14286560?hl=ja-jp) [日本向けプラン料金](https://gemini.google/jp/subscriptions/?hl=ja)

3. **Google検索でも順次展開。日本・日本語は提供条件に含まれる。** 検索での画像生成・編集は、AIモードに対応する地域・言語で、ログインしている18歳以上のユーザーが対象。公式ヘルプはAIモードの対応地域に日本、対応言語に日本語を挙げている。Googleは検索やAIモードの入力欄で画像をアップロードして編集する入口も案内している。 [Google検索の発表、2026年12月8日](https://blog.google/products-and-platforms/products/search/nano-banana-3-search/) [AIモードの対応国・言語](https://support.google.com/websearch/answer/16011537)

4. **開発者向けには、画像を背景・被写体・文字などに分け、編集可能なSVG形式で出力する機能がある。** Google Cloudの法人向けAPIガイドでは、1K・2Kでの生成と、最大8Kへの高解像度化を案内している。一般のGeminiアプリで使える機能は、同アプリの発表を根拠に判断する。開発者向けGemini APIの料金表では無料枠の提供なしと記載され、標準処理の1K画像の出力料金は1枚あたり0.0336米ドル相当。入力などには別の料金が設定されている。 [Google Cloudの開発者ガイド、2026年12月8日](https://cloud.google.com/blog/topics/developers-practitioners/devs-guide-to-nano-banana-3) [Gemini APIの料金表](https://ai.google.dev/gemini-api/docs/pricing#gemini-nano-banana-3)

5. **Googleは、Geminiで作成・編集した画像に来歴を確認する仕組みを付けると案内している。** 目に見えない電子透かし「SynthID」と、画像の出所や編集履歴を確認するための「C2PA Content Credentials」が対象。どちらも画像がどう作られたかを調べる手がかりになる。 [Geminiアプリの発表、2026年12月8日](https://blog.google/intl/ja-jp/company-news/technology/nano-banana-3-gemini-app/)

## claims｜提供元の性能評価と報道

- **部分編集や、修正を重ねたときの一貫性が向上したという説明はGoogleによるもの。** Googleの作例には、ポスターの見出しを差し替えたり、商品の位置を動かして光や影をなじませたりする例がある。国内報道も部分編集を主な変更として取り上げた。一方、Google DeepMindのモデルカードには、指定した範囲への指示が一部しか反映されない場合や、人物の外見が揺れる場合、小さな文字がぼやける場合が記載されている。 [Google Japan Blogのモデル発表、2026年12月8日](https://blog.google/intl/ja-jp/company-news/technology/nano-banana-3/) [Google DeepMindのモデルカード、2026年12月8日](https://deepmind.google/models/model-cards/nano-banana-3/) [ケータイ Watch、2026年12月9日](https://k-tai.watch.impress.co.jp/docs/news/2163099.html)
- **性能の数値は、Google DeepMindが公表した2026年12月時点の社内評価。** 比較対象はNano Banana 3（Thinking）、Nano Banana 2.1（Thinking）、GPT-Image-2.5 Sunburst。局所編集の「Precise Edit」は順に0.824、0.701、0.794。対して、作風を変える「Stylization」ではNano Banana 3が1040 ± 17.5、2.1が1098 ± 13.0だった。モデルカードは人による並列比較や自動評価を用いたと説明している。評価者の国別内訳や日本語だけの成績は確認できていないため、日本の利用者の実測値や総合順位には使わない。 [Google DeepMindのモデルカード「Evaluation」、2026年12月8日](https://deepmind.google/models/model-cards/nano-banana-3/)

## uncertain_points｜未確認事項

- **国内の個別アカウントへの反映時期と利用枠。** Googleは順次展開と案内している。日本の全アカウントに行き渡る日時、Nano Banana 3固有の期間あたりの生成・編集上限、旧モデルからの切り替え条件は確認できなかった。確認時点の日本語ヘルプにはNano Banana 2やProの説明も残っている。国内アカウントでの画面表示や生成結果の実測は未実施。 [Geminiアプリの発表、2026年12月8日](https://blog.google/intl/ja-jp/company-news/technology/nano-banana-3-gemini-app/) [画像生成・編集ヘルプ](https://support.google.com/gemini/answer/14286560?hl=ja-jp) [Geminiアプリの使用量上限](https://support.google.com/gemini/answer/16275805?hl=ja)
- **日本語の長文や細かい文字の正確さ。** 日本語でサービスを使えることは公式資料で確認した。日本語のチラシや図解で、細かい文字や長文をどの程度正確に描けるかは未確認。 [ウェブアプリの対応国・言語](https://support.google.com/gemini/answer/13575153?hl=ja) [Google DeepMindのモデルカード「Known Limitations」](https://deepmind.google/models/model-cards/nano-banana-3/)
- **アプリ順位と利用実績。** 国・ストア・カテゴリ・観測時点を特定したアプリ順位や、国内の利用者数・利用増は確認していない。採用時のGoogle News掲載位置はニュースの露出としてのみ記録し、モデルの性能や利用増との因果を示す根拠には使わない。

## 編集への引き継ぎ

記事の主軸は、できあがった画像を見ながら、直したい箇所を指定して仕上げられるようになったこと。身近な例には、チラシの構図を保ちながら見出しを直す場面が使える。Googleの作例に基づく説明とし、実際に試した結果としては扱わない。日本で試せる条件はGeminiアプリとGoogle検索ごとに示す。レイヤー分解や8Kへの高解像度化を取り上げる場合は、その機能を確認できたAPIの説明に添える。 [Geminiアプリの発表](https://blog.google/intl/ja-jp/company-news/technology/nano-banana-3-gemini-app/) [Google Japan Blogのモデル発表](https://blog.google/intl/ja-jp/company-news/technology/nano-banana-3/) [Google Cloudの開発者ガイド](https://cloud.google.com/blog/topics/developers-practitioners/devs-guide-to-nano-banana-3)
