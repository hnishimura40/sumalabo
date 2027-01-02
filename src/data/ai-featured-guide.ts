// Checked 2026-11-15. Product capabilities, app access and model benchmarks are separate facts.
export const serviceModelsCheckedAt='2026-11-15';
export type Capability = {status:'yes'|'limited'|'no'; text:string; source:string};
const yes=(text:string,source:string):Capability=>({status:'yes',text,source});
const limited=(text:string,source:string):Capability=>({status:'limited',text,source});
const no=(text:string,source:string):Capability=>({status:'no',text,source});
export const capabilityLabels={yes:'○',limited:'△',no:'×'};
export const capabilityNames={yes:'対応',limited:'一部・別条件で対応',no:'標準機能に非対応'};
// Explicit negative statements and catalogue/scope judgements are not the same evidence.
export const negativeEvidence:Record<string,{basis:string;reason:string}>={
 'chatgpt.video':{basis:'公式の終了案内',reason:'SoraのWeb・アプリ・APIの終了を公式ヘルプに明記。'},
 'claude.image':{basis:'公式の非対応説明',reason:'写真・イラストは生成しないと公式ヘルプに明記。HTML/SVGの図解とは区別。'},
 'claude.video':{basis:'公式が生成方式を説明',reason:'Motionは映像生成モデルを使わず、文字・図形・画像をコードで動かすと明記。'},
 'chatgpt.music':{basis:'公式の有料プラン限定機能',reason:'作品用のBGM生成は有料プランが対象です。無料版の音声会話は含みません。'},
 'claude.music':{basis:'公式の機能一覧に専用機能がない',reason:'料金・機能一覧の音声モード、コード実行、ファイル作成を、専用の楽曲生成モデルとして数えない。'},
 'grok.music':{basis:'公式のモデル一覧に専用機能がない',reason:'公式一覧の文章・画像・動画・音声モデルと、独立した楽曲生成を区別。動画に含まれる音声はこの行の対象外。'},
 'copilot.music':{basis:'公式が素材の出所を説明',reason:'Createの動画BGMはMicrosoftの素材ライブラリと説明。既存BGMの追加を新曲の生成として数えない。'},
 'muse.music':{basis:'公式の機能一覧に専用機能がない',reason:'Muse公式の文書・画像・調査・タスク実行と、専用の楽曲生成を区別。他社アプリの操作やコードによる音声合成はこの行の対象外。'},
};
export const capabilityAxes=[
 {key:'free',label:'無料で使う',scope:'無料枠のある機能。使用量の上限を含む。'},
 {key:'files',label:'文章・資料を作る',scope:'文章作成、資料の読解、ファイル作成。'},
 {key:'research',label:'Webで調べる',scope:'学習済み知識への回答と、Web検索・調査を区別。'},
 {key:'image',label:'写真・イラスト生成',scope:'生成モデルによる画像。SVGやグラフの描画は別。'},
 {key:'video',label:'新しい映像を生成',scope:'生成モデルによる映像。素材編集やコードのアニメとは別。'},
 {key:'music',label:'歌・BGMを生成',scope:'専用の楽曲生成。歌詞・既存曲の再生・読み上げ・動画の音声は別。'},
 {key:'voice',label:'声で会話する',scope:'読み上げだけでなく、音声でやり取りする機能。'},
 {key:'automation',label:'閉じた後も仕事を続ける',scope:'バックグラウンドや予約実行。プラン・別アプリの違いも表示。'},
] as const;
export type CapabilityKey=typeof capabilityAxes[number]['key'];
const googlePlans='https://gemini.google/jp/subscriptions/?hl=ja';
const googleTasks='https://support.google.com/gemini/answer/17094507?hl=en';
const chatPlans='https://chatgpt.com/pricing/';
export const geminiNanoBanana3Url='https://blog.google/intl/ja-jp/company-news/technology/nano-banana-3/';
export const geminiWorkspaceAgentUrl='https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace';
export const geminiWorkspaceAgentNote='法人向けGeminiエージェントは、12月9日から新規のGoogle Workspace Business契約へ順次展開。Starterは専用Web・モバイル、Standard・PlusはWorkspaceアプリ内でも利用対象です。対象の既存契約へは今後順次展開。個人のGoogle One契約は今回の対象外で、繰り返す業務を任せるminisはプレビューです。';
export const geminiVideoHelpUrl='https://support.google.com/gemini/answer/16126339?hl=ja';
export const geminiVideoSummary='Omni 1.2 Flashで3〜10秒、AI Ultraでは最長15秒。';
export const heliumCyberNote='セキュリティ分野向けのGemini Helium for cyberは、GoogleのFairwindプログラムで承認されたアカウントが対象です。';
export const geminiHeliumUrl='https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/';
export const chatgptSoundUrl='https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex';
export const chatgptCodexPlanUrl='https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan';
export const chatgptSoundNote='すべての有料プランのWeb・デスクトップ版で、作品用の歌なしBGM、効果音、環境音、ナレーションを作れます。ChatGPTではWorkで高度な推論を有効にします。Codexでも利用できます。利用上限があり、Instant・API、歌唱や曲単体の生成は対象外です。';
export const chatgptVoiceUrl='https://help.openai.com/en/articles/20001274-chatgpt-voice';
export const chatgptDotsEmailUrl='https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email';
export const chatgptDotsEmailNote='Dotsの専用メールはPro・Businessに加え、Plusにも順次提供中です。受信箱を接続せずに、本人がメールや添付ファイルを転送して依頼できます。宛先やCcの相手にも返信することがあります。Enterpriseの管理者向けプレビューでは初期設定でオフです。';
export const dotsMeetingNote='Dotsの会議記録は、対象のBusiness・EnterpriseのMac版に順次提供。Enterpriseは管理者の有効化が必要です。';
export const chatgptDotsUrl='https://help.openai.com/en/articles/20001530-getting-started-with-your-dot';
export const chatgptDotsSystemCardUrl='https://deploymentsafety.openai.com/expanding-dots-to-chatgpt-plus';
export const chatgptDotsModelNote='OpenAIによると、Plusへの提供開始時は主にGPT-6.2 SolでDotsが動きます。';
export const copilotAstraUrl='https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-3-astra-in-microsoft-copilot/4583376';
export const copilotClaudeUrl='https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-anthropics-claude-opus-5-6-and-claude-sonnet-5-6-in-microsoft-co/4584239';
export const copilotGrokMistralUrl='https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-mistral-large-4-and-more-grok-availability-in-microsoft-copilot/4582112';
export const copilotModelNote='職場の対象アカウントでは、Word・Excel・PowerPoint・Cowork・Copilot StudioでGPT-6.3 Astraを選べます。Astraは従量課金で、Copilot ChatにはFrontierで順次提供。Claude Opus 5.6とSonnet 5.6もこれらのアプリとCopilot Chatに順次提供されます。Grokは同じアプリでFrontierに参加していない組織にも順次広がっています。Mistral Large 4はFrontier参加組織のCoworkで順次提供されます。GrokとMistral Large 4はどちらも利用量に応じてCopilot Creditsを消費します。利用できるモデルは地域や組織の管理者設定で変わり、Opus 5.6には組織によってデータ保持への明示的な同意が必要です。';
export const copilotRegionalCreditsUrl='https://support.microsoft.com/ja-jp/microsoft-365-copilot/understand-copilot-credits-microsoft-365';
export const geminiArgonApiUrl='https://aistudio.google.com/docs/deprecations#gemini-4-models';
export const geminiArgonApiNote='Google AI StudioではGemini 4 Argonを選べなくなりました。12月15日以降、既存プロジェクトからのArgon宛てのAPIリクエストはCarbonに転送され、Carbonの単価が適用されます。新規プロジェクトではArgonを呼び出せません。代わりにGemini 4 Carbonを指定します。';
export const geminiCachePricingUrl='https://aistudio.google.com/docs/caching#gemini-4-caching-pricing-changes';
export const geminiCachePricingNote='Googleは2027年1月12日からGemini 4 APIのキャッシュ書き込みを利用区分ごとの基本入力単価の1.25倍に変更予定です。読み出しは従来どおり95%割引で、既定の最低保持時間は5分です。リクエスト単位で書き込みを停止でき、Batch APIは今回の変更対象外です。';
export const geminiTranscribeApiUrl='https://aistudio.google.com/docs/pricing#gemini-transcribe-1';
export const geminiTranscribeApiNote='APIに録音用のGemini Transcribe 1とリアルタイム用のGemini Transcribe Live 1が登場。どちらもAPI無料枠があり、有料の公式試算はそれぞれ約$0.0032/分と約$0.0064/分です。';
export const geminiLiveModelsUrl='https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/';
export const claudeFilesUrl='https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude';
export const claudeSheetsUrl='https://support.claude.com/en/articles/18324300-get-started-with-claude-sheets';
export const claudeBoardUrl='https://support.claude.com/en/articles/18324319-get-started-with-claude-whiteboards';
export const claude56Url='https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6';
export const claudeHolidayUrl='https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion';
export const claudeHolidayNote='年末特典（日本時間）は、2026年12月22日午前3時より前に作成した個人アカウントのうち、対象のPro・Max・Ultraで適用。12月22日午前4時から2027年1月4日午前9時まで、5時間枠と週次枠の消費が通常の半分になります。5時間枠のない認証済みUltraは週次枠のみ。無料版・API・使用クレジットは対象外です。既存の対象契約に付いた1回分のリセットは、2026年12月25日午後4時59分（日本時間）で終了しました。';
export const claudeArtifactsUrl='https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them';
export const claudeSpeechUrl='https://claude.com/resources/articles/talk-instead-of-type';
export const claudeVoiceUrl='https://support.claude.com/en/articles/11101966-use-voice-mode';
export const claudeQuickWriteUrl='https://support.claude.com/en/articles/18981055-use-quick-write-in-claude-desktop';
export const claudeTranslationUrl='https://support.claude.com/en/articles/19080023-use-live-translation';
export const claudeSonnetTransitionUrl='https://support.claude.com/en/articles/18537562-claude-sonnet-4-6-is-leaving-the-model-selector-and-model-list';
export const claudeSonnetTransitionNote='Sonnet 4.6は12月8日にFree・Pro・Max・UltraのチャットとCoworkの選択肢から外れました。12月17日にはPro・Max・UltraのClaude Codeでも選べなくなりました。切り替え当時の推奨先はSonnet 5.5でした。Team・EnterpriseとClaude Platform APIでは4.6の提供が続きます。';
export const claudeDuetUrl='https://support.claude.com/en/articles/17631495-get-started-with-claude-duet';
export const claudeDuetReleaseUrl='https://claude.com/resources/articles/claude-duet-waitlist-lifted';
export const duetEditNote='Pro・Max・Ultra・Teamでは、Duetの通話中に開いている文書やスライドを声で編集できます（ベータ）。変更は自動保存され、共有相手にもすぐ反映されます。';
export const claudeDuetAccess='日本請求のPro・Max・Ultraで待機リストなし。対応地域のTeamでは原則有効で、組織設定による例外があります。Claudeと利用枠を共有し、朝の要約などの自動チェックは週次枠だけを消費します。';
export const chatgptAstraUrl='https://openai.com/index/introducing-gpt-6-3-astra/';
export const chatgptAstraApiUrl='https://developers.openai.com/api/docs/models/gpt-6.3-astra';
export const chatgptAstraWorkNote='PlusではWeb・スマホ・デスクトップで、ChatとWorkを一つの会話で使えます。Proと対象のセルフサービス契約のBusinessも対応。統合後は同じ会話でGPT-6.2 SolやGPT-6.3 Astraを選べます。タブが別なら、対象の有料プランでAstraを使う入口はWorkかCodexです。';
export const chatgptSharedUsage='ChatGPTとCodexの利用枠が共通のプランでは、Instantのテキスト回答は枠を消費しません。自動で高度な推論に切り替わった部分や画像生成は枠を使います。残量と回復時刻は「設定」の「使用状況」で確認できます。';
export const chatgptAstraUsageNote='標準速度のGPT-6.3 Astraは、対象のPlus・Pro・Businessで、同じ契約のGPT-6.2 Astraに比べて契約に含まれる使用量が約3倍。実行できる回数は作業によって変わり、標準速度の購入済みクレジットは両モデルで同じ単価です。';
export const chatgptAstraApiNote='APIのGPT-6.3 Astraのコンテキスト上限は105万トークン。100万テキストトークン当たり標準で入力$8・出力$40。入力272,000トークン超ではリクエスト全体に入力$16・出力$60を適用します。';
export const claudeAppleWatchUrl='https://support.claude.com/en/articles/18637277-use-claude-for-apple-watch';
export const chatgptJapanPricingUrl='https://chatgpt.com/ja-JP/pricing/';
export const chatgptChatModelsUrl='https://help.openai.com/en/articles/20001354-gpt-6-and-other-models-in-chatgpt';
export const chatgptModelReleaseNotesUrl='https://help.openai.com/en/articles/9624314-model-release-notes';
export const chatgptLegacyModelNote='OpenAIは12月23日、対象の有料ユーザー向けにChatのGPT-5.6 SolとWorkのGPT-5.6 Sol・Terraの提供を終了したと発表しました。ChatGPTでログインしたCodexでは、代替モデルを使える場合、対象の会話で次に送信するとGPT-5.6 SolはGPT-6.2 Solに、GPT-5.6 TerraはGPT-6.1 Terraに切り替わります。予約タスクやスクリプトで旧モデルを指定している場合は設定を見直してください。GPT-5.6 LunaはWorkとCodexで引き続き使えます。Daybreak BlueではSol・Terra、推論先がUAEの組織では当面Terraも利用できます。APIには影響しません。';
export const museGlimmerUrl='https://research.meta.ai/blog/muse-glimmer-1-5';
export const museEmberReleaseUrl='https://research.meta.ai/blog/muse-ember-1-1';
export const museEmberDeveloperUrl='https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1';
export const museEmberApiPricing='Muse Ember 1.1はMuse CodeとMeta Model APIで提供。Metaが案内した開発者向けの無料期間は2026年12月8日〜15日です。Museアプリの無料枠とは別です。Meta Model APIの通常単価は100万トークン当たり入力$0.07、出力$0.35、キャッシュ済み入力$0.002。長文入力の追加単価なし。';
export const musePhoneHelpUrl='https://www.meta.com/help/superintelligence/1355022073359111/';
export const chatgptLunaNote='通常ChatのFree・GoはGPT-6 Lunaが既定です。';
const chatTools='https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview';
const claudePlans='https://claude.com/ja/pricing';
const claudeImages='https://support.claude.com/en/articles/9002504-can-claude-produce-images';
const claudeMotion='https://support.claude.com/en/articles/17454997-get-started-with-claude-motion';
const grokTools='https://docs.x.ai/grok/overview';
const grokFaq='https://docs.x.ai/grok/faq';
const copilotTools='https://support.microsoft.com/en-us/microsoft-365-copilot/learning/changes-microsoft-copilot-app';
const copilotCreate='https://support.microsoft.com/en-au/microsoft-365-copilot/frequently-asked-questions-about-create-in-the-microsoft-365-copilot-app';
export const museVideoUrl='https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/';
const museTools='https://ai.meta.com/muse/';
const musePlans='https://www.meta.com/help/subscriptions/1021145227643680/';
const museJapan='https://about.fb.com/ja/news/2026/10/muse-personal-ai-agent-launches-in-japan/';
export const capabilityFacts:Record<string,Record<CapabilityKey,Capability>>={
 gemini:{
  free:yes('会話・画像編集・Deep Research・Liveに無料枠',googlePlans),
  files:yes('文章・資料の読解、Canvasで作成',googlePlans),
  research:yes('Deep ResearchでWebを調査',googlePlans),
  image:yes('Nano Banana 3で生成・部分編集。無料枠を含む対象へ順次提供',geminiNanoBanana3Url),
  video:yes(geminiVideoSummary+'AI Plus以上・18歳以上',geminiVideoHelpUrl),
  music:yes('Lyriaで歌・インスト。18歳以上・生成枠あり','https://gemini.google/overview/music-generation/'),
  voice:yes('Gemini Liveの音声会話にGemini 4 Liveを順次提供',geminiLiveModelsUrl),
  automation:yes('Tasksは日本で無料枠あり。18歳以上・個人アカウント',googleTasks),
 },
 chatgpt:{
  free:yes('通常会話、画像・調査・Workに制限付き無料枠',chatPlans),
  files:yes('文章・ファイル分析。統合後は会話の続きで資料を作成。別タブならWork',chatTools),
  research:yes('Search・Deep Research。無料枠もあり',chatPlans),
  image:yes('画像の生成・編集。無料枠あり',chatTools),
  video:no('SoraはWeb・アプリ2026年4月26日、API2026年9月24日に終了','https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation'),
  music:limited('有料版のWork（高度な推論）・Codexで作品用の歌なしBGM。歌唱・曲単体は×',chatgptSoundUrl),
  voice:yes('Live 1.2を順次提供。無料・Goは音声のみ。Plus・Proはスマホでカメラや画面も共有',chatgptVoiceUrl),
  automation:limited('無料の予約タスクと、18歳以上のPlus・Pro向けDotsを区別',chatgptDotsUrl),
 },
 claude:{
  free:yes('標準はSonnet 5.6。Web検索・ファイル作成に加え、Sheets・Whiteboardsも無料枠へ順次提供',claudePlans),
  files:yes('Artifactsで文書・スライド・表・ホワイトボードを編集',claudeArtifactsUrl),
  research:yes('Web検索。ResearchはPro以上',claudePlans),
  image:no('写真・イラスト生成なし。SVGの図解は作れる',claudeImages),
  video:no('生成映像なし。Motionはコードのアニメ・法人向け',claudeMotion),
  music:no('専用の楽曲生成なし。歌詞や作曲コードは別',claudePlans),
  voice:yes('日本語で音声会話。スマホの対面翻訳はPro・Max・Ultraのベータ版',claudeSpeechUrl),
  automation:yes('Coworkの予約実行と別アプリDuet。日本の対象有料契約',claudeDuetUrl),
 },
 grok:{
  free:yes('会話・音声の無料枠。有料枠終了後も別枠で使える',grokFaq),
  files:yes('文章・PDF・表計算・画像などを分析',grokFaq),
  research:yes('WebとXを検索。出典・元投稿もたどれる','https://x.ai/grok'),
  image:yes('Imagineで生成・編集。利用枠あり',grokTools),
  video:yes('Imagineで映像を生成・編集。新規Premium以上','https://x.ai/pricing'),
  music:no('独立した楽曲生成なし。動画の音声とは別','https://docs.x.ai/developers/models'),
  voice:yes('音声で会話。無料枠あり',grokFaq),
  automation:limited('別アプリGrok Bot。新規Premium以上','https://docs.x.ai/x-subscription/grok-bot'),
 },
 copilot:{
  free:yes('チャット・画像生成・ファイル添付。容量上限あり',copilotTools),
  files:yes('文章・添付資料。Officeアプリ連携は対象契約','https://www.microsoft.com/en-us/copilot/solutions/individuals'),
  research:yes('Web検索、対象契約でResearcher', 'https://www.microsoft.com/en-us/copilot/solutions/individuals'),
  image:yes('画像を生成・編集。無料枠あり',copilotTools),
  video:limited('短い生成映像は米国Frontier。素材編集はClipchamp','https://support.microsoft.com/en-us/microsoft-365-copilot/create-ai-generated-short-clips-in-the-microsoft-365-copilot-app'),
  music:no('新曲の生成なし。CreateのBGMは素材ライブラリ',copilotCreate),
  voice:limited('Copilot Voice。対象Microsoft契約・地域・段階提供','https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-voice-features-in-microsoft-365-copilot'),
  automation:limited('個人CoworkはPremium・Proのプレビュー。移行した予約は再有効化','https://support.microsoft.com/en-us/microsoft-365-copilot/learning/changes-microsoft-copilot-app'),
 },
 muse:{
  free:yes('AI秘書のタスク実行を無料で開始。上限後は回復待ち可',musePlans),
  files:yes('文書作成、予定・メールや調べものを依頼',museTools),
  research:yes('専用ブラウザで調査・監視、アプリとも連携',museTools),
  image:yes('Muse Image 2で画像の生成・編集',museVideoUrl),
  video:yes('Muse Video 2。無料枠で音声付き動画を生成・編集。1クリップ最長30秒、生成上限あり',museVideoUrl),
  music:no('Museの標準機能に専用の楽曲生成なし',museTools),
  voice:limited('高度音声は日本での提供を別途案内',museJapan),
  automation:yes('無料枠から。アプリを閉じてもクラウドで継続',museTools),
 },
};

export const serviceModelRows=[
 {id:'gemini',name:'Gemini',models:'無料：自動選択／AI Plus：Helium／Pro：Neonも利用可／Ultra：Carbonも利用可',access:'無料でも質問に応じてHeliumが自動で選ばれます。日本のAI PlusはHelium、ProはHeliumとNeon、UltraはさらにCarbonも利用できます。',media:'画像：Nano Banana 3（順次）／動画：Gemini Omni 1.2 Flash／音楽：Lyria 3.5／音声：Gemini 4 Live（順次）',note:'日本の個人向けプランで確認。Live TranslateはGoogle翻訳や対象のMeet等で順次提供。Nano Banana 3はGeminiアプリの無料枠を含む対象に順次展開。APIではTranscribe 1とTranscribe Live 1を追加。' + geminiArgonApiNote + ' ' + heliumCyberNote,checkedAt:'2026-12-24',source:googlePlans,extraSource:geminiHeliumUrl},
 {id:'chatgpt',name:'ChatGPT',models:'無料・Go：GPT-6 Luna／対象の有料プラン：GPT-6.2 Sol・GPT-6.3 Astraなど／PlusのDots：提供開始時は主にGPT-6.2 Sol',access:chatgptAstraWorkNote + ' 統合画面の「Pro」は推論の強さです。旧Chatのモデル名「GPT-6 Pro」とは意味が異なります。',media:'音声はLive 1.2を順次提供。無料・Goは音声のみ、Plus・ProはiOS・Androidでカメラや画面も共有。Plus・Pro・Business・Enterpriseの対象Work・Codexで、添付した動画・音声を分析。動画生成のSoraは提供終了。'+chatgptSoundNote,note:chatgptLunaNote+' '+chatgptDotsModelNote+' '+chatgptLegacyModelNote+' 外部ベンチマークはAPIモデルの評価です。',checkedAt:'2026-12-25',source:chatgptChatModelsUrl,extraSource:chatgptAstraUrl},
 {id:'claude',name:'Claude',models:'無料の標準：Sonnet 5.6／Pro以上：Opus 5.6も選択可／Haiku 5.5・Fable 5.2',access:'資料の要約は無料のSonnet 5.6から。複雑なコードや長い作業には有料のOpus 5.6も選べます。FableはProでは使用クレジット、Max・Ultraでは週次枠の最大半分。',media:'図解：HTML/SVG。個人の有料版は3D Buildsで立体モデルを作成（ベータ）。Motionは法人向けのコードによるアニメ。写真生成は×。',note:'APIクレジットはアプリの利用枠と別です。'+claudeSonnetTransitionNote,checkedAt:'2026-12-22',source:'https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings',extraSource:'https://claude.com/ja/pricing'},
 {id:'grok',name:'Grok',models:'Grok 4.7',access:'会話・コードを担当。推論量はlow〜xhigh。画像・映像には別モデルを使う。',media:'画像：Grok Imagine Image 2.0／動画：Video 1.5／音声：Voice',note:'Web・X検索は検索ツールで情報を取得する。',source:'https://docs.x.ai/developers/models'},
 {id:'copilot',name:'Copilot',models:'職場向けにGPT-6.3 Astra、Claude Opus 5.6・Sonnet 5.6、Grok、Mistral Large 4',access:'地域と管理者の設定により順次提供。Astraは従量課金です。Copilot ChatのAstra、ResearcherのModel Council、CoworkのMistral Large 4は先行提供プログラムのFrontierが対象です。GrokはFrontier以外にも拡大中。GrokとMistral Large 4は従量制でCopilot Creditsを使います。',media:'画像作成／Clipchamp素材編集／生成クリップは米国先行',note:'Opus 5.6は組織によってデータ保持への同意が必要です。無料版や個人向けプランで同じモデルを選べるとは限りません。',checkedAt:'2026-12-31',extraSource:copilotClaudeUrl,source:'https://support.microsoft.com/en-us/microsoft-365-copilot/use-model-council-with-researcher-in-microsoft-365-copilot'},
 {id:'muse',name:'Muse',models:'公開設計：Muse Spark 1.3／開発者向け：Wonder・Wonder Full・Ember 1.1／端末向け：Glimmer 1.5',access:'11/6からWonderを使って学習した専用モデルをMuse・Meta AIへ順次導入。WonderはAPI・Muse Code、Wonder FullはMuse Codeで提供。Ember 1.1はMuse CodeとMeta Model APIで公開。',media:'Muse Image 2で画像を生成・編集。Muse Video 2は音声付きで1クリップ最長30秒。画像や動画を参考に続きを作れます。',note:'Glimmer 1.5は自分の端末に導入できる公開モデルです。アプリのタスクを処理するモデルや開発者向けAPIとは利用方法が異なります。',checkedAt:'2026-12-28',source:'https://research.meta.ai/blog/specialized-models-for-muse-and-metaai',extraSource:'https://about.fb.com/news/2026/10/introducing-muse-wonder-models/'},
];

export const serviceStories:Record<string,{headline:string;question:string;answer:string;tryIt:string;boundary:string;source:string}>={
 gemini:{headline:'画像・動画・音楽を、一つの入口で。',question:'旅行の写真から、紹介動画もBGMも作りたい！ AIを何個も契約するの？',answer:'Geminiは、画像のNano Banana 3、動画のGemini Omni、曲のLyriaへ進めるのが選びどころ。相談だけで終わらず、作品づくりへつなげやすいよ。Googleの資料やメールと使う人にも入口がまとまる。',tryIt:'例えば「この写真をもとに旅行紹介の構成を考えて。次に画像、動画、BGMを作りたい」と順番に頼む。',boundary:'無料でも質問によってはHeliumが選ばれるよ。Nano Banana 3は無料枠にも順次提供。動画も曲も18歳から。旅行の写真を動画にするならAI PlusやProで最長10秒、Ultraなら15秒まで作れるよ。',source:googlePlans},
 chatgpt:{headline:'調べる → 考える → 成果物にする。',question:'調べた内容を説明資料にして、発表用の動画にBGMも付けられる？',answer:'SearchやDeep Researchで調べて、表や画像入りの資料にできるよ。有料版ならパソコンのWorkで高度な推論を選んで、「説明中は静かに、最後に明るいBGMを」と頼めるよ。歌入りの曲を作るならGeminiも見てね。',tryIt:'例えば「3案を調べ、根拠付きの比較表を作り、家族向けの説明資料にして」と依頼をつなぐ。',boundary:'ChatとWorkが一つになった画面なら、そのまま「表をスライドにして」と頼めるよ。タブが分かれていたらWorkを選んでね。18歳以上のPlus・ProはDotsを使える対象。Plusには順次提供中。利用枠が共通なら、高度な推論やCodexでの作業は同じ枠を使うよ。会議をその場で文字にする機能は、対象のBusiness・EnterpriseのMac版向けだよ。専用メールはPlusにも順次届くよ。例えば予約メールを転送して「キャンセル期限の前日に教えて」と頼めるんだ。自分だけで確認したいときは、宛先にDotsだけを入れてね。SpaceはFreeでは開けず、APIクレジットでアプリの上限は増えない。スマホで画面を見せながら相談するならPlus・Proだよ。動画を作るSoraは終了済み。',source:chatPlans},
 claude:{headline:'長い資料を読み、文章と資料を仕上げる。',question:'手元の資料を読んで、筋の通った説明や、使えるファイルにしてほしい。',answer:'まず無料のSonnet 5.6に資料の数字を抜き出してもらおう。Sheetsで表にして、説明の順番をWhiteboardsで考えてみよう。どちらも無料プランに順次届いているよ。話す順番が決まったらSlidesで仕上げよう。',tryIt:'例えば「この資料の矛盾を整理して、結論・根拠・未記載の点を分けた報告書にして」と頼む。',boundary:'無料のホワイトボードは自分専用だから、人に見せるならスライドにまとめてね。写真・イラスト生成は×。Motionは法人プランでコードを使って動きをつける機能だよ。日本の有料契約なら、予定やメールを見て仕事を続ける別アプリのDuetも選べるよ。朝の要約は週の利用枠を使うよ。Duetで「見出しを短くして」と声で頼むと、共有中の資料もすぐ変わるから、まず自分用のコピーで試してね。複雑な作業でOpus 5.6を選びたいならProから。年末特典で消費が半分になるのは対象の利用枠だけ。Max・UltraのAPIクレジットでアプリの上限は増えないよ。',source:'https://claude.com/ja/pricing'},
 grok:{headline:'Xの今を調べて、画像・映像へ。',question:'いまXで何が話題？ 元の投稿や公式発表までたどって確かめたい。',answer:'GrokはWebとXを検索でき、Imagineの画像・動画生成も同じサービスから使える。話題を集めて背景を整理したり、見つけた題材を創作につなげたい人に向いているよ。',tryIt:'例えば「この話題の元投稿と公式発表を分け、事実と感想を整理して」と頼む。',boundary:'検索した投稿が正しいとは限らない。常時稼働のGrok Botは別アプリで、新規契約ではPremium以上。Premiumで「14日間無料」と表示されたら、体験後の月額と更新日も見てね。日本向けWebの通常月額は5,280円で、税・手数料は別だよ。',source:'https://grok.com/plans'},
 copilot:{headline:'いつものWord・Excel・PowerPointのそばで。',question:'新しいAI画面へコピーするより、いつもの仕事のファイルと一緒に使いたい！',answer:'Copilotの選びどころはMicrosoft 365との近さ。表計算の数字を読み、文書へまとめ、プレゼンにする仕事で、アプリと契約の組合せから選べる。対象契約のResearcherやCoworkも使い分けよう。',tryIt:'例えば「売上表の変化を説明し、会議用の要点とスライドの構成を作って」と、対象のアプリで頼む。',boundary:'職場のExcelで選べるモデルは管理者の設定で変わるよ。GPT-6.3 Astraは使った分だけ料金がかかるよ。職場のGrokとCoworkのMistral Large 4も、使った分だけCopilot Creditsを消費するよ。個人Coworkの実行はPremium・Proのプレビューで、Personal・Familyでは使えない。旧Tasksから移った予約は自分で再有効化しよう。米国・カナダの週次上限や米国の追加クレジットには地域条件があるよ。',source:'https://www.microsoft.com/en-us/copilot/solutions/individuals'},
 muse:{headline:'無料から、動き続けるAI秘書を持つ。',question:'「調べておいて」を無料で頼めて、アプリを閉じても続けてくれるの？',answer:'うん。旅行の候補や商品の価格を調べて、結果をまとめてくれるよ。アプリを閉じても、クラウドで調査を続けられるんだ。無料枠で動画作りも試せるよ。',tryIt:'例えば「旅行の候補を調べておいて」「この商品の価格を見守って」と依頼する。重要な送信や購入は本人の確認を挟む。',boundary:'無料は使用量上限あり。上限後は回復を待つか有料へ。無料枠の固定トークン数は公表されていない。電話代行の案内は米国の事業者宛てで、無料は一部の早期利用者が対象。日本向けの高度音声は別案内。12月8日〜15日の無料キャンペーンは開発者向けのEmber 1.1の話だよ。端末で動かすGlimmer 1.5を自分で入れなくても、Museアプリは無料枠から試せるよ。',source:museTools},
};
