import type { ServiceGuide } from './types';
import { duetEditNote, claude56Url, claudeHolidayNote, claudeHolidayUrl, claudeFilesUrl, claudeAppleWatchUrl, claudeSheetsUrl, claudeBoardUrl, claudeArtifactsUrl, claudeQuickWriteUrl, claudeSpeechUrl, claudeVoiceUrl, claudeTranslationUrl, claudeDuetAccess, claudeDuetReleaseUrl, claudeDuetUrl, claudeSonnetTransitionNote, claudeSonnetTransitionUrl } from '../ai-featured-guide';

const plans = ['Anthropicの公式プラン比較', 'https://claude.com/ja/pricing'] as const;
const cowork = ['Claudeでタスクを委任する', 'https://claude.com/product/cowork'] as const;
const code = ['Claude Codeの公式ドキュメント', 'https://code.claude.com/docs/en/overview'] as const;

export default {
  headline: '長い資料を読み、文章・スライド・コードを仕上げる',
  summary: '複数の資料から根拠を拾い、文章を推敲して、後から編集できる成果物にするのが選びどころです。チャット、スライドやデザインの編集面、タスクを任せる入口は、作りたいものに合わせて選べます。',
  fit: '資料の根拠を追いながら、報告書やプレゼンを何度か手直しして仕上げたい人。',
  free: '標準モデルはSonnet 5.6です。文章・Web検索・ファイル作成に加え、SheetsとWhiteboardsも無料プランに順次提供されています。無料のホワイトボードは本人だけが閲覧でき、共有はできません。',
  upgrade: 'Opus 5.6を使いたい、長い資料で上限に繰り返し届く、ファイルを扱う仕事を委任する、Claude Codeでリポジトリを編集する、といった使い方が増えたときにProから確認。',
  conversation: {
    question: '報告書の赤入れと、同じ内容のスライド作成はどこから始めよう？',
    answer: 'チャットに元資料を渡して、根拠と要点を固めよう。スライドでは修正したいページや要素を指定する。最後に、元資料の数値とスライドを見比べてね。',
  },
  features: [
    { name: 'チャットで資料を読み、編集できるファイルにする', access: 'Claudeのチャットとファイル作成', description: '文書の要点や矛盾点を整理し、文書、表、スライドなどのファイルにまとめられます。前処理として資料の版をそろえ、ページや見出し単位で根拠を求めると確認しやすくなります。ファイルを出力したら、使うアプリで開いて確認します。', example: [['folder', '手順書を2冊用意'], ['research', '違いと出典を抽出'], ['note', '解説書にまとめる']], sources: [plans, ['編集できるファイルの種類', claudeFilesUrl]] },
    { name: 'Artifacts・Docs・Slidesで作りながら修正する', access: 'チャット横のArtifacts、対象のDocs・Slides', description: 'Artifactsでは下書きやインタラクティブな成果物をチャットと並べて見られます。文書やスライドは作業面を開いて、文章や該当スライドを指示しながら修正します。使える機能と書き出し方法はプランや入口で違います。', example: [['slides', '元のスライド'], ['edit', '結論と図だけ修正'], ['research', '編集できるか確認']], sources: [plans] },
    { name: 'Sheetsで集計し、Whiteboardsで考えを整理する', access: 'Freeを含む全プランに順次提供', description: 'Sheetsでは表を編集し、Excel形式やCSVで書き出せます。Whiteboardsはアイデアの関係を並べて考える場所です。無料のボードをそのまま相手に共有することはできません。', example: [['sheet', '見積もりを集計'], ['index', '金額を比較'], ['share', '説明相手を整理']], sources: [['表の編集と書き出し', claudeSheetsUrl], ['ボードの共有条件', claudeBoardUrl], ['Artifactsの対象プラン', claudeArtifactsUrl]] },
    { name: 'Claude Designとダッシュボードで見せ方を詰める', access: '対象のClaude Design・ダッシュボード', description: 'レイアウトの案や画面の試作をキャンバスで確認し、指示で構成を変えられます。データを見せるなら、チャットのファイル出力、Artifactsの可視化、対象のダッシュボードを使い分けます。過去の画面にある設定や機能名は現在の表示と異なることがあります。', example: [['sheet', '見積もりを用意'], ['desktop', '比較画面を試作'], ['phone', 'スマホで確認']], sources: [['Claude Designの公式紹介', 'https://claude.com/product/design'], plans] },
    { name: 'タスクの委任とClaude Codeを使い分ける', access: 'Claudeのタスク委任・Claude Code', description: '資料の取りまとめやフォルダーを使う事務作業は委任の入口から。Anthropicは従来Coworkと呼んでいた作業機能をClaudeに統合しています。既存のコードを読み、ファイル変更やテストまで進める仕事にはClaude Codeが向きます。Pro・Max・Ultra・Teamでは、スマホのクラウドセッションにも声で指示できます（ベータ）。権限や計画の承認は画面で行います。' + claudeSonnetTransitionNote + ' 既存のチャットは残ります。一部のチャットや予約タスクは自動で切り替わらないため、使い続けるものはモデルを確認してください。Claude Codeで以前の作業を再開する場合は、/model で利用できるモデルを選び直せます。', example: [['folder', '対象を限定'], ['terminal', 'コードを修正'], ['list', 'テスト結果を確認']], sources: [cowork, code, ['Claude Codeの音声通話', claudeVoiceUrl], ['AnthropicのSonnet 4.6切り替え案内', claudeSonnetTransitionUrl]] },
    { name: 'Claude Duetに先回りの仕事を任せる', access: '別アプリのClaude Duet・日本の対象有料契約', description: claudeDuetAccess + ' DuetにもOpus 5.6とSonnet 5.6を順次提供。利用できるモデルはアプリで確認してください。', example: [['lock', '連携を許可'], ['calendar', '予定とメールを確認'], ['list', '会議の論点を整理']], sources: [['Duetへのモデル追加', claude56Url], ['Claude Duetの正式提供', claudeDuetReleaseUrl], ['Claude Duetの利用条件', claudeDuetUrl]] },
    { name: '開いた資料をDuetと話しながら直す', access: 'Pro・Max・Ultra・Teamのベータ版。変更は共有先にも即時反映', description: duetEditNote + ' Web・Claude Desktop・最新版のDuet（Mac、iPhone、iPad、Android）が対象です。ホワイトボードはページを離れると前の版に戻せません。マイクの近くにいる人の声でも操作できるので、周囲の会話に注意してください。処理中の変更を止めるには「Stop」を選びます。ミュートや通話終了だけでは止まりません。組織の契約条件や暗号鍵の管理方法によっては対象外です。', example: [['slides', '発表の練習'], ['mic', '声で修正を依頼'], ['edit', '見出しを確認']], sources: [['音声編集の条件と取り消し方', claudeDuetUrl]] },
    { name: '3D Buildsで立体モデルを作る', access: 'Pro・Max・UltraのArtifacts（ベータ）', description: '作りたい物の形を説明し、寸法や形状を調整して3Dプリント用に書き出せます。', example: [['cube', 'ペン立てを作成'], ['edit', '穴の径を変更'], ['research', '太さと照合']], sources: [['3D Buildsを使えるプラン', claudeArtifactsUrl]] },
    { name: 'パソコンの音声入力とスマホの対面翻訳を使い分ける', access: 'Quick writeはFreeから。対面翻訳はPro・Max・Ultra。いずれもベータ版', description: 'Quick writeをClaude Desktopで有効にすると、他のアプリでもショートカットを押しながら声で入力できます。パスワード欄やターミナルでは使えません。対面翻訳ではiPhoneかAndroidを1台使い、2人の会話を交互に訳して読み上げます。日本語を含む英語以外の音声会話はベータ版です。', example: [['chat', '翻訳と記録を説明'], ['mic', '出発時刻を質問'], ['phone', '数字を画面で確認']], sources: [['音声機能と対象プラン', claudeSpeechUrl], ['Quick writeの利用条件', claudeQuickWriteUrl], ['音声会話の対応言語', claudeVoiceUrl], ['対面翻訳の使い方', claudeTranslationUrl]] },
    { name: 'スマホから相談し、必要なアプリだけつなぐ', access: 'Claudeモバイル・Apple Watch・対応する連携先', description: '外出中の調べものや音声相談に使えます。Apple Watchの音声会話はFreeから使え、watchOS 26以降と、最新のClaude for iOSを入れたペアリング済みiPhoneが必要です。音声で資料作成などのタスクを頼めるのは個人向けではPro・Max・Ultraで、Apple Watchからは依頼できません。マイク、メール、カレンダーの権限は必要なものだけ設定します。', example: [['calendar', '会議の予定'], ['list', '確認事項を整理'], ['mail', '送信前に読み返す']], sources: [plans, ['Apple Watchの利用条件', claudeAppleWatchUrl], ['Claudeのコネクター一覧', 'https://claude.com/connectors']] },
  ],
  plans: [
    { name: 'Free', price: '$0', use: 'Sonnet 5.6で文書や表の作成、音声入力を利用枠内で試す。' },
    { name: 'Pro', price: '$20 / 月', use: 'Opus 5.6を選び、Claude Codeや日本請求でのClaude Duetを使う。' },
    { name: 'Max', price: '$100から / 月', use: 'Claudeを日常的に多く使い、Proより大きな枠が必要な場合。' },
    { name: 'Ultra', price: '$200 / 月', use: '長い作業が多く、5時間枠や週次枠、認証条件の違いを検討する場合。' },
  ],
  pricingNote: '公式の米ドル表示で税別。Proには年$200の一括払いもあります。使用量はモデル・会話の長さ・添付の大きさに左右されます。Max・UltraのAPIクレジットはアプリの使用枠とは別に管理されます。',
  pricingExtra: { label: '期間限定の特典とリセットの利用条件', body: claudeHolidayNote + ' 上記の作成条件を満たせば、期間中の契約も対象です。新規契約分は早期終了の可能性があります。契約開始も12月22日午前3時より前で、リセットが付与された人は、2026年12月25日午後4時59分（日本時間）までに設定の「使用状況」から1回使えます。' },
  pricingSources: [plans, ['Opus 5.6とSonnet 5.6の対象プラン', claude56Url], ['年末の利用枠とリセットの適用条件', claudeHolidayUrl]],
  trial: {
    intro: '公開資料や架空の文書を二つ使い、読み取りと文章の手直しを一続きで試します。',
    prompt: '添付の資料2件を照合し、一致する点、食い違う点、資料にない点を分け、ページ番号を添えてください。その結果から、初めて読む人に向けたA4一枚の報告書を編集できる文書形式で作ってください。',
    checks: ['同じ結論を裏づけるページが元資料にあるか。', '未記載の条件が推測で補われていないか。', '書き出した文書の日本語、見出し、改ページを確認できるか。'],
  },
  faqs: [
    { question: 'Claudeで図解や写真を作れますか？', answer: 'コードで描く図解や、データから作るグラフはArtifactsや資料の作成機能で扱えます。写真やイラストの画像生成を重視するなら、対応するGeminiなどの画像機能も比較できます。', sources: [plans, ['Geminiの解説', '/ai/services/gemini/']] },
    { question: '有料にすると使える回数は決まりますか？', answer: '使用量にはモデル、会話の長さ、ファイルなどが影響します。いま使っている作業で、どの枠の回復を待つことが多いかを見て判断できます。', sources: [plans] },
    { question: '仕事の資料や連携アプリはどこまで渡せますか？', answer: '個人向けアカウントではモデル改善の設定やプライバシー条件を確認してください。組織の文書は、アカウントの契約、所属先の規程、連携先に渡す権限をそれぞれ確認します。', sources: [['Anthropicのプライバシーセンター', 'https://privacy.claude.com/']] },
  ],
} satisfies ServiceGuide;
