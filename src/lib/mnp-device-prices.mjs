
import { isLargePriceMove } from "./price-movement.mjs";

export const hosts = {
  ahamo: ["ahamo.com", "faq.ahamo.com"],
  rakuten: ["network.mobile.rakuten.co.jp"],
  uq: ["shop.uqmobile.jp", "www.uqwimax.jp"],
  ymobile: ["www.ymobile.jp", "order.ymobile.jp"],
  iijmio: ["www.iijmio.jp"],
};
const specHosts = ["www.apple.com", "jp.nothing.tech", "www.oppo.com", "www.samsung.com", "jp.sharp", "jp.motorola.com", "store.google.com", "www.sony.jp", "www.asus.com", "www.kyocera.co.jp", "www.mi.com", "www.zte.com.cn"];
const forbidden = /最安|絶対お得|MNP\s*弾|せどり|転売|短期解約/i;
const isPrice = value => Number.isSafeInteger(value) && value > 0;
const date = value => typeof value === "string" && /(?:Z|[+-]\d\d:\d\d)$/.test(value) && Number.isFinite(Date.parse(value));
const photoLicenses = {
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
};

export function officialUrl(value, allowed) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password && !url.port && allowed.includes(url.hostname);
  } catch {
    return false;
  }
}

function words(...strings) {
  return strings.every(s => typeof s === "string" && s.trim() && !forbidden.test(s));
}

function isPhotoSource(photo) {
  if (officialUrl(photo.source, ["commons.wikimedia.org"])) return true;
  return /^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}&t=\d+s$/.test(photo.source)
    && photo.licenseLabel === "CC BY 4.0"
    && words(photo.title, photo.edits);
}

export function isDeviceOfferEnded({ status, endsAt }, now) {
  return status === "ended" || Boolean(endsAt && Date.parse(endsAt) <= now);
}

export function isDeviceOfferStale({ checkedAt }, now) {
  const checked = Date.parse(checkedAt);
  return !Number.isFinite(checked) || now - checked >= 48 * 60 * 60 * 1000;
}

export function validateCatalog(catalog) {
  if (catalog?.schemaVersion !== 1 || !Array.isArray(catalog.rows) || !catalog.rows.length)
    throw Error("価格データがありません");
  const ids = new Set();
  for (const row of catalog.rows) {
    const allowed = hosts[row.carrier];
    if (!allowed || typeof row.id !== "string" || !/^[a-z0-9-]+$/.test(row.id) || ids.has(row.id)) throw Error("機種ID・会社が不正です");
    ids.add(row.id);
    const { normalYen, mnpYen, real } = row;
    if (!isPrice(normalYen) || !isPrice(mnpYen) || mnpYen > normalYen
        || (real !== null && (!isPrice(real?.yen) || !Number.isInteger(real.installments)
          || real.installments < 2 || !words(real.return, real.plan) || !/回収|返却/.test(real.return) || (real.url && !officialUrl(real.url, allowed)))))
      throw Error("価格・返却条件が不正です: " + row.id);
    if (!words(row.model, row.storage, row.plan, row.option, row.eligibility, row.period,
          row.specs?.display, row.specs?.weight, row.specs?.feature)
        || !["verified", "checking", "ended"].includes(row.status)
        || !date(row.checkedAt) || (row.endsAt !== null && !date(row.endsAt))
        || !officialUrl(row.officialUrl, allowed) || !officialUrl(row.termsUrl, allowed)
        || !officialUrl(row.specUrl, [...allowed, ...specHosts]))
      throw Error("条件・確認日時・出典が不正です: " + row.id);
    if ((row.specs.battery != null && !words(row.specs.battery))
        || (row.specs.processor != null && !words(row.specs.processor))
        || ["wallet", "esim"].some(key => row.specs[key] != null && typeof row.specs[key] !== "boolean")
        || (row.returnNote != null && !words(row.returnNote)))
      throw Error("補足の仕様または返却価格の注記が不正です: " + row.id);
    const { photo } = row;
    if (photo && (!/^\/images\/articles\/mnp-smartphone-price-comparison\/[a-z0-9-]+\.webp$/.test(photo.src)
        || !isPhotoSource(photo)
        || !words(photo.alt, photo.credit)
        || (photo.edits != null && !words(photo.edits))
        || photo.license !== photoLicenses[photo.licenseLabel ?? "CC BY-SA 4.0"]))
      throw Error("写真の出典またはライセンスが不正です: " + row.id);
  }
  return catalog;
}


export function reconcilePrices(previous, input, { now = new Date().toISOString(), requireComplete = true } = {}) {
  validateCatalog(previous);
  if (!date(now) || !Array.isArray(input?.observations)) throw Error("確認結果の形式が不正です");
  const currentIds = new Set(previous.rows.map(row => row.id));
  const observations = new Map(input.observations.map(observation => [observation.id, observation]));
  if (observations.size !== input.observations.length) throw Error("重複する機種があります");
  const nowMs = Date.parse(now);
  const issues = [];
  const changes = [];
  const recentEvidence = (observation, carrier, previousCheck) => {
    const checked = Date.parse(observation?.checkedAt);
    return date(observation?.checkedAt) && checked <= nowMs && nowMs - checked <= 24 * 60 * 60 * 1000
      && (!previousCheck || checked >= Date.parse(previousCheck))
      && Boolean(hosts[carrier]) && officialUrl(observation.evidenceUrl, hosts[carrier]) && words(observation.evidenceNote);
  };
  const rows = previous.rows.map(old => {
    const observation = observations.get(old.id);
    const hold = (reason, kind = "failed") => {
      issues.push({ id: old.id, kind, reason });
      return { ...old, status: old.status === "ended" ? "ended" : "checking" };
    };
    if (!observation && (!requireComplete || isDeviceOfferEnded(old, nowMs))) return old;
    if (!observation || observation.outcome === "unavailable") return hold("公式価格または条件を取得できません");
    if (!["verified", "ended"].includes(observation.outcome)) return hold("確認結果が不明です");
    const { checkedAt, values } = observation;
    if (!recentEvidence(observation, old.carrier, old.checkedAt))
      return hold("公式照合の証拠または確認日時が不足しています");
    if (observation.outcome === "ended") {
      if (old.status !== "ended") changes.push({ id: old.id, kind: "ended" });
      return { ...old, status: "ended", checkedAt };
    }
    if (!values || !Object.hasOwn(values, "real")) return hold("一括・実質価格の照合が不足しています");
    if (['id','carrier','model','storage'].some(key=>Object.hasOwn(values,key) && values[key]!==old[key]))
      return hold('機種・容量・会社が掲載行と一致しません');
    const candidate = {
      ...old, status: "verified", checkedAt,
      ...Object.fromEntries(
        ["normalYen", "mnpYen", "real", "plan", "option", "eligibility", "period", "endsAt", "officialUrl", "termsUrl"]
          .map(key => [key, values[key]]),
      ),
    };
    try {
      validateCatalog({ schemaVersion: 1, rows: [candidate] });
      if (isDeviceOfferEnded(candidate, nowMs)) throw Error();
    } catch {
      return hold("価格・期間・条件の検証に失敗しました");
    }
    if (["normalYen", "mnpYen"].some(key => isLargePriceMove(old[key], candidate[key]))
        || isLargePriceMove(old.real?.yen, candidate.real?.yen)) {
      return hold("価格の大幅変動。前回値を保持", "held");
    }
    const { checkedAt: _oldDate, ...oldValues } = old;
    const { checkedAt: _newDate, ...newValues } = candidate;
    if (JSON.stringify(oldValues) !== JSON.stringify(newValues)) changes.push({ id: old.id, kind: "updated" });
    return candidate;
  });

  for (const [id, observation] of observations) {
    if (currentIds.has(id)) continue;
    const offer = observation.values;
    try {
      if (observation.outcome !== "verified" || id !== offer?.id
          || !recentEvidence(observation, offer.carrier) || !Object.hasOwn(offer, "endsAt")
          || !Object.hasOwn(offer, "real") || !(offer.mnpYen < offer.normalYen))
        throw Error();
      const row = { ...offer, checkedAt: observation.checkedAt, status: "verified" };
      validateCatalog({ schemaVersion: 1, rows: [row] });
      if (isDeviceOfferEnded(row, nowMs)) throw Error();
      rows.push(row);
      changes.push({ id, kind: "added" });
    } catch {
      issues.push({ id, kind: "held", reason: "掲載に必要な新規機種の公式価格・適用条件・端末仕様が不足しています" });
    }
  }

  return { catalog: validateCatalog({ schemaVersion: 1, rows }), changes, issues };
}
