import type { ServiceGuide } from './types';
import { copilotRegionalCreditsUrl, copilotAstraUrl, copilotClaudeUrl, copilotGrokMistralUrl, copilotModelNote } from '../ai-featured-guide';

const pricing = ['Microsoftの日本向け個人プラン比較', 'https://www.microsoft.com/ja-jp/copilot/pricing/individuals'] as const;
const limits = ['Microsoft 365のAI機能と利用上限', 'https://support.microsoft.com/ja-jp/microsoft-365-copilot/ai-credits-and-limits-for-microsoft-365-subscriptions'] as const;
const regionalCredits = ['週次上限と追加クレジットの対象地域', copilotRegionalCreditsUrl] as const;
const cowork = ['個人用Coworkの公式ヘルプ', 'https://support.microsoft.com/ja-jp/microsoft-365-copilot/get-started-with-cowork'] as const;

export default {
  headline: 'いつものWord・Excel・PowerPointで使う',
  summary: '無料チャットで相談する、開いているファイルをアプリ内で編集する、ResearcherやAnalystにじっくり調べてもらう。普段使っているMicrosoft 365と、必要なAI機能の組み合わせを先に決めると選びやすくなります。',
  fit: 'Word、Excel、PowerPointをよく使い、既存ファイルの確認や修正にAIを使いたい人。',
  free: '個人向けチャットで文章案、画像作成、ファイルの読み取りなどを利用枠内で試せます。',
  upgrade: '日常的にOfficeの編集画面で使うならPersonalなどの対象契約を確認。Researcher、Analyst、個人向けCoworkが必要ならPremium以上の条件を確認。',
  conversation: {
    question: '家族で契約すれば、全員がExcelのCopilotを使えるの？',
    answer: 'Officeアプリを家族で使う権利と、AIを使う権利にはそれぞれ条件があるよ。個人向けの有料AIは基本的に契約者が対象。契約を変えるときはOneDriveの共有容量も確かめよう。',
  },
  features: [
    { name: '無料のチャットで相談・添付を試す', access: '個人向けMicrosoft CopilotのWeb・アプリ', description: '文章の下書き、調べもの、画像生成、対応ファイルの読み取りを試せます。Microsoft 365の画面内でファイルを直接編集する場合は、利用するアプリと契約を確認します。', example: [['note', '架空の議事録'], ['list', '要点を抽出'], ['mail', 'メールの下書き']], sources: [pricing, limits] },
    { name: 'Officeアプリ内で既存ファイルを編集する', access: '対象契約のWord・Excel・PowerPoint', description: 'Wordで段落を整え、Excelで開いたブックの表や数式を扱い、PowerPointでプレゼンの初稿を作るといった使い方ができます。既存ファイルを直接編集できる機能では、変更範囲を指定して保存後のファイルを見直します。Excelで使える条件は保存先や形式にも左右されます。' + copilotModelNote, example: [['sheet', '売上表をコピー'], ['index', '月別に集計'], ['research', '元の数式を確認']], sources: [limits, ['MicrosoftのAstra提供条件', copilotAstraUrl], ['MicrosoftのClaude提供条件', copilotClaudeUrl], ['GrokとMistral Large 4の利用条件', copilotGrokMistralUrl], ['個人向けMicrosoft 365の機能案内', 'https://www.microsoft.com/ja-jp/microsoft-365/premium']] },
    { name: 'Researcher・Analyst・Notebooksを使い分ける', access: 'Microsoft 365 Copilotの対象プラン', description: 'Researcherは複数の情報源を調査する用途、Analystはデータの集計・分析に使う入口です。個人向けではPremium・Proが対象。資料を継続してまとめる場合は、PagesやNotebooksの利用条件を確認してください。', example: [['note', '公式発表を3件'], ['research', 'Researcherで調査'], ['sheet', '違いを一覧に']], sources: [limits] },
    { name: 'Coworkと移行済みの予約を確認する', access: 'Premium・Proの個人向けプレビュー', description: '以前のチャットなどを引き継ぐには、2026年12月31日までに更新版のCopilotアプリにサインインしてください。期限後は未移行のデータを移せません。新しい作業を委任するときは個人向けCoworkの条件を確認。以前のCopilot Tasksから移った予約は初期状態で停止しているため、自分で再有効化し、連携先や接続条件を確認します。職場向けCoworkと海外向けAutopilotは対象契約や提供地域が別です。2026年12月1日から米国・カナダのPremium・ProでCoworkの週次上限が適用され、提供予定のCodeも同じ対象地域です。上限到達後の追加クレジット購入は米国の対象契約者向けです。', example: [['calendar', '対象ファイルを確認'], ['watch', '実行時刻を確認'], ['alert', '通知先を確認']], sources: [['旧アプリからの移行期限', 'https://support.microsoft.com/en-us/microsoft-365-copilot/learning/changes-microsoft-copilot-app'], cowork, limits, regionalCredits] },
    { name: '開発向けのGitHub Copilotと区別する', access: 'GitHub Copilot・職場向けの各製品', description: 'エディタやリポジトリでコードを扱うGitHub Copilotは別製品で、Microsoft 365の家庭向け価格とは契約も利用枠も別です。職場向けのCopilot Codeなどは、利用できる組織契約と管理者設定を確認します。', example: [['folder', 'コードを選ぶ'], ['terminal', 'GitHub Copilotで修正'], ['branch', '変更点を確認']], sources: [['GitHub Copilotの公式プラン比較', 'https://github.com/features/copilot/plans']] },
  ],
  plans: [
    { name: '無料チャット', price: '0円', use: '相談や対応ファイルの読み取りを試す。' },
    { name: 'Microsoft 365 Personal', price: '¥2,130 / 月', use: '本人がOfficeを使い、対象機能でAIも利用する。' },
    { name: 'Microsoft 365 Family', price: '¥2,740 / 月', use: 'Officeを家族で使う。AI特典は契約者本人に適用。' },
    { name: 'Microsoft 365 Premium', price: '¥3,200 / 月', use: 'Researcher、Analyst、個人向けCoworkなどを確認。' },
    { name: 'Microsoft 365 Pro', price: '¥16,000 / 月', use: '十分な頻度で使い、Premiumの上限が支障になる場合に比較する。' },
  ],
  pricingNote: '日本向けの通常月額です。Personal・Family・Premiumには年払いもあります。試用・初回割引・自動更新を含む条件は公式の購入先で確認。法人ライセンス、買い切りOffice、GitHub Copilotは別契約です。',
  pricingSources: [pricing, limits, ['Microsoft Storeの通常価格・年額', 'https://www.microsoft.com/ja-jp/microsoft-365/buy/compare-all-microsoft-365-products']],
  trial: {
    intro: '手元の既存ファイルを上書きせず、架空の入力でチャットとアプリ内編集の違いを試します。',
    prompt: 'この架空の売上データについて、単価×数量の売上と分類別の合計を求め、数式の参照範囲を説明してください。編集機能が利用できる場合は、元の表を変更せず、別シートに集計を作ってください。',
    checks: ['計算の根拠と参照範囲が合っているか。', '直接編集では元データと既存の数式が保たれているか。', '別の端末でも編集できるファイルが必要かを判断する。'],
  },
  faqs: [
    { question: '家族全員が同じAI枠を使えますか？', answer: 'Familyなどで共有できるOfficeやストレージと、契約者本人に適用されるAI特典には別の条件があります。契約を変更する場合は、現在の共有容量と使用量も確認してください。', sources: [pricing] },
    { question: '買い切りのOfficeでも有料AI特典は使えますか？', answer: 'Officeを買い切ったときの編集権利とMicrosoft 365契約のAI特典は契約が別です。すでにOfficeを持っている場合は、無料チャットで足りるか試してから比較できます。', sources: [pricing] },
    { question: '仕事のメールや資料は個人用にアップロードできますか？', answer: '個人用と職場用のアカウントでは、ファイルの取り扱いや組織側の管理方法が異なります。職場資料を使う場合は組織が認めるアカウントと契約を確認してください。', sources: [['Microsoftのプライバシー情報', 'https://www.microsoft.com/ja-jp/privacy/privacystatement']] },
  ],
} satisfies ServiceGuide;
