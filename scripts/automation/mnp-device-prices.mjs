import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { hosts, reconcilePrices, validateCatalog } from "../../src/lib/mnp-device-prices.mjs";
import { sweepOfficialSources } from "./price-source-check.mjs";

import { discoverDevices } from "./mobile-discovery.mjs";

const path = fileURLToPath(new URL("../../data/mnp-device-prices.json", import.meta.url));
const read = async name => JSON.parse((await readFile(name, "utf8")).replace(/^\uFEFF/, ""));
const write = async (name, value) => {
  await mkdir(dirname(name), { recursive: true });
  await writeFile(name, JSON.stringify(value, null, 2) + "\n", { flag: "wx" });
};
const published = validateCatalog(await read(path));
const [command, source, destination] = process.argv.slice(2);

const shops = {
  ahamo: "https://ahamo.com/products/",
  rakuten: "https://network.mobile.rakuten.co.jp/product/",
  uq: "https://shop.uqmobile.jp/shop/otokuwari/",
  ymobile: "https://www.ymobile.jp/lineup/",
  iijmio: "https://www.iijmio.jp/device/",
};

if (command === "validate") {
  console.log(JSON.stringify({ ok: true, rows: published.rows.length }));
} else if (command === "check" && source && !destination) {
  const discovery = Object.entries(shops).map(([carrier, url]) => ({ carrier, url }));
  const sourceEntries = published.rows.filter(row => row.status !== "ended")
    .flatMap(row => [row.officialUrl, row.termsUrl].map(url => ({ url, carrier: row.carrier })));
  const targets = [...new Map([...discovery, ...sourceEntries].map(({ url, carrier }) => [url, { url, hosts: hosts[carrier] }])).values()];
  const pages = await sweepOfficialSources(targets);
  const scan = await discoverDevices();
  const report = { checkedAt: new Date().toISOString(), pages, discovery, scan,
    rows: published.rows.map(({ id, officialUrl, termsUrl }) => ({ id, officialUrl, termsUrl })),
    requiresOfficialConditionsReview: true };
  await write(resolve(source), report);
  const failures = pages.filter(page => page.transport !== "ok").length;
  console.log(JSON.stringify({ sources: pages.length, failures, candidates: scan.candidates.length, discoveryIssues: scan.problems.length, verifyRenderedPrices: true }));
  if (failures || scan.problems.length) process.exitCode = 2;
} else if (command === "reconcile" && source && destination) {
  const compared = reconcilePrices(published, await read(source));
  await write(resolve(destination), compared);
  console.log(JSON.stringify({ rows: compared.catalog.rows.length, changes: compared.changes, issues: compared.issues }));
} else {
  throw Error("Usage: validate | check <private-report.json> | reconcile <reviewed-observations.json> <private-result.json>");
}
