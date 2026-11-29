// Representative individual plans, not the lowest or every available paid tier.
// Price/free-limit review is separate from the older feature and benchmark snapshots.
export const featuredPricingCheckedAt='2026-11-29';
// Reference JPY conversion only where the official page shows USD only (re-checked 2026-11-28).
export const featuredFxNote='参考換算は、公式ページに円価格の表示がないClaude・Grokのみ。三菱UFJリサーチ＆コンサルティング公表の2026-11-27の米ドル仲値（TTS 160.39円・TTB 158.39円の平均 159.39円）で計算し、10円単位に丸めた目安です。税・決済手数料・為替変動で実際の請求額は変わります。ChatGPT PlusとMuse Powerは公式案内で月$20を確認。日本円での請求額は地域・税・購入経路の表示を確認してください。';
export const featuredPricing:Record<string,{free:string;paid:string;example:string;source:string}>={
 gemini:{free:'文章・相談、画像の生成と編集、Deep Research、Liveを無料枠で使える。',paid:'利用量と上位モデルを拡大。AI Plusから動画生成、ProはGemini 4 Neon、UltraはCarbonやNeonの上位アクセス。',example:'AI Plus ¥725/月',source:'https://gemini.google/jp/subscriptions/?hl=ja'},
 chatgpt:{free:'文章・相談に加え、画像生成・調査・デスクトップ版Workなどを制限付きの枠で試せる。',paid:'PlusからChat向けGPT-6.2を順次提供し、調査・画像等の枠を拡大。Spaceは18歳以上に順次提供。ProはAPIクレジット付き。常時秘書Dots（アプリを閉じても用事を進めるOpenAIのAI秘書）は対象Proの別入口。',example:'Plus $20/月',source:'https://chatgpt.com/pricing/'},
 claude:{free:'文章・資料の作成、Web検索、ファイル作成、Artifactsを使用量の上限内で使える。',paid:'ProからCowork・CodeやSheets・Whiteboards（ベータ）を利用可。Max・UltraはAPIクレジット付き。アプリの使用量とは別枠。',example:'Pro $20/月（税別・参考換算 約3,190円）',source:'https://claude.com/ja/pricing'},
 grok:{free:'会話・音声・画像生成に無料枠。新規X Subscriptionの無料プランに動画生成は含まれない。',paid:'有料は4段階：Plus $8（基本の利用量）・Premium $30（4倍）・Super $100（15倍）・Ultra $200（50倍）。動画生成・Grok BotはPremium以上で、Plusは対象外。Cursor等と週次枠を共有。',example:'Plus $8/月（税別・参考換算 約1,280円）',source:'https://docs.x.ai/x-subscription/pricing'},
 copilot:{free:'チャット、画像生成、ファイル添付を利用枠の範囲で使える。',paid:'対象Microsoft 365契約でOffice内AIや利用枠を拡大。個人CoworkはPremium・Proのプレビュー。旧Tasksから移行した予約は再有効化が必要。AIは契約者本人用。',example:'Premium ¥3,200/月（税込）',source:'https://www.microsoft.com/ja-jp/microsoft-365/p/microsoft-365-premium/cfq7ttc11z3q'},
 muse:{free:'AI秘書に用事を頼み、アプリを閉じてもタスクを続けてもらえる。上限後は無料枠の回復を待って再開できる。',paid:'継続して任せられる使用量を増やす。Power・Maximumの2段階。無料枠で足りれば契約を急がなくてよい。',example:'Power $20/月',source:'https://www.meta.com/help/subscriptions/1021145227643680/'},
};
