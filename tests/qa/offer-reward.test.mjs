import test from "node:test";
import assert from "node:assert/strict";
import { rewardFor } from "../../src/components/article/offerReward.mjs";

test("プラン別の金額は契約方法ごとに抽出し、すべてでは各方法の最大額を表示", () => {
  const text = "MNPはV12,000／ベスト10,000円相当。新規はV6,000／ベスト3,000円相当";
  assert.equal(rewardFor(text, "", "new"), "V 6,000／ベスト 3,000円相当");
  assert.equal(rewardFor(text, "", "mnp"), "V 12,000／ベスト 10,000円相当");
  assert.equal(rewardFor(text.replace("12,000","8,000"), "", "all"), "乗り換え 最大10,000円相当\n新規 最大6,000円相当");
});

test("特典の単位を保持し、新規契約の年齢条件と対象外プランを区別", () => {
  const au = "MNP 20,000／新規10,000円相当のau PAY残高";
  const detail = "新しい番号は原則10,000円相当、使用者5～12歳なら20,000円相当。";
  assert.equal(rewardFor(au,detail,"new"), "10,000円相当のau PAY残高\n新規5～12歳は20,000円相当");
  assert.equal(rewardFor(au,detail,"mnp"), "20,000円相当のau PAY残高");
  assert.equal(rewardFor("MNP 13,000／新規12,000楽天ポイント","","new"),"12,000楽天ポイント");
  assert.equal(rewardFor("MNP14,000円相当／新規10,000円相当のPayPayポイント","","mnp"),"14,000円相当のPayPayポイント");
  const y = "他社MNP：Sは5,000／M・Lは15,000円相当";
  const extra = "新しい番号ではSは対象外、M/Lは5,000円相当。使用者5〜18歳の対象新規M/Lは別の増額と合わせて10,000円相当です。";
  assert.equal(rewardFor(y,extra,"new"), "新規 M/L 5,000円相当（S対象外）\n5〜18歳は増額込みで10,000円相当");
  assert.doesNotMatch(rewardFor(y,"","new"), /15,000/);
});

test("未対応の表記は原文を保ち、割引額は満額適用時の上限と分かるように表示", () => {
  const other = "申込時期により最大10,000円分";
  assert.equal(rewardFor(other,"","new"),other);
  assert.equal(rewardFor("月2,970円引きが2カ月。満額で計5,940円","","new"), "月2,970円引き × 2カ月　最大5,940円");
});