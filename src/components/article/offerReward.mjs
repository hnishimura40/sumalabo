// Mobile summaries are derived from the published rows, never a second price list.
/** @param {string} text @param {string} detail @param {string} audience */
export function rewardFor(text, detail, audience) {
  const mnp = audience === "mnp";
  const fresh = audience === "new";
  const plans = text.match(/^MNPはV([\d,]+)／ベスト([\d,]+)円相当。新規はV([\d,]+)／ベスト([\d,]+)円相当$/);
  if (plans) {
    if (mnp || fresh) {
      const i = fresh ? 3 : 1;
      return "V " + plans[i] + "／ベスト " + plans[i+1] + "円相当";
    }
    const max = (i) => [plans[i], plans[i+1]].sort((a,b) => Number(b.replaceAll(",", "")) - Number(a.replaceAll(",", "")))[0];
    return "乗り換え 最大" + max(1) + "円相当\n新規 最大" + max(3) + "円相当";
  }
  const y = text.match(/^他社MNP：Sは([\d,]+)／M・Lは([\d,]+)円相当$/);
  if (y && !mnp) {
    const amounts = detail.match(/新しい番号ではSは対象外、M\/Lは([\d,]+円相当)。使用者(\d+[〜～]\d+歳)の対象新規M\/Lは別の増額と合わせて([\d,]+円相当)/);
    if (!amounts) return fresh ? "新規の対象プランと金額は詳細へ" : text;
    const newPlan = "新規 M/L " + amounts[1] + "（S対象外）";
    return (fresh ? "" : text + "\n") + newPlan + "\n" + amounts[2] + "は増額込みで" + amounts[3];
  }
  const pair = text.match(/^MNP\s*([\d,]+(?:円相当)?)／新規([\d,]+)((?:円相当|楽天ポイント).*)$/);
  if (pair) {
    const extra = detail.match(/使用者(\d+[〜～]\d+歳)なら([\d,]+円相当)/);
    const age = extra ? "\n新規" + extra[1] + "は" + extra[2] : "";
    if (mnp) return pair[1].replace(/円相当$/, "") + pair[3];
    if (fresh) return pair[2] + pair[3] + age;
    return text + age;
  }
  return text
    .replace(/^V([\d,]+)／ベスト([\d,]+円相当)のPayPayポイント$/, "V $1／ベスト $2")
    .replace(/^(月[\d,]+円引き)が(\d+カ月)。満額で計([\d,]+円)$/, "$1 × $2　最大$3");
}