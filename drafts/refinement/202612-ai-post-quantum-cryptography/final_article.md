2026年12月2日、米政府は、AI企業から**現在使われている一部の暗号技術の安全性に関わる発見**の報告を受けたと発表しました。翌日には、GoogleがChromeで一部の電子証明書を信頼しなくなる予定を示し、Cloudflareが新しい暗号への移行目標を2年前倒ししました。 [米政府の共同声明](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) ／ [Chromeの発表](https://blog.google/security/keeping-https-connections-safe-in-chrome/) ／ [Cloudflareの発表](https://blog.cloudflare.com/project-quantum-leap/)

**スマホやネット銀行を使う人は、まずOS・ブラウザ・アプリの更新を確認しましょう。** 米政府は、今回の発見は直ちに広い範囲へ及ぶ脅威ではないと評価しています。12月5日にはOpenAIとAnthropicが、それぞれ発見を米政府に報告したと明らかにしました。対象となった暗号方式や詳しい手法は公表されていません。 [両社の12月5日の共同声明](https://openai.com/index/joint-statement-recent-advances-cryptography/)

<Summary30 title="30秒で分かる">
<ul>
  <li data-summary-point="subject">米政府とIT企業は、将来の量子コンピューターによる攻撃に備える技術「耐量子暗号」への切り替えを急いでいます。</li>
  <li data-summary-point="context">AIが暗号を支える数学の研究を速め、企業が対策を進める時期にも影響しています。</li>
  <li data-summary-point="audience">サイト運営者には、Chromeが2027年3月15日に予定する電子証明書の変更が関係します。</li>
  <li data-summary-point="answer">利用者には端末やアプリの更新が身近な対策です。サイトの証明書を交換するのは運営者です。</li>
</ul>
</Summary30>

<p data-reader-scope="relevant">Webサイトを運営しているなら、証明書の発行元かホスティング会社に、現在の証明書が対象かを確認します。</p>

<p data-reader-scope="unaffected">閲覧する側に証明書の交換作業はありません。銀行などで警告が出たら接続を続けず、普段使う公式アプリや正規の窓口で確認します。</p>

## 米政府とIT企業は何を発表した？

米国のサイバー安全保障を担う3機関（ONCD、NSA、CISA）は、最先端のAIを開発する企業から、実際に使われている一部の暗号技術の安全性に関わる発見が報告されたと説明しました。政府の声明には、対象の暗号方式、企業名、実用的な解読に必要な条件は記載されていません。

米国家安全保障局（NSA）は同日、**米国の国家安全保障システムの運営者や供給事業者**に、耐量子暗号への移行を急ぐよう勧告しました。とくに、長期間使われ、後から暗号方式を変えにくい機器を重視しています。 [米政府の共同声明](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) ／ [NSAの勧告](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)

12月2日の声明では、OpenAIの掲載版にAmazon、Anthropic、Apple、Cloudflare、Google、Microsoft、OpenAI、Oracleの8社が名を連ねました。Anthropicの掲載版にはMetaも含まれます。 [OpenAI掲載の声明](https://openai.com/index/joint-statement-post-quantum-cryptography/) ／ [Anthropic掲載の声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)

12月5日、OpenAIとAnthropicは、未公開のAIモデルを試す過程で、既存の暗号を支える数学上の弱点をそれぞれ見つけ、米政府に報告したと発表しました。両社によると、この発見は米国の標準化機関NISTの耐量子暗号規格には影響せず、一般利用者への差し迫った脅威でもありません。両社は自社システムの移行を2027年上半期に前倒しします。 [OpenAI掲載の12月5日の声明](https://openai.com/index/joint-statement-recent-advances-cryptography/) ／ [Anthropic掲載の12月5日の声明](https://www.anthropic.com/news/joint-statement-cryptography)

## Chromeは2027年3月に何を変える？

認証局は、ブラウザが相手のサイトの身元を確かめるための証明書を発行する組織です。Chromeは**2027年3月15日から、認証局の鍵が「ECDSA P-256」の場合、その鍵を信頼しなくなる予定**です。ブラウザはサイトの証明書から認証局まで、証明書のつながりをたどって確認します。

今回の変更で警告の判定に使うのは、このつながりの中にある**認証局の鍵**です。Chromeはサイト自身のP-256鍵についても移行を推奨しています。関係する認証局の証明書を使い続けたサイトでは、Chromeが画面全体に警告を表示する予定です。 [Chromeの発表](https://blog.google/security/keeping-https-connections-safe-in-chrome/)

| 企業・サービス | 発表した対応 |
| --- | --- |
| Google Trust Services | P-384以上の鍵を使う中間認証局が整うまで、ECDSA証明書の発行を一時停止する方針 |
| Mozilla（Firefox） | 耐量子暗号への移行を加速。詳細の開示を受けていない段階で、十分な計算資源を持つ主体による限定的な脅威を想定 |
| Cloudflare | 全製品と社内インフラの移行目標を2029年から2027年末へ前倒し。通信相手の身元を確かめる仕組みの更新も急ぐ |

Googleの発表は証明書の取り扱いを変える計画です。米政府と両社の声明では、P-256が発見の対象かどうかは公表されていません。 [Google Trust Servicesの発表](https://developers.google.com/public-key-infrastructure/updates/december2026-issuing-ca-defaults) ／ [Mozillaの発表](https://blog.mozilla.org/en/mozilla/post-quantum-transition/) ／ [Cloudflareの移行計画](https://blog.cloudflare.com/project-quantum-leap/)

## スマホやネット銀行で、暗号は何を守っている？

ネット銀行を開くと、ブラウザはまず銀行のサイトと通信しているかを電子証明書で確かめます。通信に使う秘密の鍵を安全に共有し、やり取りの内容を読めない形に変えます。そのうえで、銀行はログインする人が口座の利用者本人かを確認します。

| 仕組み | 担当すること |
| --- | --- |
| 暗号化 | 通信や保存したデータの内容を第三者に読まれにくくする |
| 鍵交換 | 通信の暗号化に使う共通の秘密を安全に用意する |
| 電子署名 | データの送り主や、途中で書き換えられていないかを確認する |
| パスキー・追加認証 | ログインする人がアカウントの利用者本人かを確かめる |

Chromeの今回の変更は、表でいうと相手の身元を確かめる電子証明書の話です。Webの耐量子化では、**鍵交換と電子署名の両方**に更新が必要になります。 [Chromeの発表](https://blog.google/security/keeping-https-connections-safe-in-chrome/) ／ [Cloudflareの解説](https://blog.cloudflare.com/project-quantum-leap/)

## なぜAIの数学研究が暗号に関係する？

17 × 23 は391です。掛け算はすぐにできますが、391だけを渡されて元の二つの素数を探すには、ひと手間かかります。RSAという公開鍵暗号の背景にあるのが、桁数が非常に大きいときの、この逆向きの問題の難しさです。

公開鍵暗号は、公開してよい情報と秘密にする鍵を組み合わせて、通信や電子署名を守る技術です。利用する数学の問題は方式ごとに違います。ある問題を今よりずっと効率よく解く方法が見つかると、その問題の難しさに頼っていた暗号も見直す必要が出てきます。

十分に大きな量子コンピューターができた場合、一部の公開鍵暗号を支える数学の問題を効率よく解けることは以前から知られていました。さらに、AIが新しい計算方法の研究を速めることで、従来のコンピューターでも使える新しい解析方法が見つかる可能性が意識されています。 [米政府の共同声明](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) ／ [Mozillaの見解](https://blog.mozilla.org/en/mozilla/post-quantum-transition/)

### 公開された研究で分かったこと

- **7月28日、Anthropic。** 電子署名の研究候補HAWKと、処理を簡略化した研究用のAESについて、Claudeを使った新しい解析結果を報告しました。実際に運用されているシステムへの影響はないと説明しています。 [Anthropicの研究発表](https://www.anthropic.com/research/discovering-cryptographic-weaknesses)
- **10月26日、OpenAI。** ある種類の計算問題は規模が大きくなると急激に解きにくくなる、という「指数時間仮説」に反する成果を公表しました。研究の対象は計算問題の難しさです。 [OpenAIの研究発表](https://openai.com/index/building-scientific-understanding-with-academic-communities/)
- **11月30日、Anthropic。** 耐量子暗号の一部を支える「格子」という数学の仕組みについて論文を公表しました。米国の標準化機関NISTは現行の耐量子暗号規格への信頼を維持し、専門家グループCIRGは、公開された手法を現在の規格に当てはめると従来知られている手法よりもはるかに大きな計算資源が必要だと評価しています。 [NISTの見解](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security) ／ [CIRGの評価](https://cirg.org/statements/1/) ／ [英国NCSCの見解](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research)

OpenAIとAnthropicは12月5日、米政府に報告した発見は、11月の格子暗号に関する公開論文とは別のものだと明言しました。公開論文は専門家が内容を検証できます。米政府に報告された発見については、対象の暗号方式や手法が公表されておらず、影響範囲の判断には情報が足りません。 [両社の12月5日の共同声明](https://openai.com/index/joint-statement-recent-advances-cryptography/) ／ [シンガポールCSAの見解](https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-020/)

## 何年も秘密にしたい通信は、今から備える

暗号化された通信が保存されていれば、後から新しい技術が登場したときに解読される可能性があります。どこまで読めるかは、当時の暗号方式、鍵の管理、保存されたデータによって変わります。このリスクは「今集め、将来解読する（Harvest Now, Decrypt Later）」と呼ばれます。 [NSAの勧告](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)

<CharacterBubble speaker="himari" mood="curious">
病院に送った書類みたいに、何年も秘密にしておきたい情報なら、今使う暗号も大事なの？
</CharacterBubble>

<CharacterBubble speaker="labo" mood="point">
そう。将来も守りたい情報ほど早めに通信を見直す意味があるよ。サイトや機器が本物か確かめる仕組みも、将来のなりすましを防ぐために更新が必要なんだ。
</CharacterBubble>

## 耐量子暗号はどう使う？

**ハイブリッド方式**は、従来の方式と新しい暗号を組み合わせる仕組みです。

**耐量子暗号（PQC）**は、将来の量子コンピューターからの攻撃にも耐えるよう設計された暗号技術です。対応するソフトウェアがあれば、今あるスマホやPCでも利用できます。

NISTは2024年8月、通信に使う秘密を安全に共有するための「ML-KEM」と、電子署名の「ML-DSA」「SLH-DSA」を規格として公開しました。Webの鍵交換では、従来の方式とML-KEMの組み合わせが使われ始めています。適切に設計しておけば、一方の方式が弱くなっても、もう一方で通信を守れる可能性があります。 [NISTの規格発表](https://www.nist.gov/news-events/news/2024/08/announcing-approval-three-federal-information-processing-standards-fips) ／ [フランスANSSIの見解](https://cyber.gouv.fr/actualites/avis-de-lanssi-sur-avancees-permises-par-lia-et-leur-impact-sur-la-cryptographie/)

新しい方式の安全性評価も研究によって変わります。長く使う機器やサービスは、暗号方式を後から切り替えられる設計にしておくと対応しやすくなります。 [英国NCSCの見解](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research)

## 世界20.1％、日本18.2％は何の数字？

セキュリティ企業Censysが12月3日に公表した調査では、観測した約1億3,395万件の**TLS対応の公開通信サービス**のうち、対象の耐量子鍵交換方式を一つ以上使えるサービスは世界で20.1％でした。TLSは、HTTPSなどで通信を保護する仕組みです。日本では約457万件のうち約83万件、18.2％でした。調査の単位はサービスで、Webサイト以外の通信サービスも含みます。通信量や実際の利用者数、電子署名の対応状況は、この割合には含まれません。 [Censysの調査](https://censys.com/blog/how-ready-is-the-internet-for-the-post-quantum-transition/)

日本の内閣官房の中間とりまとめでは、政府機関等の移行の目安は原則2035年です。機密性が高い情報や保護期間の長い情報を扱うシステムでは、早く移行することも検討します。2026年3月には電子政府推奨暗号リストに耐量子暗号リストが追加され、同年秋に改定案の意見募集がありました。金融庁も、預金を取り扱う金融機関が移行を検討するときの推奨事項や課題を報告書に整理しています。 [内閣官房の中間とりまとめ](https://www.cas.go.jp/jp/seisaku/pqc/pdf/report_202511.pdf#page=6) ／ [CRYPTRECの公表資料](https://www.cryptrec.go.jp/topics/cryptrec_202610_listpc.html) ／ [金融庁の報告書](https://www.fsa.go.jp/news/r6/singi/20241126.html)

## iPhone・Android・LINE・銀行への影響は？

- **iPhone・iMessage。** AppleはiOS 17.4などでiMessageに「PQ3」を導入し、メッセージのやり取りを量子コンピューターに備えた方式で保護しています。SafariのWeb通信で使う耐量子鍵交換は、iOS・iPadOS 26やmacOS Tahoeなどの対応が目安です。 [AppleのPQ3解説](https://security.apple.com/blog/imessage-pq3/) ／ [Microsoftのブラウザ対応整理](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/browsers-and-post-quantum-cryptography/4579454)
- **Android・PCのブラウザ。** ChromeとEdgeは131以降、FirefoxはPC版が132以降、Android版が145以降で標準化された方式に対応しています。この数字は、通信に使う秘密を共有する鍵交換の対応開始時期です。実際の接続にはサーバー側の対応も必要です。日常利用ではセキュリティ更新が提供される版を使います。 [Microsoftのブラウザ対応整理](https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/browsers-and-post-quantum-cryptography/4579454) ／ [Mozillaの発表](https://blog.mozilla.org/en/mozilla/post-quantum-transition/)
- **LINE。** 公式の「Letter Sealing」は、対象のメッセージを送信者と受信者の間で暗号化します。公式ヘルプには耐量子暗号への対応範囲の記載がありません。 [LINEヘルプセンター](https://help.line.me/line?contentId=50000087&lang=ja)
- **ネット銀行・カード。** 銀行への通信や決済で使う暗号技術の移行は、金融機関や決済サービス側が進めます。今回照合した発表には、この発見による預金・決済の被害の報告はありません。銀行の案内を確かめるときは、普段使う公式アプリや会員サイトから開きます。 [米政府の共同声明](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) ／ [金融庁の報告書](https://www.fsa.go.jp/news/r6/singi/20241126.html)

## 今日できるのは、更新の確認

1. **OSを更新する。** iPhoneは「設定」→「一般」→「ソフトウェアアップデート」。Androidは「設定」→「システム」→「ソフトウェア アップデート」が目安です。項目名は機種によって異なります。 [Appleの更新手順](https://support.apple.com/ja-jp/118575) ／ [Googleの更新手順](https://support.google.com/android/answer/15728187?hl=ja)
2. **ブラウザとアプリも更新する。** 自動更新を確認し、古い端末はメーカーのセキュリティ更新が続いているかを見ます。買い替えは、更新の提供状況に合わせて判断します。
3. **ブラウザの警告を確認する。** 銀行や決済サイトで警告が出た場合は接続を続けず、公式アプリや正規の窓口へ。ニュースを口実に「緊急対策アプリ」を入れるよう求めるメールや広告でも、案内のリンクから開かず公式窓口で確認します。
4. **重要なアカウントにパスキーや多要素認証を使う。** これは普段の不正ログインを防ぐ対策です。サービス側が進める暗号方式の更新とは別に取り組めます。 [情報漏えい時代の「守る力」](/articles/202611-personal-data-leak-protection/)

企業が急いでいるのは、暗号方式を入れ替えるには時間がかかるからです。相手のシステムとの互換性を確かめ、長く使われる機器にも対応する必要があります。使う側は、こうした安全対策が届くよう、手元の端末やアプリを更新できる状態にしておきましょう。

※情報確認日：2026年12月9日。発表日は原則として発表元の現地日付です。サムネイルと図解は説明用のイラストです。
