import type { ServiceGuide } from './types';

const pricing = ['The X Subscriptionの利用条件', 'https://docs.x.ai/x-subscription/pricing'] as const;
const japanPricing = ['日本向けWebの月額・年額', 'https://grok.com/plans'] as const;
const usage = ['共有される利用枠', 'https://docs.x.ai/x-subscription/usage-limits'] as const;
const bot = ['Grok Botの契約条件', 'https://docs.x.ai/x-subscription/grok-bot'] as const;

export default {
  headline: 'Xの話題を追い、短い映像や資料にする',
  summary: 'XとWebを一緒に調べられるのがGrokの入口。画像や短い動画を作るImagine、継続して用事を進めるGrok Bot、Excelなどの編集画面に入るアドインもあります。どこから何を頼むかで、使う枠と権限が変わります。',
  fit: 'SNSで話題になった情報を公式発表までたどりたい人や、短い作品・素材を作りたい人。',
  free: '通常Grokの会話、検索、音声、画像などを利用枠内で試せます。',
  upgrade: '新規契約で会話・画像の使用量を増やすならPlus、動画やGrok Botが必要ならPremium以上を確認。同じ週に複数のツールを使うなら共有枠も見ます。',
  conversation: {
    question: 'Xで広まった新製品の話を、もう発売されたと考えていい？',
    answer: '投稿は話題を見つける入口にしよう。Grokに元の投稿とメーカー発表を別々に出してもらい、発表日・発売日・対象国を発表ページで確かめると判断しやすいよ。',
  },
  features: [
    { name: 'XとWebの検索結果を照合する', access: 'Grokの検索・X内のGrok', description: 'Xの投稿や議論を見つけたあと、Web側で発表元・公表日・対象地域を確認できます。投稿数や反応の多さと、内容の裏づけは別々に確認します。検索結果のリンクを開いて、回答の記述と一致するか確かめられます。', example: [['chat', 'Xのうわさ'], ['research', '公式発表と照合'], ['list', '不明な日付は空欄']], sources: [['X公式のGrok案内', 'https://help.x.com/ja/using-x/about-grok']] },
    { name: 'Imagineで画像を編集し、短い動画を作る', access: 'Grok Imagine・動画は対象プラン', description: 'Imagine Image 2.0では画像の作成・編集、Video 1.5では文章や参照素材からの短い映像づくりができます。複数カットを使う場合は、参照素材や指示をそろえ、カット単位で差し替えます。APIの利用やLiteモデルの料金は個人契約と別です。', example: [['photo', '自作画像を編集'], ['video', '短い動画に'], ['sound', '文字と音を確認']], sources: [['Imagine Image 2.0の公式発表', 'https://x.ai/news/grok-imagine-image-2'], ['Imagine Video 1.5の公式発表', 'https://x.ai/news/grok-imagine-video-1-5']] },
    { name: 'AutomationsとGrok Botで作業を任せる', access: '通常GrokのAutomations・別の入口のGrok Bot', description: '決まった時刻に調べて通知を受け取るなら通常GrokのAutomations。成果物作成、条件に合ったときの通知など、継続して進める用途はGrok Botを確認します。通知、対応する操作、外部サービスへの権限は設定で個別に確認できます。', example: [['watch', '公開情報を定期確認'], ['alert', '通知を受ける'], ['list', '実行履歴を確認']], sources: [['Grok Automationsの公式案内', 'https://x.ai/news/grok-automations'], bot, ['Grok Botの承認と権限', 'https://docs.x.ai/grok-bot/approvals-security-and-privacy']] },
    { name: 'Excel・Word・Google Workspace内で編集する', access: '対応するOffice・Workspace用アドイン', description: 'Excelでは開いているブックの分析、数式やグラフ作成を頼めます。Word・PowerPointやGoogle Docs・Sheets・Slidesにも対応する入口があります。チャットへの添付、アプリ内の直接編集、メール下書きではアクセス範囲が異なります。ストアで配布されていても、利用可否は管理者の許可や契約によって変わります。', example: [['sheet', '売上表をコピー'], ['edit', '数式を追加'], ['research', '変更範囲を確認']], sources: [['Grok for Excel', 'https://x.ai/grok/excel'], ['Google Workspace用アドオンの公式発表', 'https://x.ai/news/introducing-google-workspace-addon']] },
    { name: 'Grok BuildとCursorで開発する', access: 'Grok Build・Cursorの対象アカウント', description: '短いコードの質問は通常Grokから。リポジトリの編集やテストにはGrok Buildなどの開発用の入口があります。The X Subscriptionと連携したCursorでは対象のGrokモデルが共有枠を使い、他社モデルは追加クレジットが関係します。', example: [['terminal', '開発に使う'], ['calendar', '週ごとに記録'], ['index', '消費した枠を確認']], sources: [['Grok Buildの公式紹介', 'https://x.ai/build'], usage] },
  ],
  plans: [
    { name: 'Free', price: '¥0', use: '検索、チャット、画像などを制限付きで試す。' },
    { name: 'Plus', price: '¥1,280/月・¥12,800/年', use: '基本の有料枠。動画やGrok Botを使う場合はPremiumから確認。' },
    { name: 'Premium', price: '¥5,280/月・¥52,800/年', use: '動画やGrok Botが必要になったとき。' },
    { name: 'Super', price: '¥17,800/月・¥178,000/年', use: '複数の作業で週次の利用量を増やす。' },
    { name: 'Ultra', price: '¥34,800/月・¥348,000/年', use: '一番大きい週次枠。Superでも足りない場合に検討。' },
  ],
  pricingNote: '2026-12-23に日本向けWebで確認。Premiumの月払いで14日間無料の表示がある場合は、体験後に月額5,280円がかかります。年払いは52,800円の一括請求で、月あたり4,400円です。表示額に税・手数料は含まれません。契約は自動更新です。次回の請求を避けるには、契約したサービスで更新の少なくとも24時間前までに解約してください。アプリ内購入や既存のSuperGrok・X Premium・Cursorには別条件があります。Grok・Bot・対応Cursorは週次枠を共有します。',
  pricingSources: [japanPricing, pricing, usage, ['既存契約の移行条件', 'https://docs.x.ai/x-subscription/do-i-have-to-switch'], ['追加利用の費用制御', 'https://docs.x.ai/x-subscription/spending-caps']],
  trial: {
    intro: 'Xで見つけた一つの話題を、一次情報までさかのぼれるか試します。決済や投稿をする必要はありません。',
    prompt: 'この話題について、Xの元投稿とメーカーまたは公的機関の発表を探してください。公表日、対象地域、公式に確認できた内容、投稿者の見解を分けて、リンクを付けてください。確認できない条件は「未確認」としてください。',
    checks: ['公式サイトと元投稿を実際に開けるか。', '公表日と対象地域が根拠の記載と合っているか。', '引用した投稿の内容が公式発表として扱われていないか。'],
  },
  faqs: [
    { question: 'PlusでGrok Botは使えますか？', answer: '新規のThe X SubscriptionでBotが含まれるのはPremium・Super・Ultraです。電話や連携アプリの利用可否は地域や設定で確認してください。', sources: [pricing, bot] },
    { question: 'Grokのチャット、Bot、アドインに同じデータを渡してよいですか？', answer: '使う入口ごとに権限と適用条件を確認します。X内のGrok、grok.com、BotやOfficeアドインでは連携対象や設定が異なります。仕事では、まず公開資料か架空のファイルで試してください。', sources: [['Grokのプライバシーポリシー', 'https://x.ai/legal/privacy-policy'], ['X内のGrokとデータ設定', 'https://help.x.com/ja/using-x/about-grok']] },
    { question: '予約が止まったときは何を見ますか？', answer: '実行履歴、連携の期限、承認待ち、週次枠、通知設定を確認し、障害情報も照合します。重要な更新は公式ページでも確認できます。', sources: [['Grokのサービス稼働状況', 'https://status.x.ai/']] },
  ],
} satisfies ServiceGuide;
