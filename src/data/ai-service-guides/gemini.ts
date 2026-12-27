import type { ServiceGuide } from './types';
import { heliumCyberNote, geminiArgonApiNote, geminiArgonApiUrl, geminiCachePricingNote, geminiCachePricingUrl, geminiTranscribeApiNote, geminiTranscribeApiUrl } from '../ai-featured-guide';
import { geminiVideoHelpUrl, geminiVideoSummary, geminiNanoBanana3Url, geminiWorkspaceAgentNote, geminiWorkspaceAgentUrl } from '../ai-featured-guide';

const plans = ['Googleの日本向けプラン比較', 'https://gemini.google/jp/subscriptions/?hl=ja'] as const;
const limits = ['Geminiアプリの利用上限', 'https://support.google.com/gemini/answer/16275805?hl=ja'] as const;

export default {
  headline: '画像・動画・音楽を作り、Googleの資料も使う',
  summary: '画像の修正、短い動画やBGMづくり、スマホのカメラを使った音声相談まで、目的ごとに入口を選べます。Gmailやドキュメントの中にAIを置きたい場合は、Geminiアプリ自体の利用枠とあわせて確認しましょう。',
  fit: 'Googleのサービスを日常的に使い、調べものから画像・動画・音楽の制作まで試したい人。',
  free: 'Googleアカウントで、画像の生成・編集、Deep Research、Live、Canvasなどを利用枠内で試せます。Nano Banana 3は無料枠を含む対象に順次提供されます。短い音楽や資料を基にした調査にも入口があります。',
  upgrade: 'Geminiアプリで動画を作りたいならAI Plusから。Gmail・ドキュメントなどの幅広いアプリ内AIや上位モデルを使うならAI Pro、制作量が多いならFlowのクレジットも確認。',
  conversation: {
    question: '写真を動かして、BGMもつけたい。Geminiのどこから頼むの？',
    answer: '写真を整えるなら画像生成、短い映像は動画生成、曲を作るなら音楽生成。まず1カットを作ってみて、場面をつなぐ仕事が増えたらFlowも見てみよう。',
  },
  features: [
    { name: 'Nano Banana 3で画像を作って直す', access: 'Geminiアプリの画像生成・編集', description: '文章から画像を生成し、添付した画像の一部も指示で変更できます。Nano Banana 3は日本語の公式案内でも順次提供とされています。画像の一部だけの編集や透過背景に対応。使えるツールや利用量はGeminiアプリ・Flowなどの入口とプランで変わります。', example: [['photo', '案内画像を用意'], ['edit', '背景だけ夕方に'], ['research', '人物と文字を確認']], sources: [['Google公式の画像生成紹介', 'https://gemini.google/jp/overview/image-generation/'], ['Nano Banana 3の公式案内', geminiNanoBanana3Url], limits] },
    { name: 'Gemini Omniで短い映像を作る', access: '個人は18歳以上・Google AIプランにログイン。Flowの枠は別', description: geminiVideoSummary+'個人はGoogle AIプランの契約とログインが必要で、対象は18歳以上です。動画1本と画像最大5枚を使った編集や、音声の同時生成もできます。日本ではGIFアニメーションも作れます。Flowでは複数カットを扱う制作に取り組めます。Flowの利用量は独自のクレジットやモデルの条件で確認します。', example: [['photo', '商品写真を用意'], ['video', '横移動を指示'], ['research', '形の変化を確認']], sources: [['動画の長さ・参照素材・GIFの条件', geminiVideoHelpUrl], plans] },
    { name: 'Lyria 3.5で音楽を作る', access: 'Geminiアプリの音楽生成・対象の18歳以上アカウント', description: 'ジャンル、楽器、歌声の有無を指定して作曲できます。短い曲とフル尺では使うモデルなどの条件が変わります。保存形式や利用可能な尺は使用端末で確かめ、公開に使う場合は素材や歌詞も確認してください。', example: [['mic', 'ナレーション用'], ['music', '歌なしの曲を作る'], ['sound', '声の聞きやすさを確認']], sources: [['Google公式の音楽生成紹介', 'https://gemini.google/jp/overview/music-generation/'], limits] },
    { name: 'Gemini Liveで見せながら相談する', access: '対応スマホのGemini Live', description: '音声で会話しながら、対応環境ではカメラや画面の内容を共有できます。会話用のGemini 4 Liveはアプリで順次提供。会話を別の言語で聞くGemini 4 Live Translateは、Android・iOSのGoogle翻訳や、対象プランのGoogle Meetなどに展開されています。画面共有前に通知や個人情報が映らないか確認してください。', example: [['phone', '設定画面を共有'], ['ask', '項目の意味を質問'], ['list', '次の操作を確認']], sources: [['Google公式のGemini Live紹介', 'https://gemini.google/jp/overview/gemini-live/'], ['新しい2つの音声モデルと提供先', 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/'], ['モデルカード', 'https://deepmind.google/models/model-cards/gemini-4-audio/']] },
    { name: 'Googleアプリ内AIとGemini Notebookを使う', access: 'Gmail・ドキュメントなどのサイドパネル／Gemini Notebook', description: 'Geminiから連携したデータを調べる使い方と、Gmailやドキュメントの画面内で直接AIを使う方法があります。AI Plusは対象アプリが限られ、Pro以上はより広い対応。Notebookは自分が追加した資料を根拠に理解・整理する入口です。個人と組織のアカウントで利用条件が変わります。' + geminiWorkspaceAgentNote, example: [['folder', '説明資料を集める'], ['ask', '質問を整理'], ['note', '出典付きの質問集']], sources: [plans, ['法人向けGeminiエージェントの提供条件', geminiWorkspaceAgentUrl]] },
    { name: 'スキルとTaskで手順を再利用する', access: 'Geminiのスキル・Task', description: '毎回使う指示はスキルに保存。旧Gemから移った指示や添付資料は内容を見直します。決まった日時の実行、単発の作業引き継ぎ、変化を監視して通知する機能では、使えるプランと上限が異なります。', example: [['calendar', '毎週の予定'], ['watch', '自動で要約'], ['alert', '履歴と通知を確認']], sources: [['Gemからスキルへの移行', 'https://support.google.com/gemini/answer/18560919?hl=ja'], limits] },
  ],
  plans: [
    { name: '無料', price: '0円', use: '画像、調べもの、音声相談を利用枠内で試す。' },
    { name: 'Google AI Plus', price: '¥725 / 月', use: 'Heliumを使う。18歳以上は最長10秒の動画を作れる。' },
    { name: 'Google AI Pro', price: '¥2,900 / 月', use: 'Neonや、対象のGoogleアプリ内AI・Flowを多く使う。' },
    { name: 'Google AI Ultra 5x / 20x', price: '¥14,500 / ¥32,000・月', use: 'Carbonや最長15秒の動画が必要な場合。対象の区分と特典も確認。' },
  ],
  pricingNote: '日本向けWebの月額表示です。無料でも質問に応じてHeliumが自動で選ばれます。' + heliumCyberNote + ' AI Ultraは料金区分と特典を公式ページで確認してください。iOS、初回割引、家族共有、ストレージや特典には個別条件があります。開発者向けAPIはアプリの月額と別です。',
  pricingExtra: { label: '開発者向けAPIの料金とキャッシュ', body: geminiTranscribeApiNote + ' ' + geminiArgonApiNote + ' ' + geminiCachePricingNote },
  pricingSources: [plans, limits, ['Heliumの自動選択と分野別の利用条件', 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/'], ['Gemini APIの文字起こし料金', geminiTranscribeApiUrl], ['APIのArgonの移行案内', geminiArgonApiUrl], ['Gemini 4 APIのキャッシュ料金変更', geminiCachePricingUrl]],
  trial: {
    intro: '無料で画像を1枚作り、同じ画像の一部分だけを修正します。制作物は生成後の手直しも含めて評価できます。',
    prompt: '架空の駅前マルシェの告知画像を作ってください。中央に「土曜マルシェ」、下に「10時から」と入れ、後から日時を書き換えやすい余白を残してください。次の修正では背景の色だけを変更します。',
    checks: ['日本語の文字が読めるか。', '指定した部分以外が修正前の状態を保っているか。', '作り直しまで含めて利用枠と手間が見合うか。'],
  },
  evidence: {
    label: '利用者による画像編集の試用例',
    description: 'Nano Banana 2と2.1を試した利用者は、背景だけの変更はできた一方、位置を少しずらす指示は反映されなかったと報告しています。作りたい素材で、残したい部分と変えたい部分を一つずつ確認すると判断しやすくなります。',
    links: [['画像生成・部分修正の試用記録', 'https://note.com/wad0427/n/n8f16dfa54c91']],
  },
  faqs: [
    { question: 'AI PlusでGmailやスプレッドシートのAIも同じように使えますか？', answer: '利用できるアプリと機能が異なります。契約前に、必要なアプリが対象プランの「Googleアプリ内」の欄にあるかを確認してください。', sources: [plans] },
    { question: '以前のGemはどうすればよいですか？', answer: '対象アカウントではGemからスキルへの移行が案内されています。よく使う指示・添付ファイル・共有権限を移行後の画面で確認してください。', sources: [['移行の対象と日程', 'https://support.google.com/gemini/answer/18560919?hl=ja']] },
    { question: 'メールや添付資料を扱う前に何を確認しますか？', answer: 'Geminiアプリのアクティビティ設定と、対象Googleアプリ内で使うときに適用されるデータ条件を確認します。アカウントや機能によっては履歴設定が利用条件です。', sources: [['Geminiアプリのプライバシー', 'https://support.google.com/gemini/answer/13594961?hl=ja']] },
  ],
} satisfies ServiceGuide;
