import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { mobileSimPlans } from "../../data/mobile-sim-plans.mjs";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (file) => readFileSync(path.join(ROOT, file), "utf8");

test("Rakuten Mobile A8 reservation uses the Sumalabo 003 text link", () => {
  const links = read("src/data/mobileCarrierLinks.ts");
  const placements = read("src/data/articleAffiliatePlacements.ts");
  const articlePage = read("src/pages/articles/[slug].astro");
  assert.match(links, /rakuten:[\s\S]*affiliateHref: "https:\/\/px\.a8\.net\/svt\/ejp\?a8mat=4B8B4X\+1GZN5U\+5W58\+5YRHE"/);
  assert.match(links, /s00000027494001 \/ 素材002 \/ すまラボ 003/);
  assert.match(links, /rakuten:[\s\S]*network: "A8"/);
  assert.match(placements, /"mobile-plan-cost-comparison"[\s\S]*carrier: "rakuten"/);
  assert.match(articlePage, /<ArticleAffiliatePlacements slug=\{article\.data\.slug\} \/>/);
});

test("Rakuten Mobile program terms record eligibility, denials, and prohibited claims", () => {
  const registry = JSON.parse(read("data/affiliate-program-terms.json"));
  const program = registry.programs.rakutenMobileA8;
  assert.equal(registry.checkedAt, "2026-08-17");
  assert.equal(program.programId, "s00000027494001");
  assert.equal(program.publisherSiteId, "003");
  assert.equal(program.linkMaterialId, "002");
  assert.equal(program.reward, "新規利用7000円");
  assert.ok(program.achievementConditions.some((item) => item.includes("90日以内")));
  assert.ok(program.achievementConditions.some((item) => item.includes("2カ月以上")));
  assert.ok(program.denialConditions.some((item) => item.includes("インセンティブ")));
  assert.ok(program.prohibitedClaims.some((item) => item.includes("MNP弾")));
  assert.ok(program.prohibitedClaims.some((item) => item.includes("転売")));
});

test("mobile plan comparison keeps disclosure, fact date, and recommendation order consistent", () => {
  const article = read("content/articles/mobile-plan-cost-comparison.mdx");
  const layout = read("src/layouts/ArticleLayout.astro");
  assert.match(article, /hasAffiliate: true/);
  assert.match(layout, /article\.hasAffiliate[\s\S]*本記事は広告（アフィリエイトリンク）を含みます。/);
  const comparison = read("src/components/article/MobileSimPlanComparison.astro");
  assert.match(comparison, /datetime=\{carrier\.checkedOn\}/);
  const published = new Set(mobileSimPlans.map(plan => plan.id));
  assert.equal(published.size, mobileSimPlans.length);
  for (const plan of mobileSimPlans) {
    assert.match(plan.checkedOn, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new URL(plan.priceUrl).protocol, "https:");
  }
  const anchors = [...article.matchAll(/href="#sim-plan-([a-z]+)"/g)];
  assert.ok(anchors.some(([, id]) => id === "linemo"));
  assert.ok(anchors.some(([, id]) => id === "mineo"));
  assert.ok(anchors.every(([, id]) => published.has(id)));

  const uqCta = article.indexOf('<MobileCarrierCTA carrier="uq"');
  const ahamoCta = article.indexOf('<MobileCarrierCTA carrier="ahamo"');
  assert.ok(uqCta >= 0 && ahamoCta > uqCta);
});

test("A8 carrier text and its matching impression image stay together in both placements", () => {
  const links = read("src/data/mobileCarrierLinks.ts");
  const template = read("src/components/article/A8CarrierAd.astro");
  const cta = read("src/components/article/MobileCarrierCTA.astro");
  const mnp = read("src/components/article/MnpMobileCarrierAds.astro");
  for (const [carrier, label, host] of [
    ["ahamo", "ahamo", "www14.a8.net"],
    ["ymobile", "【Yステーション】お問合せ・お申込みはこちら", "www17.a8.net"],
    ["rakuten", "【楽天モバイル】", "www14.a8.net"],
  ]) {
    const entry = links.split(`  ${carrier}: {`)[1].split("  },")[0];
    assert.ok(entry.includes(`adText: "${label}"`));
    assert.ok(entry.includes(`pixelHost: "${host}"`));
  }
  assert.ok(template.includes('<a href={entry.affiliateHref} rel="nofollow">{entry.adText}</a>'));
  assert.ok(template.includes("new URL(entry.affiliateHref).search"));
  assert.ok(template.includes('<img border="0" width="1" height="1" src={pixel} alt="">'));
  assert.ok(cta.includes('entry.network === "A8" && sponsored'));
  assert.ok(cta.includes("<A8CarrierAd carrier={carrier} />"));
  for (const carrier of ["ahamo", "rakuten"]) {
    assert.ok(mnp.includes(`<A8CarrierAd carrier="${carrier}" />`));
  }
});
