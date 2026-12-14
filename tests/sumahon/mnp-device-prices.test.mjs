
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isDeviceOfferEnded, isDeviceOfferStale, validateCatalog, reconcilePrices } from "../../src/lib/mnp-device-prices.mjs";

const catalog = JSON.parse(readFileSync(new URL("../../data/mnp-device-prices.json", import.meta.url), "utf8"));
const base = { schemaVersion: 1, rows: [catalog.rows[0]] };
const row = base.rows[0];
const now = new Date(Date.parse(row.checkedAt) + 3600_000).toISOString();
const observation = (overrides = {}) => ({
  id: row.id, outcome: "verified", checkedAt: now,
  evidenceUrl: row.officialUrl, evidenceNote: "オンラインMNPと支払方法の各画面を確認",
  values: { ...row, ...overrides },
});
const reconcile = (...observations) => reconcilePrices(base, { observations }, { now });

test("診断用の端末価格は確認から48時間経過した時点で古い扱いになる", () => {
  const checkedAt = "2026-12-04T08:00:00+09:00";
  assert.equal(isDeviceOfferStale({ checkedAt }, Date.parse("2026-12-06T07:59:59.999+09:00")), false);
  const deadline = Date.parse("2026-12-06T08:00:00+09:00");
  assert.equal(isDeviceOfferStale({ checkedAt }, deadline), true);
  assert.equal(isDeviceOfferStale({}, deadline), true);
});

test("要求された五社の公式価格と返却条件が有効", () => {
  assert.equal(new Set(validateCatalog(catalog).rows.map(r => r.carrier)).size, 5);
  assert.throws(() => reconcilePrices({ ...base, rows: [{ ...row, mnpYen: 0 }] }, { observations: [] }));
  assert.throws(() => reconcilePrices({ ...base, rows: [{ ...row, normalYen: 0 }] }, { observations: [] }));
});

test("映像からの実機写真には公開元・作品名・切り出しの明記が必要", () => {
  const device = catalog.rows.find(row => row.id === "iijmio-nothing-phone-4b-128");
  const { photo } = device;
  const withPhoto = photo => ({ ...base, rows: [{ ...device, photo }] });
  assert.doesNotThrow(() => validateCatalog(withPhoto(photo)));
  for (const change of [
    { source: "https://example.org/watch?v=xYRnUX1z3lA&t=5s" },
    { source: "https://www.youtube.com/watch?v=xYRnUX1z3lA" },
    { licenseLabel: "CC BY-SA 4.0", license: "https://creativecommons.org/licenses/by-sa/4.0/" },
    { title: "" },
    { edits: "" },
  ]) {
    assert.throws(() => validateCatalog(withPhoto({ ...photo, ...change })), /写真の出典またはライセンス/);
  }
});

test("未取得・ゼロ円・非公式の参照先では前回の額と確認日時を保持", () => {
  for (const result of [
    reconcile(),
    reconcile(observation({ mnpYen: 0 })),
    reconcile(observation({ officialUrl: "https://example.org/" })),
  ]) {
    assert.deepEqual(result.catalog.rows[0], { ...row, status: "checking" });
    assert.equal(result.issues.length, 1);
  }
});

test("大幅変動は追加の根拠が渡されても日次の公開では保留する", () => {
  const obs = observation({ mnpYen: row.mnpYen - 11_000 });
  const first = reconcile(obs);
  const proof = {
    id: row.id, status: "confirmed", checkedAt: now, url: row.termsUrl,
    note: "条件ページと端末価格画面を再照合",
    prices: { normalYen: row.normalYen, mnpYen: obs.values.mnpYen, realYen: row.real.yen },
  };
  assert.equal(first.catalog.rows[0].mnpYen, row.mnpYen);
  assert.equal(reconcilePrices(base, { observations: [obs] }, { now, confirmedLarge: [proof] }).catalog.rows[0].status, "checking");
  const confirmed = reconcilePrices(first.catalog, { observations: [obs] }, { now, confirmedLarge: [proof] });
  assert.equal(confirmed.catalog.rows[0].mnpYen, row.mnpYen);
  assert.equal(confirmed.catalog.rows[0].status, "checking");
});

test("確認済みの小幅変更を反映しても、他の行は消さない", () => {
  const result = reconcilePrices(catalog, { observations: [observation({ mnpYen: row.mnpYen - 650 })] }, { now });
  assert.equal(result.catalog.rows.length, catalog.rows.length);
  assert.equal(result.catalog.rows[0].mnpYen, row.mnpYen - 650);
  assert.equal(result.catalog.rows[1].status, "checking");
});

test("日付の戻りと無効な終了証拠を許可しない", () => {
  const bad = { ...observation(), outcome: "ended", evidenceUrl: "https://example.org/", checkedAt: row.checkedAt };
  assert.equal(reconcile(bad).catalog.rows[0].status, "checking");
  const good = { ...bad, evidenceUrl: row.officialUrl };
  assert.equal(reconcile(good).catalog.rows[0].status, "ended");
});

test("IIJmioの11月30日22時締め切りは、締め切りの瞬間から終了扱い", () => {
  const offer = { carrier: "iijmio", status: "verified", endsAt: "2026-11-30T22:00:00+09:00" };
  const deadline = Date.parse(offer.endsAt);
  assert.equal(isDeviceOfferEnded(offer, deadline - 1), false);
  assert.equal(isDeviceOfferEnded(offer, deadline), true);
});

test("新規の値引きは価格・仕様・期限の根拠が揃った行だけ追加する", () => {
  const id = "uq-new-device-128";
  const added = { ...observation(), id, values: { ...observation().values, id } };
  const partial = { ...added, id: id + "-incomplete", values: { ...added.values, id: id + "-incomplete", specs: undefined } };
  const result = reconcilePrices(base, { observations: [observation(), added, partial] }, { now });
  assert.equal(result.catalog.rows.length, 2);
  assert.deepEqual(result.changes, [{ id, kind: "added" }]);
  assert.equal(result.issues[0].kind, "held");
});

test("同じIDでも別容量や別の回線の観測は上書きしない",()=>{
  for(const change of [{storage:'other'}, {carrier:'other'}, {model:'other'}]){
    const result=reconcile(observation(change));
    assert.equal(result.catalog.rows[0].status,'checking');
    assert.equal(result.catalog.rows[0].checkedAt,row.checkedAt);
  }
});
