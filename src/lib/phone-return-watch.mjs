import { isLargePriceMove } from "./price-movement.mjs";

const amounts = [
  "listYen", "mnpDiscountYen", "retainedInstallmentsYen", "returnFeeYen",
  "adminYen", "optionsYen", "insuranceYen", "cashbackYen", "points",
  "sameCarrierWaiverYen", "advertisedYen",
];
const isYen = value => Number.isSafeInteger(value) && value >= 0;
const isHttps = value => {
  try { const url = new URL(value); return url.protocol === "https:" && !url.username && !url.password && !url.port; } catch { return false; }
};
const key = row => [row.device, row.capacityGb, row.offerId].join("/");

export function priceBreakdown(row) {
  if (row.status !== "verified") return null;
  const { listYen, mnpDiscountYen, retainedInstallmentsYen, returnFeeYen, adminYen, optionsYen,
    insuranceYen, cashbackYen, sameCarrierWaiverYen, advertisedYen } = row.prices;
  // The installment figure already includes the applicable MNP discount.
  const switchYen = retainedInstallmentsYen + returnFeeYen + adminYen + optionsYen + insuranceYen - cashbackYen;
  return { listYen, mnpDiscountYen, advertisedYen, retainedInstallmentsYen, sameYen: switchYen - sameCarrierWaiverYen, switchYen };
}

export function validateObservations(catalog) {
  if (catalog?.schemaVersion !== 1 || !Array.isArray(catalog.observations)) throw Error("Invalid price watch catalog");
  const dates = new Map();
  for (const row of catalog.observations) {
    const timestamp = Date.parse(row.observedAt);
    if (!Number.isFinite(timestamp) || !/(Z|[+-]\d{2}:\d{2})$/.test(row.observedAt)
      || !row.device || !row.carrier || !row.seller || !row.offerId || !Number.isInteger(row.capacityGb) || row.capacityGb <= 0
      || !["online", "store"].includes(row.channel) || !["verified", "unconfirmed", "ended"].includes(row.status)
      || !["available", "sold-out", "unconfirmed"].includes(row.stock)
      || !Array.isArray(row.sources) || !row.sources.length || row.sources.some(source => !isHttps(source.url))
      || (row.deadline && !Number.isFinite(Date.parse(row.deadline)))
      || (dates.has(key(row)) && dates.get(key(row)) >= timestamp))
      throw Error("Invalid source, status, or observation date: " + row.offerId);
    dates.set(key(row), timestamp);
    if (row.status !== "verified") {
      if (row.prices != null || !row.note) throw Error("Unconfirmed observations require a note instead of prices");
      continue;
    }
    const price = row.prices;
    if (!price || !amounts.every(field => isYen(price[field]))
      || price.listYen <= 0 || price.advertisedYen <= 0 || price.retainedInstallmentsYen <= 0
      || price.mnpDiscountYen > price.listYen || price.retainedInstallmentsYen > price.listYen - price.mnpDiscountYen
      || price.sameCarrierWaiverYen > price.returnFeeYen || !row.plan || !row.returnTiming
      || (price.sameCarrierWaiverYen > 0 && !row.sameCarrierCondition)
      || priceBreakdown(row).sameYen <= 0)
      throw Error("Invalid price or purchase condition: " + row.offerId);
  }
  return catalog;
}

export function currentOffers(catalog, device, capacityGb, now = Date.now()) {
  const latest = new Map();
  const verified = new Map();
  for (const row of validateObservations(catalog).observations) {
    if (row.device !== device || row.capacityGb !== capacityGb || Date.parse(row.observedAt) > now) continue;
    latest.set(row.offerId, row);
    if (row.status === "verified") verified.set(row.offerId, row);
  }
  return [...latest.values()].map(row => {
    const previous = row.status !== "ended" ? verified.get(row.offerId) : undefined;
    const priceCheckedAt = previous?.observedAt;
    return {
      ...row, total: priceBreakdown(row), priceCheckedAt,
      previousTotal: previous ? priceBreakdown(previous) : null,
      expired: Boolean(row.status === "ended" || (row.deadline && Date.parse(row.deadline) <= now)),
      stale: Boolean(priceCheckedAt && now - Date.parse(priceCheckedAt) >= 48 * 60 * 60 * 1000),
    };
  });
}

export function priceHistory(catalog, device, capacityGb, now) {
  const last = new Map();
  return catalog.observations.filter(row => {
    if (row.device !== device || row.capacityGb !== capacityGb || row.channel !== "online"
        || Date.parse(row.observedAt) > now || row.status !== "verified") return false;
    const total = priceBreakdown(row).switchYen;
    if (last.get(row.offerId) === total) return false;
    last.set(row.offerId, total);
    return true;
  }).sort((a, b) => Date.parse(a.observedAt) - Date.parse(b.observedAt));
}

export function priceRating(yen, conditions = "standard") {
  const labels = ["超特価", "非常にお得", "お得", "検討候補", "慎重に判断", "安さ重視なら様子見"];
  const index = [1000, 5000, 10000, 20000, 40000, Infinity].findIndex(max => yen <= max);
  if (conditions !== "standard" && index < 4) return "条件も含めて慎重に判断";
  return labels[index];
}

export function appendObservations(catalog, observations) {
  return validateObservations({ ...catalog, observations: [...catalog.observations, ...observations] });
}

export function reconcilePhoneOffers(catalog, observations, { now = Date.now(), requireComplete = true } = {}) {
  validateObservations(catalog);
  if (!Array.isArray(observations) || !Number.isFinite(now)) throw Error("Invalid reviewed observations");
  const latest = new Map(catalog.observations.map(row => [key(row), row]));
  const verified = new Map(catalog.observations.filter(row => row.status === "verified").map(row => [key(row), row]));
  const submitted = new Map();
  const duplicates = new Set();
  const issues = [];
  const accepted = [];
  for (const row of observations) {
    if (!row?.offerId) {
      issues.push({ id: "unknown", kind: "failed", reason: "観測の識別子がありません" });
      continue;
    }
    const id = key(row);
    if (submitted.has(id)) duplicates.add(id);
    submitted.set(id, row);
  }
  const requested = new Set(requireComplete ? [...latest.keys(), ...submitted.keys()] : submitted.keys());
  for (const id of requested) {
    const old = latest.get(id);
    const row = submitted.get(id);
    const name = row?.offerId ?? old.offerId;
    const hold = (reason, kind = "failed") => {
      issues.push({ id: name, kind, reason });
      if (old?.status === "verified" && Date.parse(old.observedAt) < now) {
        accepted.push({ ...old, observedAt: new Date(now).toISOString(), status: "unconfirmed", prices: null,
          note: kind === "held" ? "価格の変動を確認中。" : "公式の価格・適用条件を確認中。" });
      }
    };
    if (!row) {
      if (old.status !== "ended") hold("公式の確認結果がありません");
      continue;
    }
    try {
      const observed = Date.parse(row.observedAt);
      if (duplicates.has(id) || !Number.isFinite(observed) || observed > now || now - observed > 86_400_000)
        throw Error("確認時刻または重複の検証に失敗");
      if (old && observed <= Date.parse(old.observedAt)) {
        if (JSON.stringify(old) === JSON.stringify(row)) continue;
        throw Error("公開済みの確認日時と競合");
      }
      const trusted = old ? [old] : [...latest.values()].filter(x => x.seller === row.seller && x.channel === row.channel);
      const official = new Set(trusted.flatMap(x => x.sources.map(s => new URL(s.url).hostname)));
      if (!Array.isArray(row.sources) || !row.sources.every(s => isHttps(s.url) && official.has(new URL(s.url).hostname))
          || (old && (row.carrier !== old.carrier || row.seller !== old.seller || row.channel !== old.channel)))
        throw Error("販売先または公式出典が一致しません");
      validateObservations({ schemaVersion: 1, observations: [row] });
      const before = verified.get(id);
      if (row.status === "verified" && before) {
        const previous = priceBreakdown(before);
        const candidate = priceBreakdown(row);
        if (["listYen", "retainedInstallmentsYen", "sameYen", "switchYen", "advertisedYen"]
          .some(field => isLargePriceMove(previous[field], candidate[field]))) {
          hold("価格の大幅変動。前回値を保持", "held");
          continue;
        }
      }
      if (row.status === "unconfirmed") {
        issues.push({ id: name, kind: "failed", reason: row.note });
        if (!old || old.status !== "verified") continue;
      }
      accepted.push(row);
    } catch (error) {
      hold(error.message);
    }
  }
  return { catalog: appendObservations(catalog, accepted), accepted, issues };
}
