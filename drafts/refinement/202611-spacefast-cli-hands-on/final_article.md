import Summary30 from "../../src/components/article/Summary30.astro";
import Note from "../../src/components/article/Note.astro";
import CopyablePrompt from "../../src/components/article/CopyablePrompt.astro";
import ActionButton from "../../src/components/article/kit/ActionButton.astro";
import Bridge from "../../src/components/article/kit/Bridge.astro";
import ExplainedFigure from "../../src/components/article/kit/ExplainedFigure.astro";
import FirstAction from "../../src/components/article/kit/FirstAction.astro";
import Section from "../../src/components/article/kit/Section.astro";
import Pair from "../../src/components/article/kit/Pair.astro";
import "../../src/styles/spacefast-guide.css";

<div class="spacefast-guide spacefast-experience">

<Bridge>

<Note>すまラボは2026年11月30日に、AutomatticのSpacefast<span class="spacefast-phrase">提携プログラム</span>への参加を<span class="spacefast-phrase">承認</span>されました。検証は報酬が発生する前に、すまラボの環境と無料プランで行いました。Spacefastへのリンクは通常の公式リンクです。</Note>

Spacefastは、作ったページをインターネットに<span class="spacefast-phrase">公開</span>し、あとから更新できるサービスです。Claude Codeに、<span class="spacefast-phrase">公開</span>するフォルダーと閲覧範囲を伝えます。操作にはCLI（コマンドを入力して使う道具）を使います。

<Summary30>
  <ol>
    <li data-summary-point="subject"><strong>できること</strong> HTMLの公開・更新・<span class="spacefast-phrase">切り戻し</span></li>
    <li data-summary-point="context"><strong>初回に人がすること</strong> ブラウザーで<span class="spacefast-phrase">サインイン</span>し、CLIに操作を許可します。</li>
    <li data-summary-point="audience"><strong>試した条件</strong> 無料プランで静的HTMLを<span class="spacefast-phrase">2ページ公開</span>。<span class="spacefast-phrase">Windows 11</span>と<span class="spacefast-phrase">sf 0.10.0</span>を使用。</li>
    <li data-summary-point="answer"><strong>公開後に見るところ</strong> <span class="spacefast-phrase">サインイン</span>せずに開き、ページの表示と通信を確かめます。</li>
  </ol>
</Summary30>

<p data-reader-scope="relevant">AIで作ったページを人に見せ、あとから更新したい人に向けた記録です。</p>
<p data-reader-scope="unaffected">今回の結果は静的HTMLでのものです。サーバー側で動くアプリは試していません。</p>

<FirstAction>

**公開したいHTMLフォルダーを用意したら、Claude Codeに公開先と閲覧範囲を伝えます。** [頼み方と手順へ](#spacefast-cli-steps)

</FirstAction>

</Bridge>

<Section variants={["stage"]} wide>

## Claude CodeからSpacefastに公開できる

手元のHTMLフォルダーをClaude Codeに渡し、Spacefastへの公開を頼めます。公開後はURLが分かり、更新するたびに版が残ります。今回使ったのは、運営中のYouTubeチャンネルの案内です。トップページと<span class="spacefast-phrase">プライバシー</span>案内の2ページを静的HTMLで公開しました。

**検証条件**は2026年11月30日、Windows 11、Spacefastの無料プランPersonal、CLIの<span class="spacefast-phrase"><code>sf</code> 0.10.0</span>です。導入とサインインを済ませてから計ると、公開コマンドは <strong class="spacefast-phrase">9.1秒</strong>。コマンドを始めてから、サインインなしで<span class="spacefast-phrase">HTTP 200</span>（正常な応答）を確認するまで <strong class="spacefast-phrase">約14秒</strong> でした。

初回は、CLIのインストールを始めてからページが開くまで<strong class="spacefast-phrase">17分19秒</strong>。うち約14分は、運営者がサインインして許可するのを待った時間です。公開、更新、前の版への切り戻しまで、カード登録なしの無料プランで行いました。

先に知っておくと進めやすいのは、Windowsで再公開が止まった場合の対処、閲覧計測の設定、英語の許可画面の読み方です。

</Section>

<Section variants={["stage"]} wide>

## Spacefastと無料プランの範囲

Spacefastは、WordPress.comを運営するAutomatticが、2026年11月9日に一般開放を発表したサイト・アプリの公開サービスです。ファイルを公開し、見せる相手や公開する版を管理できます。コマンドから操作できるため、今回はClaude Codeにファイルの公開と更新を任せました。冒頭の画像は公式サイトの画面です。[Automatticの発表](https://automattic.com/2026/11/09/meet-spacefast/)・[Spacefast公式サイト](https://spacefast.com/)

| プラン | 月額（税別） | サイト数 / 独自ドメイン数 |
| --- | --- | --- |
| Personal | $0（カード登録不要） | 20 / 20 |
| Go | $5 | 100 / 100 |
| Pro | $15 | 500 / 500 |

公式資料は2026年11月30日に確認しました。Personalには月1ドル分の利用枠があります。使い切ると新しいビルド（公開用ファイルの生成）やWorkers（サーバー側の処理）が止まります。公開済みのサイトの配信は続くと案内されています。[公式料金表](https://spacefast.com/pricing/)・[利用枠を使い切った場合](https://spacefast.com/docs/pricing/#at-the-limit)

公開範囲の設定、独自ドメインの接続、商用利用、版の履歴と切り戻しもPersonalの範囲です。運用メンバーを追加できるのはProからです。[公式料金表](https://spacefast.com/pricing/)・[版の履歴](https://spacefast.com/docs/versions/)

アカウントなしの公開は、作成時かファイルを変えて最後に公開した時点から、原則**33時間20分**で配信が止まります。停止から**7日以内**なら、管理用リンクからアカウントに引き取って復旧できます。期間を過ぎるとスペースは削除されます。今回はサインインして公開したため、匿名公開の期限は今回の2ページには適用されませんでした。[匿名公開の期限と引き取り](https://spacefast.com/docs/anonymous-and-claim/#the-clock)

[料金と使い方の詳しい説明（Spacefast入門）](/articles/202611-automattic-spacefast-chatgpt-claude/)

</Section>

<Section variants={["stage"]} wide id="spacefast-cli-steps">

## Claude Codeへの依頼文と、公開の手順

Claude Codeで公開したいHTMLフォルダーを開きます。**フォルダーには外に出すファイルだけを置きます。** 次の例は、今回の2ページと同じく、サインインなしで閲覧できる形で公開する場合です。

### Claude Codeへの依頼文の例

<CopyablePrompt label="はじめて公開する" prompt="このフォルダーのHTMLをSpacefastに公開してください。公開範囲はPublicで、サインインしていない人も開けるようにしてください。初回のサインインと許可が必要になったら案内し、公開が済んだらURLを教えてください。" />

### 初回の準備から公開先を確認するまで

端末で使う`sf`は、SpacefastのCLIのコマンド名です。Claude Codeに任せる場合も、初回のサインインとCLIへの許可は本人が行います。

<Pair practice>

1. **CLIを入れる。** `npm install -g spacefast`を使います。npmでの導入には<span class="spacefast-phrase">Node.js 22.19以上</span>が必要です。今回の導入は1分5秒でした。[CLIの導入方法](https://spacefast.com/docs/cli/#install)
2. **サインインの準備をする。** <span class="spacefast-phrase"><code>sf login --no-open</code></span>で確認用リンクとコードが出ます。ブラウザーでリンクを開き、端末と同じコードか確認して「Continue」で進みます。[ログインコマンドの公式リファレンス](https://spacefast.com/docs/cli/login/#flags)
3. **ブラウザーでサインインする。** 今回の表示ではメール、WordPress.com、Google、Xから選べました。
4. **操作を許可する。** 確認用の画面に戻り、「Continue」から許可画面に進みます。対象チームと権限を読み、許可する場合は「Allow」を押します。今回は途中の「Continue」をClaude Codeが押し、<span class="spacefast-phrase">サインイン</span>と「Allow」は運営者が操作しました。Claude Codeにブラウザー操作を任せられない場合は、「Continue」も自分で押します。
5. **HTMLフォルダーを公開する。** 一度の`sf publish`で、今回の2ページが公開されました。端末側で完了するまで9.1秒でした。
6. **公開されたURLを開く。** シークレットウィンドウなど、<span class="spacefast-phrase">サインイン</span>していない状態で開き、予定どおり閲覧できるかを確かめます。

次は今回使った新規公開のコマンド例です。`.`は今開いているフォルダーです。例のサイト名と表示名は置き換えています。新しいサイトを作るときは、`--access`を省くとチームの既定が使われるため、意図する公開範囲を指定します。[公開コマンドとオプションの公式案内](https://spacefast.com/docs/cli/publish/#space-metadata-flags)

```bash
sf publish . --slug example-site --name "案内ページ" --access public --no-open
```

<ExplainedFigure slot="figure" src="/images/articles/202611-spacefast-cli-hands-on/signin.webp" alt="英語版のSpacefastサインイン画面。メールの欄とWordPress.com、Google、Xの選択肢がある。" caption="実際に出たサインイン画面。メール、WordPress.com、Google、Xから選べました。" width={800} height={600} portrait={false} />

</Pair>

<ExplainedFigure src="/images/articles/202611-spacefast-cli-hands-on/published.webp" alt="Spacefastの公開サイト概要でLiveとPublicが表示されている。" caption="2ページを公開したサイトの概要画面。Publicが設定されています。識別情報は伏せています。" width={800} height={499} portrait={false} />

管理画面の「Share」で公開範囲と、検索エンジンへの登録設定を確認します。今回のサイトはPublicで、検索エンジンへの登録もオンでした。検索結果に出したくない場合は、このスイッチをオフにしてからURLを共有します。閲覧できる相手を絞りたい場合は、公開範囲も変更します。[公開範囲の公式案内](https://spacefast.com/docs/share/)・[検索登録の公式仕様（noindex）](https://spacefast.com/docs/platforms/api/reference/spaces/updatespace/)

**スマホでも開いて確認します。** 今回はPC上でAndroidスマホとして表示させた自動操作で確認画面が出ました。同日のEdge（幅375px）ではページが開きました。運営者の報告では、手元のスマホ1台でも、確認画面を挟まずに2ページが開きました。確認画面が出る条件は未確認です。

</Section>

<Section variants={["stage"]} wide>

## 1行直す、前の版に戻す、直した版を出し直す

スマホ幅のプライバシー案内では、元のHTMLにあった長いリンク文字が横にはみ出しました。リンクの表示名を短い説明に直して再公開し、幅375pxでも収まることを確認しました。

### Claude Codeへの依頼文の例

<CopyablePrompt label="修正して再公開する" prompt="（直したい内容を書く）を修正し、同じSpacefastのサイトに再公開してください。公開ページに修正が反映されたかも確かめてください。" />

<CopyablePrompt label="前の版に戻す" prompt="Spacefastの版の履歴で修正前の版を確認し、その版を公開中に戻してください。公開ページが元の内容に戻ったかも確かめてください。" />

| 操作 | コマンド完了まで | 公開ページで反映を確認するまで |
| --- | --- | --- |
| HTMLを1行直して再公開 | 8.3秒 | 9.0秒 |
| 修正前の版に戻す | 5.1秒 | 5.7秒 |
| 修正後の版を再び公開 | 5.5秒 | 6.2秒 |

時間はそれぞれのコマンド開始から数えています。今回の操作では、初回のv1、修正したv2、切り戻したv3、再び修正後を出したv4の4つが履歴に残りました。どの版が公開中なのかは、管理画面のVersionsで確認できました。[版の切り替えの公式案内](https://spacefast.com/docs/versions/#promote-and-roll-back)

</Section>

<Section variants={["extra"]} wide>

## 同じ2ページをGitHub Pages・Googleサイトでも試した

| 試した場所 | 今回の結果 | 作業中に起きたこと |
| --- | --- | --- |
| GitHub Pages | 公開まで進まなかった | 運営者のログインの二段階認証で止まった |
| Googleサイト | 公開できた | 編集欄の入力がずれたため、HTMLをページに埋め込む方式に切り替えた |
| Spacefast | 公開できた | HTMLフォルダーを直接公開。2回目の公開時にWindowsでエラーが出た |

今回は同じ2ページを同じ日に試しました。GitHub Pagesはサインインの段階で止まったため、公開にかかる時間は測れていません。Googleサイトでは、サービスのページ枠の中にHTMLを表示しました。[GitHub入門](/articles/github-ai-guide/)・[Googleサイトの埋め込み手順](https://support.google.com/sites/answer/90569?hl=ja)

</Section>

<Section variants={["extra"]} wide>

## 知っておくこと① Windowsで再公開が止まったら

CLIが初回に作った設定ファイルを、2回目の公開で読めず、`global_config_invalid`が出ました。エラー文は、一部の利用者に書き込みが可能なファイル権限を指摘していました。エラー画面の案内に沿ってその設定ファイルを別名で退避し、コマンドの`--team`で公開先を指定すると、再公開できました。

Windows 11と<span class="spacefast-phrase"><code>sf</code> 0.10.0</span>を組み合わせた、今回の環境での結果です。最初にCLIが作った設定ファイルが次回に拒否された原因は、切り分けていません。

</Section>

<Section variants={["extra"]} wide id="spacefast-injected-analytics">

## 知っておくこと② 閲覧計測を止める設定

2026年11月30日の無料プランで、公開した静的HTMLに `sdk.js` が足されました。`sdk.js` が `t.js` を読み、1ページにつき1回、`e.spacefast.net` に閲覧を送信しました。内容はページのパスとタイトル、参照元、画面サイズ、言語、タイムゾーンです。確認範囲では、訪問者を識別する番号とクッキーは見つかりませんでした。

公式の「Traffic stats」は、配信サーバー側で数える統計の説明です。今回のブラウザーからの送信と、管理画面の統計値との関係は未確認です。[公式の統計説明](https://spacefast.com/docs/stats/#where-the-numbers-come-from)

### `sf.jsonc`に設定を入れて再公開する

Spacefastによる差し込みを止める場合は、次の設定を入れて再公開します。この例では公開フォルダーの `sf.jsonc` を使います。[公式の設定表](https://spacefast.com/docs/config-file/#superpowers)

```jsonc
{ "superpowers": { "disable_all_injection": true } }
```

`spacefast.config.ts` がある場合はそちらが優先されます。設定ファイルに `version: 1` があると `superpowers` はエラーになるので、使っている形式を先に確認してください。[設定ファイルの優先順位](https://spacefast.com/docs/config-file/#file-names-and-discovery-order)・[設定形式の制約](https://spacefast.com/docs/config-file/#the-strict-v1-shape)

<CopyablePrompt label="閲覧計測を止めて確認する" prompt="Spacefastが読み込む設定ファイルを確認し、既存の設定を保ったまま superpowers.disable_all_injection を true にして、同じサイトに再公開してください。再公開後は本番URLを開き、sdk.js の読み込みと e.spacefast.net への送信がなくなったかを確認してください。" />

v5〜v7は設定を試したプレビュー版で、v8で設定を本番に反映しました。プレビュー用URLでは設定を入れる前から計測送信がなかったので、**停止を確かめるときは本番URLを開きます。** 次の表は、本番の2ページを保存情報が空のEdge（1280×800px）で各1回開いた結果です。

| 確認したこと | 設定前（本番v4） | 設定後（本番v8） |
| --- | --- | --- |
| HTMLの `sdk.js` 読み込み | あり | なし |
| `t.js`の読み込み | あり | なし |
| `e.spacefast.net`への送信 | 2回（各ページ1回） | 0回 |
| 自動で付いた共有用画像・アイコンの設定 | あり | なし |
| アップロードしたHTMLとの比較 | 差し込みあり | 差分なし |

止めると、Spacefastが自動で付けたSNS向けプレビュー画像の設定も外れます。公開後は、プライバシー案内と実際の通信、SNS共有用の設定を照合してください。

`superpowers.enabled: false`を試した1回のプレビューでは `sdk.js` が残りました。本番での効果と、管理画面の「Page enhancements」スイッチの効果は未確認です。

</Section>

<Section variants={["extra"]} wide>

## 知っておくこと③ 英語の許可画面の読み方

今回の画面は英語で、運営者は許可画面の内容を日本語で説明してもらってから操作しました。サインインと、端末からの操作を許可する画面は別に出ました。後者で確認した項目は次のとおりです。

<Pair practice>

| 英語の表示 | 今回の画面で読む箇所 |
| --- | --- |
| Check that your terminal shows this code | 端末に出たコードと一致するか確かめる |
| Agent access | サイトの作成・公開、ドメイン管理のほか、メンバーの招待、利用状況や一部が伏せられた支払い方法の閲覧なども含まれる |
| Customize Access / Choose Teams | 不要な権限を外し、対象チームを絞る |
| Allow / Deny | 許可する／拒否する |
| Stays connected for 30 days, or until it goes 7 days unused | 接続期間は30日。7日間使用しない場合も接続が切れる旨の案内 |

サイトの削除には別途確認を求めると、今回の許可画面には書かれていました。許可を押す前に見るのは、確認コード、対象チーム、CLIに与える権限です。[Spacefastの認証と許可の案内](https://spacefast.com/docs/authentication/)

<ExplainedFigure slot="figure" src="/images/articles/202611-spacefast-cli-hands-on/allow-cli.webp" alt="Spacefast CLIへの許可を求める英語の画面。権限欄とAllow・Denyのボタンがある。" caption="運営者が確認したCLIの許可画面。コード、アカウント、対象チームは伏せています。" width={800} height={711} portrait={false} />

</Pair>

</Section>

<Section variants={["checklist"]} wide>

## Spacefastで公開するときに確かめること

準備が済んだ静的HTML2ページは、約14秒で公開先から開けました。1行の更新や切り戻しも数秒で反映しました。初回のサインインや英語の許可画面での確認には、人が操作する時間がかかりました。

AIに作らせたファイルを人に見せたい人や、前の版に戻せる公開先を探している人には、今回の手順が当てはまります。日本語の案内や管理画面だけでの操作が必要な人は、使う予定の画面を事前に確認してください。

- **公開前**　公開するフォルダーと、CLIに与える権限を確認する。
- **公開直後**　サインインしていない状態で開き、表示と通信を確かめる。
- **設定変更後**　プライバシー案内の内容を配信されたHTMLや通信と照合する。SNS共有用の設定も確認する。

今回の実測範囲は、サインインした無料プランでの静的HTML2ページです。サーバー上で動くアプリ、独自ドメイン、有料プランと日本発行カード、Drop.fastでの公開と引き取りは試していません。設定後のStats表示と、同意の状態を変えた場合の計測も未確認です。

[料金と使い方の詳しい説明（Spacefast入門）](/articles/202611-automattic-spacefast-chatgpt-claude/)

<ActionButton href="#spacefast-cli-steps" label="公開の手順に戻る" />

</Section>

</div>
