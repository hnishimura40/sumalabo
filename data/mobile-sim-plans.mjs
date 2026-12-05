/**
 * @typedef {[capacity: number, price: number, label?: string]} SimTier
 * @typedef {object} MobileSimPlan
 * @property {string} id
 * @property {string} checkedOn
 * @property {string} name
 * @property {SimTier[]} plans
 * @property {string} initialFee
 * @property {string} support
 * @property {boolean} [contractSupport]
 * @property {string} priceUrl
 * @property {string} [feeUrl]
 * @property {string} deviceUrl
 * @property {string} [supportUrl]
 * @property {string} [period]
 * @property {string} [note]
 * @property {string} [extraUrl]
 * @property {string} [extraLabel]
 */

/** @type {MobileSimPlan[]} */
export const mobileSimPlans = [
  {
    id: "iijmio",
    checkedOn: "2026-12-04",
    name: "IIJmio",
    plans: [[2, 850], [5, 950], [10, 1400], [15, 1600], [25, 2000], [35, 2400], [45, 3300], [55, 3900]],
    initialFee: "3,300円＋SIM発行220〜446.6円",
    support: "取扱店での申込に対応。契約後の問い合わせは専用窓口",
    priceUrl: "https://help.iijmio.jp/answer/602dc1d407f19b0012186e68/",
    feeUrl: "https://help.iijmio.jp/answer/61396b9d98bf9c001935a5ae/",
    deviceUrl: "https://www.iijmio.jp/hdd/devices/",
    supportUrl: "https://help.iijmio.jp/answer/61172c8ab597a700193174ba/",
  },
  {
    id: "nihontsushin",
    checkedOn: "2026-12-04",
    name: "日本通信SIM",
    plans: [[1, 290], [3, 730, "1GB＋追加2GB"], [5, 1170, "1GB＋追加4GB"], [20, 1390], [50, 2178]],
    initialFee: "3,300円",
    support: "申込はアプリ。契約後はヘルプデスク",
    priceUrl: "https://www.nihontsushin.com/service/index.html",
    feeUrl: "https://www.nihontsushin.com/plan/plansimple_detail.html",
    deviceUrl: "https://www.nihontsushin.com/support/",
    supportUrl: "https://www.nihontsushin.com/support/support_disable_voice.html",
    note: "シンプル290は1GBを超えると1GBごとに220円。20GB・50GBは国内通話5分以内または月70分を選択。",
  },
  {
    id: "ymobile",
    checkedOn: "2026-12-04",
    name: "Y!mobile",
    plans: [[5, 3278, "シンプル3 S・5GB"], [30, 4378, "シンプル3 M・30GB"], [35, 5478, "シンプル3 L・35GB"]],
    initialFee: "Web 3,850円／店頭 4,950円",
    support: "店舗で申込・契約後の相談に対応",
    contractSupport: true,
    priceUrl: "https://www.ymobile.jp/store/sp/sim/",
    deviceUrl: "https://www.ymobile.jp/store/lineup/sim_devices/",
    note: "シンプル3 Lは1回10分以内の国内通話込み。",
  },
  {
    id: "uq",
    checkedOn: "2026-12-04",
    name: "UQ mobile",
    plans: [[5, 2948, "トクトクプラン2・5GB以下の月"], [35, 3828, "コミコミプランバリュー・35GB"]],
    initialFee: "Web 3,850円／店頭 4,950円",
    support: "店舗で申込・契約後の相談に対応",
    contractSupport: true,
    priceUrl: "https://www.uqwimax.jp/mobile/oshiete/komikomi/",
    feeUrl: "https://www.uqwimax.jp/mobile/description/",
    deviceUrl: "https://www.uqwimax.jp/mobile/products/sim/devices/",
    note: "トクトクプラン2は5GB超〜30GBで月4,048円。35GBプランは1回10分以内の国内通話込み。",
  },
  {
    id: "ahamo",
    checkedOn: "2026-12-04",
    name: "ahamo",
    plans: [[40, 3135, "40GBまで"], [60, 4125, "60GBまで"], [120, 5115, "120GBまで"]],
    initialFee: "Web 0円",
    support: "ドコモショップでWeb操作補助。申込時3,300円",
    priceUrl: "https://ahamo.com/plan/",
    deviceUrl: "https://ahamo.com/support/supported-phones/",
    supportUrl: "https://faq.ahamo.com/faq/show/310?site_domain=default",
    note: "利用量で月額が切り替わります。1回5分以内の国内通話込み。利用上限を40GB・60GBに設定できます。",
  },
  {
    id: "rakuten",
    checkedOn: "2026-12-04",
    name: "楽天モバイル",
    plans: [[3, 1078, "3GBまで"], [20, 2178, "20GBまで"], [Infinity, 3278, "20GB超・国内データ無制限"]],
    initialFee: "0円（累計5回線目から3,850円）",
    support: "店舗で申込・契約後の相談に対応",
    contractSupport: true,
    priceUrl: "https://network.mobile.rakuten.co.jp/fee/saikyo-plan/",
    feeUrl: "https://network.mobile.rakuten.co.jp/guide/commission/",
    deviceUrl: "https://network.mobile.rakuten.co.jp/product/certified-products/",
    note: "使った量で月額が変わります。国内通話の無料対象はRakuten Linkからの発信などに条件があります。",
  },
  {
    id: "povo",
    checkedOn: "2026-12-04",
    name: "povo",
    plans: [[3, 990], [5, 1380], [30, 2780]],
    initialFee: "0円（同一名義で過去1年の累計6回線目から3,850円）",
    support: "申込・相談はオンライン",
    priceUrl: "https://povo.jp/topping-simulator/",
    feeUrl: "https://povo.jp/spec/detail/",
    deviceUrl: "https://povo.jp/product/",
    period: "30日",
    note: "容量を購入する方式。長期・大容量の商品もあります。無購入の状態が続く場合は利用停止などの条件があります。",
  },
  {
    id: "linemo",
    checkedOn: "2026-12-05",
    name: "LINEMO",
    plans: [[3, 990, "ベストプラン・3GBまで"], [10, 2090, "ベストプラン・10GBまで"], [30, 2970, "ベストプランV・30GB"]],
    initialFee: "3,850円",
    support: "申込と契約の相談はオンライン。対象店舗でスマホ操作の有料サポートあり",
    priceUrl: "https://www.linemo.jp/plan/",
    feeUrl: "https://www.linemo.jp/plan/payment/",
    deviceUrl: "https://www.linemo.jp/device/support_list/",
    supportUrl: "https://www.linemo.jp/service/sumahosetup-support/",
    note: "ベストプランは使った量で月額が変わります。ベストプランVは1回5分以内の国内通話込み。",
  },
  {
    id: "mineo",
    checkedOn: "2026-12-05",
    name: "mineo",
    plans: [[3, 1298, "マイピタ・3GB"], [7, 1518, "マイピタ・7GB"], [15, 1958, "マイピタ・15GB"], [30, 2178, "マイピタ・30GB"], [50, 2948, "マイピタ・50GB"]],
    initialFee: "3,850円＋SIMカード発行440円（eSIM発行0円）",
    support: "mineoショップなどで変更手続きや有料の初期設定に対応",
    contractSupport: true,
    priceUrl: "https://mineo.jp/price/mypita/",
    feeUrl: "https://support.mineo.jp/usqa/service/basic/charge/4206905_8854.html",
    deviceUrl: "https://mineo.jp/device/devicelist/",
    supportUrl: "https://mineo.jp/shop/about/",
    note: "容量で選ぶマイピタを掲載。マイそくは通信速度で選ぶ別プランで、祝日を含む月〜金の12〜13時に速度が制限されます。",
    extraUrl: "https://mineo.jp/price/mysoku/",
    extraLabel: "マイそくの料金・速度",
  },
];
