# Research Pass｜AIエージェントにどこまで仕事を任せられるか

- 成果物 `drafts/refinement/202612-ai-idc-aws/research_report.md`
- 確認日 2026年12月8日（日本時間）
- 調査の起点 ITmedia エンタープライズ、2026年12月7日7時公開（日本時間）。記事が参照するIDCの公式ブログと、AWSの機能別発表を照合した。 [ITmediaの採用記事](https://www.itmedia.co.jp/enterprise/articles/2612/04/news083.html)
- 主な一次資料 IDCアナリストによる現地分析（2026年12月2日、3日）、AWS re:Invent公式FAQ、AWSの機能別発表（2026年12月1日）。 [IDCの12月2日分析](https://www.idc.com/resource-center/blog/idc-aws-reinvent-day-2-governance-at-the-center-of-its-agent-story/)・[IDCの12月3日分析](https://www.idc.com/resource-center/blog/idc-at-reinvent-aws-wants-agents-to-show-value/)・[AWS re:Invent公式FAQ](https://aws.amazon.com/events/reinvent/faqs/)

## facts｜一次資料で確認した事実

AWS re:Invent 2026は11月30日から12月4日まで米国ラスベガスで開催された。IDCは12月2日の分析で、その週の執筆時点までにAWSが製品機能を63件発表したと記載した。63件は会期途中の発表件数として扱う。 [AWS re:Invent公式FAQ（公開日記載なし）](https://aws.amazon.com/events/reinvent/faqs/)・[IDCの12月2日分析](https://www.idc.com/resource-center/blog/idc-aws-reinvent-day-2-governance-at-the-center-of-its-agent-story/)

IDCのJebin George氏が取り上げた5項目は、AWSの個別発表でも確認できた。提供段階とリージョンは機能ごとに異なる。リージョンはAWSの設備が置かれる地域を指す。

| 機能 | AWSが公表した機能と提供条件 | 一次資料・公開日 |
|---|---|---|
| Amazon Bedrock Gateway | 利用者やグループごとに使えるモデルと支出上限を設定し、呼び出し元・モデル・費用を記録できる。対象顧客を限定した申込制プレビュー。日本のアカウントの参加条件と東京・大阪での提供は未確認。 | [AWS発表、2026年12月1日](https://aws.amazon.com/jp/about-aws/whats-new/2026/12/amazon-bedrock-gateway-smart-routing-gated-preview/) |
| AWS IAM for agentsの識別機能 | 対応する実行基盤で、エージェントを個別に識別し、どのエージェントが操作したかを記録できる。プレビュー。発表は商用リージョンを対象とし、東京・大阪も商用リージョンに含まれる。 | [AWS発表、2026年12月1日](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/)・[AWSリージョン一覧（公開日記載なし）](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html) |
| AWS Continuum for agents | AWS、Microsoft Azure、Google Cloud上で動くエージェントを見つけ、想定した業務を超えるアクセス権を検出する機能。申込制プレビューは米国2リージョンと欧州2リージョン。東京・大阪は対象外。 | [AWS発表、2026年12月1日](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-continuum-for-agents-gated-preview/) |
| AWS Assurance | AWS上の対象リソースを継続的に調べ、監査に使う証拠を集める。Amazon Bedrock AgentCoreで作ったエージェントも対象。一般提供で、東京は対象、大阪は対象外。料金は評価処理量と証拠の保存量に応じる。 | [AWS発表、2026年12月1日](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-assurance-ga/)・[公式料金表（公開日記載なし）](https://aws.amazon.com/assurance/pricing/) |
| AWS Greenlight | 業務手順などからルール案を作り、抜けや矛盾を検出する。人が承認したルールをエージェントの外側で適用し、対応する操作の実行前に確認する。米国・欧州・豪州の計7リージョンでプレビュー。東京・大阪は対象外。 | [AWS発表、2026年12月1日](https://aws.amazon.com/jp/about-aws/whats-new/2026/12/aws-greenlight-preview/) |

補足となる別の発表に **AWS Context** がある。社内用語の意味、数値の計算方法、適用する業務ルールを、エージェントが参照できる形にまとめる仕組み。一般提供は米国の北バージニア、オレゴンと、欧州のアイルランド。東京・大阪は対象外。対象となるAWSのデータ・分析サービスでは、この情報の作成・保存に追加料金がかからない。エージェントのフィードバックから学ぶ機能など、一部機能はプレビュー。 [AWS Contextの公式発表、2026年12月1日](https://aws.amazon.com/jp/about-aws/whats-new/2026/12/aws-context-is-now-generally-available/)

## claims｜アナリストの見解・当事者の報告

- **IDCの中心的な見解。** Ashish Nadkarni氏は、企業向けエージェントの次の商戦では、半導体よりもガバナンスが差をつけると予測した。Sarah Lee氏は、参照できる範囲、どの権限で動くか、守らせる制限、実行記録の4点を挙げた。Min Kim氏は、各社が責任の所在や承認権限まで見直せるかを導入時の論点にした。いずれも発表に対する分析で、モデルを比較して業務成果の差を測った結果は示されていない。 [IDCの12月2日分析](https://www.idc.com/resource-center/blog/idc-aws-reinvent-day-2-governance-at-the-center-of-its-agent-story/)
- **公共部門での人の承認。** Ruthbea Yesner氏は、IDCの調査に触れ、人によるレビューが公共部門のエージェントの自動化効果を弱めていると述べた。制限が守られると機関側が確認できる場合には、人が例外対応に集中できるという見立て。発言はIDCの原文で確認した。 [IDCの12月2日分析](https://www.idc.com/resource-center/blog/idc-aws-reinvent-day-2-governance-at-the-center-of-its-agent-story/)
- **BBVAの初期テスト。** Amazonの公式発表に掲載されたBBVA担当者の説明では、融資申込者の債務不履行リスクを評価する作業で、回答の正答率は生データのみで54％、AWS Contextを使った初期テストで89％、修正を反映した後は最大97％だった。2026年12月1日公表の個別事例。IDCの要約では54％から97％とされているため、数値を使う場合は当事者発言にある中間値と「最大」の条件を残す。 [AmazonによるBBVA担当者の発言掲載、2026年12月1日](https://www.aboutamazon.com/news/aws/aws-context-launches-free-context-graph-creation)・[IDCの12月2日分析](https://www.idc.com/resource-center/blog/idc-aws-reinvent-day-2-governance-at-the-center-of-its-agent-story/)

## uncertain｜未確認事項と適用範囲

- **成果を左右する要因の比較。** モデルの性能、権限設計、データ整備などの寄与を同じ条件で測定した比較は、今回確認した資料に見当たらない。権限管理や実行記録をIDCが重視したことと、それらの機能で企業の成果が実際に改善したかは、証拠の水準が異なる。 [IDCの12月2日分析](https://www.idc.com/resource-center/blog/idc-aws-reinvent-day-2-governance-at-the-center-of-its-agent-story/)
- **公共部門の調査と日本での実績。** Yesner氏が言及した調査の原票、対象国、標本、レビューにかかった時間は未確認。日本の自治体での利用実績や効果を示す根拠も得られていない。 [IDCの12月2日分析](https://www.idc.com/resource-center/blog/idc-aws-reinvent-day-2-governance-at-the-center-of-its-agent-story/)
- **BBVAの評価条件。** 試験実施日、実施国、件数、採点方法、使用モデルと版、各段階でモデルを固定したか、実際の融資判断への適用は未確認。BBVAの事業展開国数から試験国は特定できない。数値は当事者が公表した初期テストに限られ、独立したモデルベンチマークや日本の金融機関での効果を示す資料は確認できていない。 [AmazonのBBVA事例](https://www.aboutamazon.com/news/aws/aws-context-launches-free-context-graph-creation)
- **Gatewayの提供と価格。** 一般提供時期、東京・大阪での提供、日本の顧客がプレビューに参加できる条件、正式料金は未確認。AWSが同時発表したスマートルーティングの費用削減値は、同じモデル系列で最上位モデルを常用した場合との初期比較。評価対象・測定期間・モデル版の詳細と、日本の利用環境での再現性は未確認。 [AWSのGateway・スマートルーティング発表](https://aws.amazon.com/jp/about-aws/whats-new/2026/12/amazon-bedrock-gateway-smart-routing-gated-preview/)
- **アプリ順位と話題の広がり。** 採用情報の「12」は2026年12月7日19時30分UTCの観測で、ITmedia AI+のRSS内の掲載位置を示す。アプリストアの順位やモデルの性能順位は該当なし。採用情報の観測元は1媒体で、複数媒体での話題化は未確認。IDCとAWSの資料は発言・発表の裏付けに使用した。

## 記事化に引き継ぐ根拠

読者の問いは「AIに仕事を任せるとき、どこまで操作を許し、後から何を確かめられるか」。IDCが挙げた4つの観点のうち、誰の権限で動くかはIAM、操作前にどのルールを確かめるかはGreenlight、監査の証拠をどう集めるかはAssuranceで具体化できる。たとえば問い合わせ対応では、注文履歴を読む作業と実際に返金する操作で必要な権限が異なる。返金はAWSが機能説明に使った例で、導入実績は未確認。 [IDCの12月2日分析](https://www.idc.com/resource-center/blog/idc-aws-reinvent-day-2-governance-at-the-center-of-its-agent-story/)・[AWS Greenlightの公式発表](https://aws.amazon.com/jp/about-aws/whats-new/2026/12/aws-greenlight-preview/)

国内で業務用エージェントを検討する読者には、判断材料として東京で一般提供されたAssuranceと、国内リージョンが対象外のGreenlightを示せる。採用情報のモデル発表という分類は調査の起点にとどめる。資料が共通して裏付ける主題は、企業がAIエージェントに任せる仕事の範囲をどう決め、操作の記録をどう確認するかというIDCの分析。 [IDCの12月2日分析](https://www.idc.com/resource-center/blog/idc-aws-reinvent-day-2-governance-at-the-center-of-its-agent-story/)・[AWS Assuranceの公式発表](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-assurance-ga/)・[AWS Greenlightの公式発表](https://aws.amazon.com/jp/about-aws/whats-new/2026/12/aws-greenlight-preview/)
