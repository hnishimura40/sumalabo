# AIエージェントに返金まで任せる？ 注文履歴の確認と何が違うのか

<Summary30>
<ul>
<li data-summary-point="subject">AIエージェントは、指示を受けて注文履歴などを調べ、許された範囲で返金などの操作まで行う仕組みです。</li>
<li data-summary-point="context">AWS（企業などがインターネット経由でシステムを動かすためのサービス）で、AIの操作が社内ルールに合うかを実行前に確かめる機能などが発表されました。</li>
<li data-summary-point="audience">問い合わせ対応で、AIに回答の下書きから実際の処理まで任せるか考えている人に関係します。</li>
<li data-summary-point="answer">注文履歴の確認と返金は別々に許可し、返金を任せるなら実行できる条件と後から確認する記録を先に決めます。</li>
</ul>
</Summary30>

## 注文を調べるときと、代金を返すとき

通販の窓口に「荷物が届かない」と連絡があったとします。注文管理システムにつないだAIエージェントは、閲覧を許された注文の購入日や配送状況を調べ、担当者に渡せます。担当者はその情報をもとに、お客さんへの返信を考えられます。

返金を任せるには、返金システムにもつなぎ、処理を実行する許可を与えます。そのうえで、未返金であることなど、会社が決めた条件を満たす場合に返金処理を実行できます。

## 問い合わせ対応をどこまで任せるか

<p data-reader-scope="relevant">通販の問い合わせ窓口などで、AIに社内の注文情報を見せたり、返金処理を任せたりする予定がある人には、今回の発表が判断材料になります。まず注文履歴の確認から試すか、条件を決めて返金まで任せるかを考える場面です。</p>

<p data-reader-scope="unaffected">普段はチャットで質問したり文章を下書きしたりするだけで、AIを注文管理のシステムにつなぐ予定がなければ、今回の発表を受けて今の使い方を変える必要はほとんどありません。</p>

## AWSが12月1日に発表した3つの仕組み

AWS re:Invent 2026（AWSが新しい機能や使い方を紹介した2026年の催し）は、11月30日から12月4日まで米国ラスベガスで開かれました。 [AWSの開催案内](https://aws.amazon.com/events/reinvent/faqs/)

AWSは12月1日、AIエージェントの操作に関わる次の機能を発表しました。

- **AWS IAM for agents**（操作を求めたAIエージェントを見分けて記録する仕組み）。 [AWS IAM for agentsの発表](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/)
- **AWS Greenlight**（対応する環境で、人が承認したルールに操作が合うかを実行前に確かめる仕組み）。返金はAWSが機能説明に使った例です。 [AWS Greenlightの発表](https://aws.amazon.com/jp/about-aws/whats-new/2026/12/aws-greenlight-preview/)
- **AWS Assurance**（AWS上の対象システムを継続して調べ、点検に使う証拠を集める仕組み）。 [AWS Assuranceの発表](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-assurance-ga/)

AWS Assuranceが集める証拠は、監査（決められた基準や手順が守られているかを記録などで確かめること）に使えます。 [AWS Assuranceの機能説明](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-assurance-ga/)

IDC（ITの製品や市場を調べる調査会社）は12月2日の分析で、AIにどの情報を見せるか、誰の権限で操作するか、どんな制限をかけるか、操作の内容をどう記録するかの4点に注目しました。 [IDCの12月2日の分析](https://www.idc.com/resource-center/blog/idc-aws-reinvent-day-2-governance-at-the-center-of-its-agent-story/)

モデル性能（AIが質問に答えたり、指示を処理したりする力）と操作の管理が、それぞれ業務の成果にどれほど影響するかを、同じ条件で比べた結果は公表資料で確認できませんでした。返金の例でも、誤返金がどれだけ減るかは確認できていません。 [IDCの分析](https://www.idc.com/resource-center/blog/idc-aws-reinvent-day-2-governance-at-the-center-of-its-agent-story/)・[AWSの返金例](https://aws.amazon.com/jp/about-aws/whats-new/2026/12/aws-greenlight-preview/)

## 返金済みか分からないときは担当者へ

**ひまり**「同じ注文で二度問い合わせが来たら、AIが二度とも返金しない？」

**らぼまる**「返金する前に、注文番号で過去の処理を調べる手順を入れておけるよ。返金済みか確認できないときは、担当者に回すんだ」

AWS Assuranceが集めるのは、対象システムを点検するための証拠です。個々の返金が完了したかは、自社の決済記録で確かめます。再び問い合わせが来たときに、注文番号からその記録を引けると、担当者は処理結果をたどれます。 [AWS Assuranceが集める証拠の説明](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-assurance-ga/)

## 東京・大阪で使える機能は発表時点で異なる

提供条件はリージョン（AWSの設備が置かれ、サービスが提供される地域）ごとに異なります。プレビュー（正式提供に先立ち、示された条件で試せる段階）と、一般提供（対象地域や利用条件のもとで正式に使える段階）があります。

- **AWS IAM for agents**の識別機能はプレビューです。対応する環境では東京と大阪で試せます。 [AWSの提供条件](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/)・[AWSの地域一覧](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html)
- **AWS Greenlight**は、米国・欧州・豪州の計7リージョンでプレビューが始まりました。発表時点で東京と大阪は対象外です。 [AWSの提供地域](https://aws.amazon.com/jp/about-aws/whats-new/2026/12/aws-greenlight-preview/)
- **AWS Assurance**は東京で一般提供が始まりました。発表時点で大阪は対象外です。料金は、点検の処理量と証拠の保存量に応じてかかります。 [AWSの提供地域](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-assurance-ga/)・[AWSの料金表](https://aws.amazon.com/assurance/pricing/)

## 返金を任せる前に、自社の記録で確かめること

返金まで任せるなら、実行前に返金済みかを確認できるか、実行後に注文番号・金額・処理結果を自社の記録からたどれるかを確かめます。返金済みか確認できない注文は、担当者が判断するようにしておきます。

実行前に確認できる操作と、点検の対象になるシステムは、それぞれの機能説明で確認できます。 [AWS Greenlightの機能説明](https://aws.amazon.com/jp/about-aws/whats-new/2026/12/aws-greenlight-preview/)・[AWS Assuranceの対象と機能](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-assurance-ga/)

2026年12月8日時点の公表資料を基に作成。
