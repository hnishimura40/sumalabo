// Primary-source checks: 2026-11-15. App plans are distinct from API billing.
// Country describes the provider's corporate location, not inference/data residency.
import { chatgptSoundNote, chatgptSoundUrl, dotsMeetingNote, duetEditNote, claude56Url, claudeHolidayNote, claudeHolidayUrl, geminiVideoHelpUrl, chatgptSharedUsage, chatgptAstraApiNote, chatgptAstraApiUrl, chatgptAstraUrl, chatgptAstraWorkNote, claudeDuetAccess, claudeDuetReleaseUrl, claudeDuetUrl, chatgptChatModelsUrl, chatgptDotsEmailNote, chatgptDotsEmailUrl, chatgptDotsModelNote, chatgptDotsSystemCardUrl, chatgptJapanPricingUrl, chatgptLunaNote, chatgptModelReleaseNotesUrl, claudeSonnetTransitionUrl, claudeSpeechUrl, claudeBoardUrl, copilotRegionalCreditsUrl, copilotAstraUrl, copilotClaudeUrl, copilotGrokMistralUrl, copilotModelNote, geminiNanoBanana3Url, geminiWorkspaceAgentUrl, museEmberApiPricing, museEmberDeveloperUrl, museEmberReleaseUrl, musePhoneHelpUrl } from './ai-featured-guide';
export type ServiceFact = {
  country: string;
  countryNote: string;
  price: string;
  japan: string;
  japanStatus: 'available' | 'conditional' | 'unavailable' | 'local';
  sources: { label: string; url: string }[];
};

const s = (label: string, url: string) => ({ label, url });
const openaiCountry = s('提供法人・米国', 'https://openai.com/policies/row-terms-of-use/');
const openaiPlans = s('Proの現行料金', 'https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers');
const openaiJapan = s('ChatGPT対応国', 'https://help.openai.com/en/articles/7947663-chatgpt-supported-countries');
const openaiBusinessLimits = s('Businessの席種・利用枠・期間限定条件', 'https://help.openai.com/en/articles/12003714-chatgpt-business-models-and-limits');
const openaiApiCredits = s('ProのAPIクレジット・対象・期限', 'https://developers.openai.com/api/docs/guides/chatgpt-api-credits');
const openaiSpace = s('SpaceのPlus展開・共有条件', 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes');
const openaiCreditNote = ' Pro $100/$200/$500は月$100/$200/$500のAPIクレジット付き。有料契約7日以上・同じメール・所有するAPI組織の連携が必要。初回日割り、請求期間末失効・繰越なし。APIキー経由のCodexは対象外で、ChatGPT・ログイン済みCodexの通常枠も増えない。';
const claudeCountry = s('本社・米国', 'https://www.anthropic.com/transparency/voluntary-commitments');
const claudePlans = s('Claude料金・税・利用枠', 'https://claude.com/ja/pricing');
const claudeJapan = s('Claude対応国', 'https://support.claude.com/en/articles/8461763-where-can-i-access-claude');
const googleCountry = s('提供法人・米国', 'https://policies.google.com/terms?hl=en-US');
const googlePlans = s('日本のGoogle AI料金・機能', 'https://gemini.google/jp/subscriptions/?hl=ja');
const perplexityCountry = s('提供元のSan Francisco拠点', 'https://www.perplexity.ai/en-GB/hub/careers/san-francisco');
const perplexityPlans = s('日本語の料金・Computerクレジット', 'https://www.perplexity.ai/ja/hub/pricing');
const metaCountry = s('Meta本社・米国', 'https://s21.q4cdn.com/399680738/files/doc_financials/2024/ar/Meta-12-31-2024-10K-ARS.pdf');
const openaiNote = '個人向け規約の提供法人は米国DelawareのOpenAI OpCo, LLC。日本法人の有無と保存・推論場所は別。';
const claudeNote = 'Anthropicは米国San Francisco本社のPBCと公表。保存国・推論国を示す表示ではない。';
const googleNote = '提供法人Google LLCは米国Delaware設立・Mountain View住所。Google DeepMindの研究拠点や推論場所とは区別。';

export const serviceFacts: Record<string, ServiceFact> = {
  grok: {
    country: '米国', countryNote: '現行個人規約の提供法人はSpaceX Super Intelligence LLC、米国Nevada設立・Austin拠点。旧xAI表記やストア販売元と区別し、処理先・保存国を意味しない。',
    price: '新規の日本向けWeb契約は無料枠あり。Plus ¥1,280/月・¥12,800/年、Premium ¥5,280/月・¥52,800/年、Super ¥17,800/月・¥178,000/年、Ultra ¥34,800/月・¥348,000/年。税・手数料別。Premiumの月払いでは14日間無料の表示例があり、体験後は月額¥5,280で自動更新されます。GrokとCursorで週次枠を共有。既存SuperGrok、アプリ内契約、他社モデルの追加利用は別条件。',
    japan: '日本App Storeに公式アプリ・日本語対応。iOS17.4以上、ストアの年齢区分16+。規約の最低年齢・保護者同意と区別。Web・各生成機能・Grok Botの契約と地域条件は個別確認。', japanStatus: 'available',
    sources: [s('製品・画像・動画・検索', 'https://x.ai/grok'), s('日本向けWebの月額・年額・税', 'https://grok.com/plans'), s('既存プランと共通の契約条件', 'https://docs.x.ai/x-subscription/pricing'), s('利用枠・別製品・ファイル', 'https://docs.x.ai/grok/faq'), s('日本App Store・対応言語', 'https://apps.apple.com/jp/app/grok/id6670324846'), s('提供法人・米国・年齢条件', 'https://x.ai/legal/terms-of-service')],
  },
  'chatgpt-work': {
    country: '米国', countryNote: openaiNote,
    price: 'ChatGPT内の機能。日本向けWebの月額は無料版0円、Go 1,400円、Plus 3,000円、Pro 16,800円から。Codexと枠を共有。追加クレジットとAPIの請求は別枠。税・現地通貨は購入画面。' + openaiCreditNote,
    japan: 'ChatGPT対応国に日本。Proと対象のセルフサービス契約のBusinessでChatとWorkが統合され、Plusにも順次提供中。統合後は同じ会話で資料を作成できます。Free/Goの制限付き提供と、有料の拡大枠を区別。', japanStatus: 'conditional',
    sources: [openaiCountry, openaiJapan, openaiPlans, s('日本向け料金・機能表', chatgptJapanPricingUrl), openaiApiCredits, openaiBusinessLimits, s('GPT-5.6系の提供終了と例外', chatgptModelReleaseNotesUrl), s('WorkとCodexの料金共有', 'https://learn.chatgpt.com/docs/pricing'), s('WorkとCodexの提供条件', 'https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex')],
  },
  'perplexity-computer': {
    country: '米国', countryNote: 'Perplexity AIの米国拠点はSan Francisco。使う外部モデルの開発国・処理場所とは別。',
    price: 'Pro $20/月・$200/年、Max $200/月・$2,000/年。Maxの年払いはWebで新規契約する場合のみ。Proからの変更は月払いです。年払い相当表示$17・$167/月。年払いの料金表にはProで4,000、Maxで35,000のボーナスクレジットが表示されます。MaxのComputerにはこれとは別に毎月10,000クレジットが付きます。税・現地通貨は購入画面。',
    japan: '日本語公式料金にComputer掲載。Computerの日本専用の提供国一覧は未確認。プラン・アカウント上の利用可否を確認。', japanStatus: 'conditional',
    sources: [perplexityCountry, perplexityPlans, s('Proの公式料金案内', 'https://www.perplexity.ai/hub'), s('Maxの料金案内', 'https://www.perplexity.ai/help-center/en/articles/11680686-perplexity-max'), s('Computer', 'https://www.perplexity.ai/en-GB/products/computer')],
  },
  manus: {
    country: 'シンガポール', countryNote: 'Butterfly Effect Pte. Ltd.の法人拠点。WEF企業プロフィールはSingaporeと掲載。発祥と現法人所在地は別。2026年8月公式案内は独立運営への移行を説明し、現在のMeta傘下と一律に扱わない。',
    price: 'Free $0（日300クレジット）、Pro $20/月〜（月4,000〜）・$40/月〜（月8,000〜）。年払い17%割引。税・アプリ内価格・追加クレジットは別確認。',
    japan: '日本のApp Storeで配信中。日本語に対応し、iPhoneではiOS 18.0以降が必要です。Web・各機能の全アカウントへの提供保証とは分け、利用枠を確認。', japanStatus: 'conditional',
    sources: [s('企業プロフィール・所在地', 'https://www.weforum.org/organizations/butterfly-effect'), s('公式会社概要', 'https://manus.im/about'), s('現行料金・クレジット', 'https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus'), s('運営移行の公式説明', 'https://help.manus.im/en/articles/16147831-service-change-overview-what-s-happening-and-am-i-affected'), s('日本App Store・販売元・対応言語', 'https://apps.apple.com/jp/app/id6740909540')],
  },
  chatgpt: {
    country: '米国', countryNote: openaiNote,
    price: '日本向けWebの月額は無料版0円、Go 1,400円、Plus 3,000円、Pro 16,800円から。Pro200の新規受付は再開済み。Pro500はUltrafast対象。Pro 200のUltrafastは統合後のGPT-6.2 Sol Work、または別タブのWorkやCodexのGPT-6.2 Solが対象。APIは別枠。税・現地通貨は購入画面。' + openaiCreditNote + ' ' + chatgptAstraApiNote,
    japan: '日本は公式対応国。' + chatgptSoundNote + ' ' + chatgptAstraWorkNote + ' ' + chatgptSharedUsage + ' ' + chatgptLunaNote + ' Spaceは2026/11/20から18歳以上のPlusへ世界順次展開。共有ページはSpace対応のPlus・Pro等と閲覧権限が必要で、Freeは開けず、一般公開リンクもない。個別のモデル・新機能はプランと段階提供による。', japanStatus: 'available',
    sources: [openaiCountry, openaiJapan, openaiPlans, s('日本向け料金・機能表', chatgptJapanPricingUrl), openaiApiCredits, openaiSpace, openaiBusinessLimits, s('作品用のBGMと効果音', chatgptSoundUrl), s('音声と画面共有の対象プラン', 'https://help.openai.com/en/articles/20001274-chatgpt-voice'), s('統合前後のモデル・推論設定', chatgptChatModelsUrl), s('ChatとWorkの統合・対象プラン', 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes'), s('Proの利用枠とUltrafast', 'https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers'), s('GPT-6.3 Astraの提供開始', chatgptAstraUrl), s('GPT-6.3 AstraのAPI仕様と単価', chatgptAstraApiUrl), s('GPT-5.6系の提供終了と例外', chatgptModelReleaseNotesUrl), s('Work・Codexの現行モデルとUltrafast', 'https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex'), s('Plus月払い・API別課金', 'https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus'), s('Go参考価格・世界展開', 'https://openai.com/index/introducing-chatgpt-go/')],
  },
  gemini: {
    country: '米国', countryNote: googleNote,
    price: '日本公式月額：Free ¥0、AI Plus ¥725、Pro ¥2,900、Ultra ¥14,500（Proの5倍枠）・¥32,000（20倍枠）。API別。掲載ページに税区分の明示なし、購入時に確認。',
    japan: '無料版は質問に応じてHeliumを自動選択。AI PlusはHelium、ProはNeon、UltraはCarbonも対象。画像は無料枠、動画と音楽は18歳以上。個人の動画生成はAI Plus・Proで最長10秒、Ultraで最長15秒。日本はGIFアニメーションの生成にも対応。Tasksは日本で無料枠から利用可（2026/11/18確認）。18歳以上・個人アカウント・履歴オンが条件。学校・仕事用アカウントは別条件。', japanStatus: 'available',
    sources: [googleCountry, googlePlans, s('Heliumの無料版での自動選択', 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/'), s('Tasksの対象・無料提供地域', 'https://support.google.com/gemini/answer/17094507?hl=en'), s('Nano Banana 3の展開先', geminiNanoBanana3Url), s('法人向けGeminiエージェントの契約条件', geminiWorkspaceAgentUrl), s('動画生成のモデル・長さ・GIFの提供国', geminiVideoHelpUrl), s('動画生成の紹介', 'https://gemini.google/overview/video-generation/'), s('音楽生成', 'https://gemini.google/overview/music-generation/'), s('Gemini 4 Live・Live Translateの提供先', 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/'), s('Gemini 4 Audioのモデルカード', 'https://deepmind.google/models/model-cards/gemini-4-audio/')],
  },
  claude: {
    country: '米国', countryNote: claudeNote,
    price: 'Free $0、Pro $20/月または年$200一括（公式表示は月相当$17）、Max $100/月、Ultra $200/月。税別。FableはProでは使用クレジット、Max・Ultraでは週次枠の最大半分。Maxは月$100、Ultraは月$200のAPIクレジット付き（Console組織の連携・新規契約は7日経過後に申請、繰越なし）。アプリ・Claude Codeの追加使用量には使えない。' + claudeHolidayNote,
    japan: '日本は公式対応国。無料の標準はSonnet 5.6。Pro・Max・UltraではOpus 5.6や3D Builds（ベータ）も使えます。無料のWhiteboardsは共有不可。日本語の音声会話はベータ版で、Apple WatchでもFreeから利用できます。watchOS 26以降と最新のClaude for iOSを入れたペアリング済みiPhoneが必要。Coworkのクラウド・予約実行はPro以上。' + claudeDuetAccess, japanStatus: 'available',
    sources: [claudeCountry, claudePlans, claudeJapan, s('Opus 5.6とSonnet 5.6の提供先',claude56Url), s('年末特典の条件と期限',claudeHolidayUrl), s('Whiteboardsの無料枠と共有条件',claudeBoardUrl), s('音声入力・翻訳の対象',claudeSpeechUrl), s('Sonnet 4.6の切り替え条件', claudeSonnetTransitionUrl), s('Duetの対象契約と日本での提供', claudeDuetUrl), s('Apple Watchの利用条件', 'https://support.claude.com/en/articles/18637277-use-claude-for-apple-watch'), s('APIクレジットの対象・申請・期限', 'https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers')],
  },
  perplexity: {
    country: '米国', countryNote: 'Perplexity AIの米国拠点はSan Francisco。外部モデルの開発国と、サービス提供元の所在地を区別。',
    price: 'Free $0、Pro $20/月・$200/年、Max $200/月・$2,000/年。Maxの年払いはWebで新規契約する場合のみ。Proからの変更は月払いです。年払いの公式月相当表示は$17・$167。ボーナスはProで4,000、Maxで35,000クレジット。MaxのComputerの月間10,000クレジットとは別です。税・現地通貨・アプリ内価格は購入経路別。',
    japan: '日本語公式料金ページ・日本App Storeに提供あり。画像生成・Computerなど個々の機能まで一律に日本対応とは扱わない。', japanStatus: 'available',
    sources: [perplexityCountry, perplexityPlans, s('Proの公式料金案内', 'https://www.perplexity.ai/hub'), s('Maxの料金案内', 'https://www.perplexity.ai/help-center/en/articles/11680686-perplexity-max'), s('日本App Store', 'https://apps.apple.com/jp/app/id1668000334')],
  },
  copilot: {
    country: '米国', countryNote: 'Microsoftの世界本社は米国Redmond。日本法人・日本での契約と、保存・推論場所は別。',
    price: '無料入口あり。日本の個人向けMicrosoft 365 Premium通常¥3,200/月・¥32,000/年（税込）。初月¥2,880／初年¥28,800の期間限定表示は通常価格と区別。個人CoworkのプレビューはPremium・Proが対象で、Personal・Familyでは実行不可。法人向けは別。12月1日から米国・カナダのPremium・Proは個人Cowork等に週次上限があり、追加クレジットの購入案内は米国限定。',
    japan: '日本ストアで提供。Premiumは1〜6人向けでもAI機能は契約者本人のみ、共有不可。旧Tasksの会話・ファイルは移行対象でも記憶は移らず、予約は停止状態になるため再有効化が必要。公式案内は対象チャット・コンテンツの保持に2026/12/31までの更新版アプリへのサインインを求め、期限後は未移行のデータを移せないと説明しています。終了した機能のコンテンツは別扱い。端末・言語・段階提供の条件あり。' + copilotModelNote, japanStatus: 'available',
    sources: [s('世界本社・米国', 'https://www.microsoft.com/en-us/about/office-locations'), s('日本Premium料金・税込・AI共有条件', 'https://www.microsoft.com/ja-jp/microsoft-365/p/microsoft-365-premium/cfq7ttc11z3q'), s('アプリ移行・Cowork契約・予約・コンテンツ保持', 'https://support.microsoft.com/en-us/microsoft-365-copilot/learning/changes-microsoft-copilot-app'), s('米国・カナダの週次上限と追加クレジット', copilotRegionalCreditsUrl), s('職場のAstraと従量課金', copilotAstraUrl), s('Claudeの提供条件', copilotClaudeUrl), s('GrokとMistral Large 4の提供条件・従量課金', copilotGrokMistralUrl)],
  },
  notebook: {
    country: '米国', countryNote: googleNote,
    price: '無料枠あり。日本のGoogle AI Plus ¥725/月、Pro ¥2,900/月等に利用枠を包含。独立の追加契約と一律に扱わない。税区分は購入画面。',
    japan: '日本の公式プランにGemini Notebookを掲載。Plus/Proで音声概要・ノートブック等の上限拡大。音声・動画の要約と、自由な映像生成は別。', japanStatus: 'available',
    sources: [googleCountry, googlePlans, s('改称・提供機能', 'https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/')],
  },
  dots: {
    country: '米国', countryNote: openaiNote,
    price: '個人のPlus（日本向けWebで月3,000円）・Proに含まれます。DotsからWorkやCodexに任せた作業も契約の利用枠を使います。Business Standard・Premiumは席種やワークスペースの条件があります。' + ' ' + chatgptDotsModelNote + ' ' + chatgptDotsEmailNote,
    japan: '日本などChatGPTの対応地域の18歳以上が対象。Plusは順次提供。EEA・英国・スイスにも拡大。組織利用はワークスペースの条件を確認。' + dotsMeetingNote, japanStatus: 'conditional',
    sources: [openaiCountry, openaiJapan, openaiPlans, s('日本向け料金・機能表', chatgptJapanPricingUrl), s('Dotsの年齢・対象プラン・組織条件', 'https://help.openai.com/en/articles/20001530-getting-started-with-your-dot'), s('Plusと提供地域の拡大', 'https://openai.com/ja-JP/index/bringing-dots-to-more-people-in-chatgpt/'), s('PlusのDotsを支えるモデル', chatgptDotsSystemCardUrl), s('Dotsの専用メールと返信先', chatgptDotsEmailUrl)],
  },
  muse: {
    country: '米国', countryNote: 'Meta Platformsの本社は米国Menlo Park。常時稼働する専用VMの所在地を示す表示ではない。',
    price: '調査や資料作成を無料枠から試せます。動画生成も無料枠で利用できます（上限あり）。公式USDはPower $20/月（週500Mトークン）、Maximum $100/月（週3B）。米国の事業者への電話代行は、米国のPower日10回・Maximum日20回、早期利用対象の一部Free日5回（同じ事業者は日2回まで）。日本の高度音声とは別の機能。日本円額は公式ヘルプに未掲載。地域・アカウント・購入経路別の最終額を確認。' + museEmberApiPricing,
    japan: '2026/10/23日本提供開始。iOS・Android・Web。11/6のSpacesはMuse提供地域へ展開し、自分用の予定表や管理画面を作れる。契約は18歳または成年・Metaアカウント。高度音声・Avatar・専用メール等の日本提供とは別。', japanStatus: 'available',
    sources: [metaCountry, s('Spacesの展開地域・専用画面', 'https://about.fb.com/news/2026/11/introducing-spaces-customize-muse-app/'), s('日本での提供開始・機能の地域差', 'https://about.fb.com/ja/news/2026/10/muse-personal-ai-agent-launches-in-japan/'), s('公式料金・週次枠・年齢条件', 'https://www.meta.com/help/subscriptions/1021145227643680/'), s('電話代行の対象地域と枠', musePhoneHelpUrl), s('Muse Ember 1.1の提供とAPI単価', museEmberDeveloperUrl), s('Meta研究ブログの無料期間', museEmberReleaseUrl), s('マネーフォワードMEの参照専用連携', 'https://prtimes.jp/main/html/rd/p/000001705.000008962.html')],
  },
  duet: {
    country: '米国', countryNote: claudeNote,
    price: '個人の対象プランに含まれる。Pro $20/月または年$200、Max $100/月、Ultra $200/月（税別・公式米ドル表示）。Claudeと枠を共有。',
    japan: claudeDuetAccess + ' DuetでもOpus 5.6とSonnet 5.6を順次提供。Enterpriseは申請制の非公開ベータ。' + duetEditNote, japanStatus: 'available',
    sources: [claudeCountry, claudePlans, s('Duetの正式提供', claudeDuetReleaseUrl), s('Duetの新モデル',claude56Url), s('Duetの対象契約・日本・利用枠', claudeDuetUrl)],
  },
  codex: {
    country: '米国', countryNote: openaiNote,
    price: 'ChatGPTの無料版に利用枠あり。日本向けWebではPlus（月3,000円）やPro（月16,800円から）で利用枠が増えます。Workと枠共有。追加クレジット・API認証は別条件、税・現地通貨は購入画面。',
    japan: '日本はChatGPT対応国。Codex CloudはFree/Go対象外。Plus対象者・Pro等でも段階提供・管理者設定を確認。端末内実行と推論の場所は別。', japanStatus: 'conditional',
    sources: [openaiCountry, openaiJapan, openaiPlans, s('日本向け料金・機能表', chatgptJapanPricingUrl), s('Codex利用プラン・Cloud条件', 'https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan'), s('Workとの料金共有', 'https://learn.chatgpt.com/docs/pricing')],
  },
  'claude-code': {
    country: '米国', countryNote: claudeNote,
    price: 'Claude Pro $20/月・年$200、Max $100/月、Ultra $200/月に枠を包含（税別）。Claudeの利用枠と共有。API認証経路は別。',
    japan: '日本はClaude対応国。対応OS・利用入口の差を確認。ローカルでコードを実行しても、端末内でモデル推論が完結することは意味しない。', japanStatus: 'available',
    sources: [claudeCountry, claudePlans, claudeJapan, s('Claude Code', 'https://claude.com/product/claude-code')],
  },
  cursor: {
    country: '米国', countryNote: '米国Anysphere提供。2026/8/14にSpaceXによる買収完了を公式発表。選択する他社モデルの開発国とは区別。',
    price: 'X Subscriptionの日本向けWeb月額：Plus ¥1,280（Grokの利用枠）、Premium ¥5,280、Super ¥17,800、Ultra ¥34,800。無料枠あり。税・手数料別。他社モデルはPremium以上で別従量課金。旧Pro/Pro+は既存契約用。',
    japan: '日本専用の公式提供国一覧は未確認。規約は18歳または成年以上、地域法・輸出規制に従う。利用画面で契約・モデル・決済を確認。', japanStatus: 'conditional',
    sources: [s('法人・米国住所・年齢', 'https://cursor.com/terms-of-service'), s('SpaceX買収完了', 'https://prod.cursor.com/blog/joining-spacex'), s('日本向け統合プラン価格', 'https://grok.com/plans'), s('現行プラン・追加課金', 'https://cursor.com/pricing'), s('新規販売と旧契約の区別', 'https://prod.cursor.com/docs/models-and-pricing')],
  },
};
