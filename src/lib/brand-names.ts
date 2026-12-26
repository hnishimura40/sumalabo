export const brands: Record<string,string> = {
  "楽天モバイル":"rakuten", "Rakuten Mobile":"rakuten", "ahamo":"ahamo",
  "ドコモ":"docomo", "docomo":"docomo", "NTTドコモ":"docomo",
  "au":"au", "KDDI":"kddi", "povo":"povo", "povo2.0":"povo",
  "UQ mobile":"uq", "UQモバイル":"uq", "ソフトバンク":"softbank", "SoftBank":"softbank",
  "Y!mobile":"ymobile", "ワイモバイル":"ymobile", "LINEMO":"linemo", "mineo":"mineo",
  "IIJmio":"iij", "日本通信SIM":"nihon", "日本通信":"nihon", "HISモバイル":"his",
  "Apple One":"apple", "Apple Account":"apple", "PayPay":"paypay", "iPad":"apple", "Apple":"apple", "アップル":"apple", "iPhone":"apple", "Google":"google", "Pixel":"google",
  "Samsung":"samsung", "サムスン":"samsung", "Galaxy":"samsung", "OPPO":"oppo",
  "Xiaomi":"xiaomi", "シャオミ":"xiaomi", "REDMI":"xiaomi", "POCO":"xiaomi",
  "motorola":"moto", "Motorola":"moto", "モトローラ":"moto", "moto":"moto",
  "Nothing":"nothing", "nubia":"nubia", "ZTE":"zte", "AQUOS":"sharp", "SHARP":"sharp",
  "シャープ":"sharp", "arrows":"arrows", "FCNT":"arrows", "Xperia":"sony", "Sony":"sony",
  "ソニー":"sony", "SONY":"sony", "ASUS":"asus", "京セラ":"kyocera",
};
Object.assign(brands, {ChatGPT:"chatgpt", Gemini:"gemini", Claude:"claude", Grok:"grok", Copilot:"copilot", Muse:"muse"});
const escaped = Object.keys(brands).sort((a,b)=>b.length-a.length).map(s=>s.replaceAll(".", "\\."));
export const word = new RegExp("(?<![a-zA-Z0-9])(?:"+escaped.join("|")+")(?![a-zA-Z0-9])","gu");
export const isAiBrand=(key:string)=>/^(chatgpt|gemini|claude|copilot|grok|muse)$/.test(key);
