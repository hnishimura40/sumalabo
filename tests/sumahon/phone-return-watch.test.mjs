import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { appendObservations, currentOffers, priceBreakdown, priceHistory, priceRating, reconcilePhoneOffers, validateObservations } from "../../src/lib/phone-return-watch.mjs";

const data = JSON.parse(await readFile(new URL("../../data/phone-return-watch.json", import.meta.url)));
const now = Date.parse("2026-11-28T13:00:00+09:00");
const rows = currentOffers(data, "iPhone 18 Pro", 256, now);
const entry = id => rows.find(row => row.offerId === id);

test("割引は分割支払額に一度だけ反映し、買い替え免除と手数料は分ける", () => {
  assert.deepEqual(rows.filter(row => row.total).map(row => [row.offerId, row.total.sameYen, row.total.switchYen]), [
    ["au-online", 26750, 48750],
    ["softbank-online", 30274, 52274],
    ["ahamo-online", 44814, 66814],
    ["rakuten-online", 131244, 131244],
  ]);
  assert.equal(entry("rakuten-online").prices.points, 5000);
});

test("公式確認できないセルに価格を入れず、確認履歴を上書きしない", () => {
  assert.equal(entry("docomo-online").total, null);
  assert.throws(() => appendObservations(data, [{ ...data.observations[0] }]));
  const revised = { ...data.observations[2], prices: { ...data.observations[2].prices, sameCarrierWaiverYen: 22001 } };
  assert.throws(() => validateObservations({ schemaVersion: 1, observations: [revised] }));
});

test("期限や鮮度を判定し、複雑な条件は買い時評価を抑える", () => {
  assert.equal(priceRating(1000), "超特価");
  assert.equal(priceRating(1001), "非常にお得");
  assert.equal(priceRating(20001), "慎重に判断");
  assert.equal(priceRating(40001), "安さ重視なら様子見");
  assert.equal(priceRating(500, "plan"), "条件も含めて慎重に判断");
  const expired = { ...data.observations[2], deadline: "2026-11-29T12:00:00+09:00" };
  assert.equal(currentOffers({ schemaVersion: 1, observations: [expired] }, expired.device, 256, now)[0].expired, false);
  const later = currentOffers({ schemaVersion: 1, observations: [expired] }, expired.device, 256, now + 3 * 86400000)[0];
  assert.equal(later.expired, true);
  assert.equal(later.stale, true);
  assert.equal(priceBreakdown(entry("docomo-online")), null);
});

test("各社共通の端末代と、同額の再確認を省いた価格履歴", () => {
  assert.deepEqual(rows.filter(row => row.total).map(row => row.total.retainedInstallmentsYen),
    [22900, (2365 - 1264) * 24, 241230 - 196416, 5331 * 24]);
  const history = priceHistory(data, "iPhone 18 Pro", 256, now);
  assert.deepEqual(history.map(row => [row.offerId, priceBreakdown(row).switchYen]), [
    ["softbank-online", 49610],
    ["au-online", 48750],
    ["ahamo-online", 66814],
    ["softbank-online", 52274],
    ["rakuten-online", 131244],
  ]);
});

test("失敗と大幅変動があっても公式確認済みの別の行を更新し、前回金額と確認日を保持する", () => {
  const base = { ...data, observations: data.observations.filter(row => Date.parse(row.observedAt) <= now) };
  const at = "2026-11-29T09:00:00+09:00";
  const settled = { ...base.observations.findLast(row => row.offerId === "rakuten-online"), observedAt: at };
  const failed = { ...base.observations.findLast(row => row.offerId === "ahamo-online"), observedAt: at,
    status: "unconfirmed", prices: null, note: "公式の表示を確認できませんでした。" };
  const old = base.observations.findLast(row => row.offerId === "au-online");
  const held = { ...old, observedAt: at, prices: { ...old.prices, adminYen: old.prices.adminYen + 10_000 } };
  const zero = { ...base.observations.findLast(row => row.offerId === "softbank-online"), observedAt: at,
    prices: { ...base.observations.findLast(row => row.offerId === "softbank-online").prices, advertisedYen: 0 } };
  const result = reconcilePhoneOffers(base, [settled, failed, held, zero], { now: Date.parse(at), requireComplete: false });
  assert.deepEqual(result.issues.map(row => row.kind).sort(), ["failed", "failed", "held"]);
  const latest = currentOffers(result.catalog, "iPhone 18 Pro", 256, Date.parse(at));
  assert.equal(latest.find(row => row.offerId === "rakuten-online").status, "verified");
  const au = latest.find(row => row.offerId === "au-online");
  assert.equal(au.total, null);
  assert.equal(au.priceCheckedAt, old.observedAt);
  assert.equal(au.previousTotal.switchYen, 48750);
  const stale = currentOffers(result.catalog, "iPhone 18 Pro", 256, Date.parse(old.observedAt) + 172_800_000);
  assert.equal(stale.find(row => row.offerId === "au-online").stale, true);
});
