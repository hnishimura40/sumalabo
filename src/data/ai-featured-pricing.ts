// Representative individual plans, not the lowest or every available paid tier.
// Price/free-limit review is separate from the older feature and benchmark snapshots.
export const featuredPricingCheckedAt='2026-11-29';
// Reference JPY conversion only where the official page shows USD only (re-checked 2026-11-28).
export const featuredFxNote='参考換算は、Claudeのみ。三菱UFJリサーチ＆コンサルティング公表の2026-11-27の米ドル仲値（TTS 160.39円・TTB 158.39円の平均 159.39円）で計算し、10円単位に丸めた目安です。税・決済手数料・為替変動で実際の請求額は変わります。ChatGPT Plusは日本向けWebの円表示、Muse Powerは公式の米ドル表示です。日本円での請求額は地域・税・購入経路の表示を確認してください。';
export const featuredPricing:Record<string,{free:string;paid:string;example:string;source:string}>={
 gemini:{free:'質問に応じてHeliumを自動選択。文章・相談、画像の生成と編集、Deep Research、Liveを無料枠で使える。画像のNano Banana 3は順次提供。音声会話のGemini 4 Liveは順次提供。',paid:'利用量と上位モデルを拡大。AI PlusでHelium、ProでNeon、UltraでCarbonも使えます。動画は18歳以上が対象で、Plus・Proは最長10秒、Ultraは最長15秒です。',example:'AI Plus ¥725/月',source:'https://gemini.google/jp/subscriptions/?hl=ja'},
 chatgpt:{free:'音声での相談や画像生成・調査・予約タスク・デスクトップ版Workなどを利用枠内で試せる。',paid:'音声会話中のカメラ・画面共有はPlus・Proのスマホアプリに順次提供。Plus・Proは調査・画像等の枠を拡大。Plus・Proは同じ会話でChatとWorkを使い、GPT-6.3 Astraも選べます。統合後はCodexと利用枠を共有。Spaceは18歳以上に順次提供。ProはAPIクレジット付き。常時秘書Dotsは日本を含む対応地域の18歳以上のPlus・Proが対象。PlusにはDots本体と専用メールを順次提供。Pro・Businessも専用メールの対象です。会議記録は対象のBusiness・EnterpriseのMac版に順次提供。',example:'Plus ¥3,000/月',source:'https://chatgpt.com/ja-JP/pricing/'},
 claude:{free:'標準はSonnet 5.6。Web検索、文書・スライド作成、音声会話に対応。SheetsとWhiteboardsも順次提供。無料のボードは自分専用。',paid:'ProからOpus 5.6、タスクの委任・予約、Claude Codeを利用可。対象者は2027年1月4日午前9時（日本時間）まで利用枠の消費が半分。年末限定のリセットは終了。スマホの対面翻訳もPro・Max・Ultraで試せます（ベータ版）。日本請求のPro・Max・UltraではDuetが待機リストなしで使え、Claudeと枠を共有。通話中に声で資料も編集できます（ベータ）。Max・UltraはAPIクレジット付き。アプリの使用量とは別枠。',example:'Pro $20/月（税別・参考換算 約3,190円）',source:'https://claude.com/ja/pricing'},
 grok:{free:'会話・音声・画像生成に無料枠。新規X Subscriptionの無料プランに動画生成は含まれない。',paid:'日本向けWebの月額はPlus 1,280円、Premium 5,280円、Super 17,800円、Ultra 34,800円（税・手数料別）。Premium月払いに14日間の無料体験が表示される場合あり。動画生成とGrok BotはPremium以上。Cursorなどと週次枠を共有。',example:'Plus ¥1,280/月（税・手数料別）',source:'https://grok.com/plans'},
 copilot:{free:'チャット、画像生成、ファイル添付を利用枠の範囲で使える。',paid:'対象Microsoft 365契約でOffice内AIや利用枠を拡大。個人CoworkはPremium・Proのプレビュー。旧Tasksからの予約は再有効化が必要。AIは契約者本人用で、米国・カナダの週次上限や米国の追加クレジットは地域限定。',example:'Premium ¥3,200/月（税込）',source:'https://www.microsoft.com/ja-jp/microsoft-365/p/microsoft-365-premium/cfq7ttc11z3q'},
 muse:{free:'アプリを閉じた後も調査を続けられます。無料枠で動画の生成・編集も可能です（上限あり）。',paid:'Power・Maximumで週の上限を拡大。米国の事業者への電話代行は、米国の対象契約と早期提供の一部無料利用者向け。',example:'Power $20/月',source:'https://www.meta.com/help/subscriptions/1021145227643680/'},
};
