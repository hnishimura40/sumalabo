import type { ServiceGuide } from './types';
import { museVideoUrl, museGlimmerUrl, museEmberApiPricing, museEmberDeveloperUrl, museEmberReleaseUrl, musePhoneHelpUrl } from '../ai-featured-guide';

const product = ['MetaのMuse公式紹介', 'https://muse.ai/'] as const;
const phone = ['Metaの電話代行ヘルプと利用枠', musePhoneHelpUrl] as const;
const pricing = ['MetaのMuseサブスクリプション案内', 'https://www.meta.com/help/subscriptions/1021145227643680/'] as const;
const help = ['Museの日本語ヘルプ', 'https://www.meta.com/ja-jp/help/superintelligence/1303670544995562/'] as const;
const japan = ['Metaによる日本での提供開始の発表', 'https://about.fb.com/ja/news/2026/10/muse-personal-ai-agent-launches-in-japan/'] as const;

export default {
  headline: '調査や定期チェックを任せられるAI秘書',
  summary: '旅行の下調べや値下がりチェックを頼むと、アプリを閉じても作業を続けます。条件に合う候補をまとめたり、変化を知らせたりできます。',
  fit: '何回もページを開き直さなくても、調査や定期チェックを進めておいてほしい人。',
  free: '調査や資料作成、条件に応じた通知を試せます。Muse Video 2で動画も作れます（生成上限あり）。',
  upgrade: '週次枠の不足で必要な用事が続けて止まる場合に、回復待ち、単発の追加枠、Power・Maximumを比べます。',
  conversation: {
    question: '旅行先の候補を調べて、安くなったときだけ知らせてほしい。',
    answer: '候補、日程、予算を伝えて、まずは調査と通知まで任せてみよう。予約するときは日付・総額・キャンセル条件を自分で見てから確定しようね。',
  },
  features: [
    { name: '専用クラウドで調べものを続ける', access: 'Museアプリ・Webとクラウド実行環境', description: '専用のクラウドコンピューターに作業を任せ、途中経過や結果を確認できます。外部サイトのログイン、承認待ち、連携の停止、利用枠の到達などで作業が止まる場合があります。用事を一つずつ頼み、実行履歴も確認できます。', example: [['map', '宿を探す'], ['budget', '総額を比較'], ['research', '返金条件を確認']], sources: [product, help] },
    { name: '予約・定期実行・変化に応じた通知を選ぶ', access: 'Museのタスク・対応コネクター', description: '決まった時間に実行、一定条件になったら通知、連携アプリのイベントで実行する方法があります。最初に、対象サイト、頻度、期限、通知条件と通知先を指定して、初回の結果を確認します。', example: [['watch', '朝だけ7日間'], ['budget', '予算内か判定'], ['alert', '該当時だけ通知']], sources: [help] },
    { name: '文章や画像から動画を作る', access: 'Muse Video 2｜無料枠あり・生成上限あり', description: 'Muse Image 2で画像を作成・編集できます。動画にするなら、その画像を参考に、動きと音を文章で伝えます。1クリップは最長30秒。複数のシーンをつなげたり、続きを生成したりできます。使える機能と残りの枠はアカウントの表示で確認してください。', example: [['photo','写真を指定'],['video','動きを伝える'],['sound','音と映像を確認']], sources: [['Metaの動画生成・編集の発表（12月16日）',museVideoUrl],pricing,help] },
    { name: 'Spaces・Skills・Artifactsで用事を管理する', access: 'MuseのSpaces・Skills・Artifacts', description: 'Spacesは自分用の管理画面、Skillsは繰り返す手順、Artifactsは作った資料などを扱う入口です。アクセスを許可したコネクターと組み合わせて使います。記憶を取り込むときは個人情報を確認し、取り込んだ後に内容を見直せます。', example: [['map', '旅行先の候補'], ['folder', '予算と一緒に保存'], ['list', '手順を再利用']], sources: [['Muse公式ブログ・機能紹介', 'https://muse.ai/blog'], help] },
    { name: 'メール、カレンダー、旅行先のサービスをつなぐ', access: '日本のアカウントで表示される連携先', description: 'メールの整理や予定の確認を任せられます。専用メールアドレスを利用する方法と、既存のメールを接続する方法があります。国内で発表された連携先も、発表と提供開始を確認し、実際に自分の画面で選択できる範囲から始めます。', example: [['research', '公開情報で試す'], ['lock', '読み取り範囲を確認'], ['calendar', '変更の権限を確認']], sources: [product, help] },
    { name: '外部操作の承認と履歴を確認する', access: 'Museの承認設定・操作履歴', description: '予約、購入、メール送信は相手や費用に影響する操作です。調査だけを頼む場合は、購入・予約・送信をしないよう明示し、連携の権限も絞ります。承認画面に表示された相手・日時・金額と、実行済みの履歴を確認してください。電話代行は米国の事業者宛てで、米国のPower・Maximumと早期提供を申し込んだ一部Freeが対象です。無料の対象者は1日5回（同じ事業者は2回）、Powerは10回、Maximumは20回です。', example: [['map', '宿の候補を調査'], ['list', '明細を確認'], ['phone', '自分で予約を判断']], sources: [product, help, phone] },
  ],
  plans: [
    { name: '無料', price: '0円', use: '動画生成・調査・予約タスクを試す。上限あり。' },
    { name: 'Power', price: '$20 / 月', use: '毎週頼む仕事が増え、無料枠の回復待ちが支障になったとき。' },
    { name: 'Maximum', price: '$100 / 月', use: '複数件の仕事を並行し、Powerでも枠が足りない場合。' },
  ],
  pricingNote: 'Metaの公式案内の米ドル表示です。国内の請求額はWeb・アプリの購入画面で確認してください。利用枠は週次で回復し、必要に応じて単発の追加購入も検討できます。止まっていた用事は回復後に履歴で状態を確認してください。',
  pricingExtra: { label: '公開モデルの利用とAPI料金', body: '公開モデルのGlimmer 1.5を手元の端末で動かすには、対応する機材とセットアップが必要です。アプリの月額料金や週の利用枠とは別に考えましょう。' + museEmberApiPricing },
  pricingSources: [pricing, japan, ['端末向けのMuse Glimmer 1.5', museGlimmerUrl], ['MetaのMuse Ember 1.1とAPI料金の案内', museEmberDeveloperUrl], ['Meta研究ブログの無料期間', museEmberReleaseUrl]],
  trial: {
    intro: 'まず公開情報のチェックを1件だけ、短い期間で試します。メールや決済をつなぐ必要はありません。',
    prompt: 'この商品の公式ページを、今後7日間、毎朝9時に確認してください。送料込みの価格が指定の予算以下の場合だけ、金額・確認時刻・商品のURLを知らせてください。購入・予約・投稿・外部への送信は行わないでください。',
    checks: ['予定どおり実行された記録が残るか。', '通知の価格を商品ページで確認できるか。', '作業を停止する場所と、利用枠の残りが分かるか。'],
  },
  evidence: {
    label: '国内の無料枠での試用例',
    description: 'ゲンバAIは、架空の問い合わせメールの整理・下書きと、気象庁の気温の定期記録を試しました。気温は5回とも確認値と一致した一方、メールの下書きには頼んでいない約束も含まれたと報告しています。確認できたのはこの試用の範囲です。',
    links: [['ゲンバAIの試用条件と結果', 'https://jissoulab.com/column/meta-muse-business-trial/']],
  },
  faqs: [
    {question:'無料でも動画を作れますか？',answer:'はい。生成上限に達したら、動画作成画面で再び使える時期を確認してください。30秒は1クリップの長さで、無料で作れる本数とは別です。',sources:[['Muse Video 2の機能',museVideoUrl],pricing]},
    { question: 'アプリを閉じたら、必ず通知されますか？', answer: 'クラウド側で作業を続けられます。枠の到達、ログイン要求、承認待ち、通知設定などで途中停止や通知遅れが起こり得ます。重要な情報は実行履歴と元のサイトでも確認してください。', sources: [product, help] },
    { question: '無料枠が戻ると、中断した用事も動きますか？', answer: '週次枠の回復後は新たに頼める状態か確認できます。止まっていた用事の自動再開は実機未確認のため、履歴を開いて必要に応じてやり直してください。', sources: [pricing] },
    { question: '使うのをやめるときは、どこを確認しますか？', answer: '購入元で自動更新を管理し、実行・予約中のタスクとコネクターの権限を確認します。モデル改善の設定、保存した記憶や成果物、アカウントのデータ操作はそれぞれ確認してください。', sources: [pricing, help] },
  ],
} satisfies ServiceGuide;
