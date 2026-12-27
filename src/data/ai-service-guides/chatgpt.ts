import type { ServiceGuide } from './types';
import { chatgptSoundNote, chatgptSoundUrl, chatgptCodexPlanUrl, dotsMeetingNote, chatgptSharedUsage, chatgptAstraApiNote, chatgptAstraApiUrl, chatgptAstraUrl, chatgptAstraUsageNote, chatgptAstraWorkNote, chatgptChatModelsUrl, chatgptDotsEmailNote, chatgptDotsEmailUrl, chatgptDotsModelNote, chatgptDotsSystemCardUrl, chatgptJapanPricingUrl, chatgptLegacyModelNote, chatgptLunaNote, chatgptModelReleaseNotesUrl } from '../ai-featured-guide';

const work = ['ChatGPT WorkとCodexの利用条件', 'https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex'] as const;
const dots = ['Dotsの利用条件と設定', 'https://help.openai.com/en/articles/20001530-getting-started-with-your-dot'] as const;
const tasks = ['予約タスクの上限・通知', 'https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt'] as const;
const business = ['ChatGPT Businessのモデル・利用枠・年末特典', 'https://help.openai.com/en/articles/12003714-chatgpt-business-models-and-limits'] as const;
const data = ['ChatGPTのデータ管理', 'https://help.openai.com/ja-jp/articles/7730893-data-controls-in-chatgpt'] as const;

export default {
  headline: '相談から、手直しできる成果物まで',
  summary: 'ChatとWorkが一つになった画面なら、短い相談から報告書の作成まで同じ会話で進められます。コードの編集とテストにはCodexを使えます。毎週の確認や先回りの調査を任せたいときは、予約タスクとDotsの利用条件を確認します。',
  fit: '文章の下書き、調べもの、ファイル整理を一つのサービスから始めたい人。',
  free: 'Live 1.2 Quipで音声の相談ができます。検索・画像・ファイル・調査を利用枠内で試せます。予約タスクやデスクトップのローカル作業にも無料で試せる範囲があります。',
  upgrade: '日常の添付や画像の回数が足りないならGo、クラウドで資料作成や開発を任せたいならPlusから確認。Proは長い案件で利用枠が繰り返し足りなくなってから。',
  conversation: {
    question: '会議資料を作ってもらうなら、いつものチャットから始めていい？',
    answer: '要点や構成を相談したら「編集できるスライドにして」と続けてみよう。ChatとWorkのタブが分かれていたら、資料作りはWorkから始めてね。できたら元の数字と照合して、スライド上で文字や表を選べるか確かめよう。',
  },
  features: [
    { name: 'ChatとDeep Research', access: 'ChatGPTの通常チャット・ツールメニュー', description: '短い質問、画像の読み取り、添付ファイルの要約は通常Chatから。情報源を集めて比較したいときはDeep Researchを使い、リンクを開いて料金や提供条件が根拠と一致するか読みます。画像生成や音声会話にはそれぞれ利用条件があります。', example: [['ask', '携帯料金を質問'], ['research', '公式ページを探す'], ['list', '適用条件を照合']], sources: [['Deep Researchの使い方', 'https://help.openai.com/ja-jp/articles/10500283-deep-research-in-chatgpt']] },
    { name: '音声で話しながらカメラや画面を見せる', access: 'Free・Goは音声のみ。カメラと画面の共有はPlus・ProのiOS・Androidアプリに順次提供', description: 'Free・GoではWeb、デスクトップ、スマホでLive 1.2 Quipを使って話せます。Plus・ProではChatとWorkでLive 1.2を使えます。音声が先に使えるようになり、共有ボタンは後から表示される場合があります。', example: [['lock', '個人情報を隠す'], ['video', '棚を映す'], ['chat', '組み方を相談']], sources: [['音声と共有の利用条件', 'https://help.openai.com/en/articles/20001274-chatgpt-voice'], ['Live 1.2の提供案内', 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes']] },
    { name: '会話から資料・表・スライドを作る', access: 'ChatGPT Work・対象のローカル／クラウド環境', description: '統合後は中程度以上の推論でクラウド上のファイルを作成・編集できます。入力欄のモデル名から推論の強さを変えると、モデルも切り替わることがあります。ローカルのフォルダーやアプリを使う仕事は、PCが稼働し接続できることが条件。クラウド側で完結する仕事は対象プランから委任できます。' + chatgptAstraWorkNote, example: [['sheet', '架空の売上表'], ['index', '分類別に集計'], ['research', '数式と表示を確認']], sources: [work, ['GPT-6.3 Astraの提供開始', chatgptAstraUrl], ['Workでのファイル作成・編集', 'https://help.openai.com/ja-jp/articles/20001278-creating-and-editing-documents-spreadsheets-and-presentations-with-chatgpt-work']] },
    { name: 'Codexでコードを直して検証する', access: 'Codex・対象のローカル／クラウド環境', description: 'コードの読解、変更、テスト、差分の確認まで進める開発向けの入口です。Chatでコード例を受け取る場合と比べ、実際のファイルや実行環境へのアクセスを伴います。実行場所、許可範囲、利用枠はアカウントと設定で変わります。' + ' ' + chatgptLegacyModelNote, example: [['folder', '修正範囲を指定'], ['terminal', 'テストを実行'], ['branch', '変更点を確認']], sources: [work, ['旧モデルの提供終了と例外', chatgptModelReleaseNotesUrl], ['Codexでの切り替え先', chatgptCodexPlanUrl], ['Codexの料金と利用枠', 'https://developers.openai.com/codex/pricing/']] },
    { name: '会議の決定事項と次の作業をDotsにまとめてもらう', access: '対象のBusiness・EnterpriseのmacOSアプリ。録音後はStopで停止', description: dotsMeetingNote + ' 参加者全員に録音の許可を得てから「Listen」を選びます。Dotsは会議に参加者として加わらず、マイクとパソコンの音声から文字に起こします。通話を退出したあとも「Stop」で記録を止めてください。議事メモと次にやることはChatGPT Spaceに残ります。', example: [['mic', '全員の録音許可'], ['chat', '送る資料を確認'], ['mail', '下書きを読む']], sources: [dots, ['会議記録の提供条件', 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes']] },
    { name: '予約タスクとDotsで時間をまたぐ', access: '予約タスクで日時を指定。継続調査は対象アカウントのDotsで', description: '決まった日時の通知は予約タスク。目標や文脈を覚え、許可したアプリと専用クラウドを使って継続的に進める入口がDotsです。日本などの対応地域の18歳以上のPlus・Proが対象です。Plusへの追加は順次進むため、サイドバーのDotsを確認してください。WorkやCodexに任せた作業も契約の利用枠を使います。' + ' ' + chatgptDotsModelNote + ' ' + chatgptDotsEmailNote + ' 対象のPlus・Pro・Businessでは、設定済みのDotsにApple Watchからも返信や音声通話ができます。watchOS 26以降とペアリングしたiPhoneの最新アプリが必要です。通常のChatGPTの会話は対象外です。下書きを自分だけで確認したい場合は、専用アドレスだけに転送します。', example: [['list', '調査の条件を指定'], ['watch', '定期的に調査'], ['alert', '通知と履歴を確認']], sources: [tasks, dots, ['Apple Watchの対象と制約', 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes'], ['PlusのDotsを支えるモデル', chatgptDotsSystemCardUrl], ['Dots専用メールの利用条件と返信先', chatgptDotsEmailUrl], ['Plusへの提供拡大', 'https://openai.com/ja-JP/index/bringing-dots-to-more-people-in-chatgpt/']] },
    { name: 'OfficeやSpaceで直接編集する', access: '対象のアドイン・ChatGPT Space', description: 'チャットからExcelやPowerPointファイルを受け取る方法のほか、ExcelやGoogle Sheetsの編集画面内で使う入口があります。Spaceでスライドを編集・共有する場合は、対象プランとSpaceの閲覧権限が必要です。', example: [['slides', 'スライドを作る'], ['share', '共有先を確認'], ['edit', '編集できるか確認']], sources: [['ChatGPTのリリースノート', 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes'], ['ChatGPTのプラン比較', 'https://chatgpt.com/ja-JP/pricing/']] },
  ],
  plans: [
    { name: 'Free', price: '0円', use: '相談・画像・ファイル・予約タスクを利用枠内で試す。' },
    { name: 'Go', price: '¥1,400', use: '添付や画像の枠を増やす。音声での相談中に画面は共有できません。' },
    { name: 'Plus', price: '¥3,000', use: 'ChatとWorkを同じ会話で使える。GPT-6.3 Astra、クラウドのCodex、スマホの画面共有にも対応。Dotsは18歳以上に順次提供。' },
    { name: 'Pro 100 / 200 / 500', price: '¥16,800 / ¥30,000 / ¥84,000', use: '推論・エージェント作業を頻繁に使う。階層によって使用量や高速実行の対象が変わる。' },
  ],
  pricingNote: '日本向けWebの月額はGoが1,400円、Plusが3,000円、Proが16,800円からです。表のPro各コースは日本のApp Storeの購入額の例です。米ドルでの公式案内はPlusが月20ドルです。税や契約期間を含む請求額は購入画面で確認してください。Plusの共通枠は5時間と週の両方に残量が必要です。5時間の枠が戻っても週の枠は戻りません。',
  pricingExtra: { label: '共通の利用枠・API料金・法人向け特典', body: chatgptSharedUsage + ' ' + chatgptAstraUsageNote + ' ' + chatgptAstraApiNote + ' 法人向けBusinessでは、2026年11月23日から12月7日までに新設したワークスペースの対象Standard・Premium席で、12月31日までWork・Codexの週次枠が2倍になります。Standard席の5時間上限は適用されます。対応モデルの高速モードは、新規・既存・再開の対象席で12月31日まで標準速度と同じ消費率です。' },
  pricingSources: [business, work, ['ChatGPTとCodexの共通利用枠', 'https://learn.chatgpt.com/docs/pricing'], ['ChatとWorkの統合', 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes'], ['GPT-6.3 AstraのAPI仕様・単価', chatgptAstraApiUrl], ['日本のApp Store', 'https://apps.apple.com/jp/app/chatgpt/id6448311069'], ['公式プラン比較', 'https://chatgpt.com/ja-JP/pricing/'], ['Proの利用条件', 'https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers']],
  trial: {
    intro: '会話だけで終わらず、後から更新できる表を作れるか試します。架空データを使い、同じファイルを他のAIにも渡せます。',
    prompt: '添付したCSVを読み込み、単価×数量で各行の売上を計算してください。元データと分類別・全体の集計を別シートにしたExcelファイルを作り、数量を変えると数式で再集計できるようにしてください。',
    checks: ['食品6,200円、日用品2,800円、家電3,000円、合計12,000円になるか。', '最初の食品の数量を2から3へ変えると、合計が13,200円になるか。', '提出先のExcelで開き、数式と表示を確認できるか。'],
  },
  evidence: {
    label: '提供された成果物の確認',
    description: '添付のサンプルは架空CSVの6行と、元データ・集計の2シートを含むExcelです。保存された数式と合計12,000円を確認できました。今回の確認範囲はファイルの読み取りで、Excel画面での再計算と各プランの成功率は未検証です。',
    links: [['共通の架空売上CSV', '/data/ai-service-guides/common-sales.csv'], ['提供されたChatGPTのExcel出力例', '/data/ai-service-guides/chatgpt-sales-example.xlsx']],
  },
  faqs: [
    { question: '無料版とGoではどのモデルが使えますか？', answer: chatgptLunaNote, sources: [['日本向けの公式料金・機能表', chatgptJapanPricingUrl], ['通常Chatの公式ヘルプ', chatgptChatModelsUrl]] },
    { question: 'パソコンを閉じても仕事は進みますか？', answer: '対象のクラウド作業や予約タスクはクライアントを閉じた後も実行されます。ローカルで処理する場合はPCと接続が必要です。スマホで途中経過を見るRemoteは、実行場所をクラウドへ切り替える機能とは別です。', sources: [work, tasks] },
    { question: '学習設定を切れば、共有した会話も消えますか？', answer: 'モデル改善、会話履歴、メモリ、保存したファイル、共有リンクはそれぞれ設定があります。外部への共有を止めたい場合は、共有リンクの状態も確認してください。', sources: [data] },
    { question: '動画や音楽を作るならどの入口ですか？', answer: chatgptSoundNote + ' 添付動画や音声の分析は対象のWork・Codexで使えます。歌入りの曲ならGemini、短い動画ならGeminiやGrokも比較できます。', sources: [['音の生成と対象プラン', chatgptSoundUrl], ['Geminiの解説', '/ai/services/gemini/'], ['Grokの解説', '/ai/services/grok/']] },
  ],
} satisfies ServiceGuide;
