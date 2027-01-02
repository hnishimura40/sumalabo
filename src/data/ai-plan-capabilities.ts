import {chatgptSoundUrl,geminiVideoHelpUrl,geminiVideoSummary,chatgptVoiceUrl,claudeSpeechUrl,claudeBoardUrl,claudeDuetUrl,chatgptDotsUrl,geminiLiveModelsUrl,geminiNanoBanana3Url,capabilityAxes,capabilityFacts,type Capability,type CapabilityKey} from './ai-featured-guide';

// Individual accounts in Japan. No trials, API credits, external plugins or student offers.
// Shared product negatives retain their scope/evidence in ai-featured-guide.ts.
export const planCapabilitiesCheckedAt='2026-11-18';
export const planCapabilityAxes=capabilityAxes.filter(axis=>axis.key!=='free');
export const comparisonPlans=[
 {id:'free',title:'無料で、どこまでできる？',label:'無料で比べる',intro:'通常の無料枠で使える機能を比較。期間限定の無料体験や、外部サービスの有料機能は含めません。'},
 {id:'paid',title:'有料にすると、何が変わる？',label:'有料で比べる',intro:'利用量の拡大と、有料で使える機能を比較。下の価格は代表例で、すべての○がその価格に含まれるわけではありません。必要なプランは各欄に表示しています。'},
] as const;
type Plan=typeof comparisonPlans[number]['id'];
type PlanFacts=Record<Exclude<CapabilityKey,'free'>,Capability>;
const fact=(status:Capability['status'],text:string,source:string):Capability=>({status,text,source});
const yes=(text:string,source:string)=>fact('yes',text,source);
const no=(text:string,source:string)=>fact('no',text,source);
const limited=(text:string,source:string)=>fact('limited',text,source);
const google='https://support.google.com/gemini/answer/16275805?hl=en';
const googleTasks='https://support.google.com/gemini/answer/17094507?hl=en';
const chat='https://chatgpt.com/pricing/';
const chatTasks='https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt';
const claude='https://claude.com/ja/pricing';
const grok='https://x.ai/pricing';
const copilot='https://support.microsoft.com/en-us/microsoft-365-copilot/learning/changes-microsoft-copilot-app';
const copilotVoice='https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-voice-features-in-microsoft-365-copilot';
const muse='https://www.meta.com/help/subscriptions/1021145227643680/';
export const planCapabilities:Record<Plan,Record<string,PlanFacts>>={
 free:{
  gemini:{...capabilityFacts.gemini,
   files:yes('文章・資料の読解、Canvas。無料枠内',google),
   research:yes('検索・Deep Research。無料枠内',google),
   image:yes('Nano Banana 3で画像生成・編集。無料枠に順次提供',geminiNanoBanana3Url),
   video:no('Geminiアプリの動画生成はAI Plus以上・18歳以上',geminiVideoHelpUrl),
   music:yes('Lyriaで音楽生成。無料枠内・18歳以上',google),
   voice:yes('Gemini Liveは無料枠あり。Gemini 4 Liveは順次提供',geminiLiveModelsUrl),
   automation:yes('日本はTasksに無料枠。18歳以上・個人アカウント',googleTasks),
  },
  chatgpt:{...capabilityFacts.chatgpt,
   files:yes('文章・添付資料・デスクトップWorkに無料枠。Spaceの共有ページは開けない',chat),
   research:yes('検索・Deep Researchに無料枠',chat),
   image:yes('画像生成に無料枠',chat),
   music:no('作品用のBGM生成は有料プラン限定',chatgptSoundUrl),
   voice:yes('Live 1.2 Quipで音声会話。カメラ・画面共有は×',chatgptVoiceUrl),
   automation:limited('予約タスクは同時3件・1日1回まで。実行時刻は時間帯で指定',chatTasks),
  },
  claude:{...capabilityFacts.claude,
   files:yes('標準はSonnet 5.6。Docs・Slidesのほか、Sheets・Whiteboardsも順次提供。無料のボードは共有不可',claudeBoardUrl),
   research:yes('Web検索。ResearchはPro以上',claude),
   voice:yes('音声会話とPCの音声入力（Quick writeベータ）。対面翻訳は×',claudeSpeechUrl),
   automation:no('タスクの委託・予約実行はPro以上',claude),
  },
  grok:{...capabilityFacts.grok,
   files:yes('文章・資料分析。無料の会話枠内','https://docs.x.ai/grok/faq'),
   research:yes('Web・X検索。無料の会話枠内','https://x.ai/grok'),
   image:yes('Imagineの画像生成に制限付き無料枠',grok),
   video:no('動画生成は無料プランの対象外',grok),
   voice:yes('音声会話に無料枠','https://docs.x.ai/grok/faq'),
   automation:no('常時動くGrok BotはPremium以上',grok),
  },
  copilot:{...capabilityFacts.copilot,
   files:yes('文章・ファイル添付。無料枠内',copilot),
   research:yes('Web検索。Researcherは対象有料契約',copilot),
   image:yes('画像生成・編集。無料枠内',copilot),
   video:no('生成クリップは対象有料契約・米国Frontier',capabilityFacts.copilot.video.source),
   voice:no('現行の音声機能は対象Microsoft契約が必要',copilotVoice),
   automation:no('個人向けCoworkはPremium・Proのプレビュー',copilot),
  },
  muse:{...capabilityFacts.muse,
   video:yes('Muse Video 2で音声付き動画を無料で作成。生成上限あり',capabilityFacts.muse.video.source),
   files:yes('文書作成・タスク実行。無料の使用量内',muse),
   research:yes('ブラウザで調査・監視。無料の使用量内',capabilityFacts.muse.research.source),
   image:yes('画像生成。無料の使用量内',capabilityFacts.muse.image.source),
   automation:yes('無料枠から。アプリを閉じてもクラウドで継続',capabilityFacts.muse.automation.source),
  },
 },
 paid:{
  gemini:{...capabilityFacts.gemini,
   files:yes('AI PlusはHelium、ProはNeon、UltraはCarbon等。利用量も拡大','https://gemini.google/jp/subscriptions/?hl=ja'),
   research:yes('AI Plus以上：調査の利用量を拡大',google),
   image:yes('Nano Banana 3を順次提供。AI Plus以上は画像の利用枠を拡大',geminiNanoBanana3Url),
   video:yes(geminiVideoSummary+'AI Plus以上・18歳以上',geminiVideoHelpUrl),
   music:yes('AI Plus以上：音楽生成の利用量を拡大。18歳以上',google),
   voice:yes('Gemini Liveは有料でも利用可。Gemini 4 Liveは順次提供',geminiLiveModelsUrl),
   automation:yes('日本は無料からTasks対応。有料は利用枠を拡大',googleTasks),
  },
  chatgpt:{...capabilityFacts.chatgpt,
   files:yes('Plus・ProはChatとWorkを一つの会話で利用可。統合後は中程度以上の推論でクラウド上のファイルを作成・編集。Spaceのページ・スライド作成は18歳以上の対象者に順次提供','https://help.openai.com/en/articles/6825453-chatgpt-release-notes'),
   research:yes('Plus以上：Deep Researchの枠を拡大',chat),
   image:yes('Plus以上：画像生成の利用枠を拡大',chat),
   music:limited('全有料プランのWeb・デスクトップ版。Work（高度な推論）かCodexで作品用の歌なしBGM。歌唱・曲単体は×',chatgptSoundUrl),
   voice:yes('Goは音声のみ。Plus・ProはiOS・Androidでカメラや画面も共有（順次提供）',chatgptVoiceUrl),
   automation:yes('Dotsは日本のPlus・Pro（18歳以上）が対象。専用メールはPro・Businessに加えPlusにも順次提供。会議記録は対象のBusiness・EnterpriseのMac版に順次提供',chatgptDotsUrl),
  },
  claude:{...capabilityFacts.claude,
   files:yes('Pro以上はOpus 5.6も選択可。資料編集と作業の委任に加え、3D Buildsで立体モデルを作成（ベータ）',claude),
   research:yes('Pro以上：Web検索に加えResearch',claude),
   voice:yes('Pro・Max・Ultraはスマホで対面翻訳（ベータ）。音声で資料作成も依頼できる',claudeSpeechUrl),
   automation:yes('Pro以上：Coworkの予約。日本請求のPro・Max・UltraはDuetの通話中に文書やスライドを音声編集可（ベータ）',claudeDuetUrl),
  },
  grok:{...capabilityFacts.grok,
   files:yes('Plus以上：会話・ファイル分析の利用枠を拡大',grok),
   research:yes('Plus以上：Web・X検索の利用枠を拡大',grok),
   image:yes('Plus以上：Imagineの利用枠を拡大',grok),
   video:yes('動画生成はPremium以上。日本のWeb通常月額は¥5,280から（税・手数料別）。月払いで14日間無料の表示例あり','https://grok.com/plans'),
   voice:yes('Plus以上：音声の利用枠を拡大',grok),
   automation:yes('Grok BotはPremium以上。日本のWeb月額は¥5,280から（税・手数料別）','https://docs.x.ai/x-subscription/grok-bot'),
  },
  copilot:{...capabilityFacts.copilot,
   files:yes('対象Microsoft 365契約：Office連携と利用枠を拡大',copilot),
   research:yes('対象契約：Researcherなど。個人・法人で範囲別',capabilityFacts.copilot.research.source),
   image:yes('対象Microsoft 365契約：画像の利用枠を拡大',copilot),
   video:limited('対象有料契約でも生成クリップは米国Frontier。日本は対象外',capabilityFacts.copilot.video.source),
   voice:limited('対象Microsoft契約・地域・段階提供',copilotVoice),
   automation:limited('個人CoworkはPremium・Proのプレビュー。旧Tasksから移行した予約は再有効化が必要',copilot),
  },
  muse:{...capabilityFacts.muse,
   video:yes('Muse Video 2。1クリップ最長30秒。動画の上限は画面で確認',capabilityFacts.muse.video.source),
   files:yes('Power・Maximum：文書やタスクの使用量を拡大',muse),
   research:yes('Power・Maximum：調査・監視に使う量を拡大',muse),
   image:yes('Power・Maximum：画像等に使う量を拡大',muse),
   automation:yes('Power・Maximum：継続タスクの使用量を拡大',muse),
  },
 },
};
