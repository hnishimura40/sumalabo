#!/usr/bin/env node
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { reconcilePhoneOffers, validateObservations } from "../../src/lib/phone-return-watch.mjs";
import { sweepOfficialSources } from "./price-source-check.mjs";

const catalogUrl = new URL("../../data/phone-return-watch.json", import.meta.url);
const catalog = validateObservations(JSON.parse(await readFile(catalogUrl, "utf8")));
const [command, input, flag] = process.argv.slice(2);
const naturalKey = row => [row.device, row.capacityGb, row.offerId].join("/");
const latest = new Map(catalog.observations.map(row => [naturalKey(row), row]));

if (command === "check" && input) {
  // Keep each source tied to the offers which actually cite it. A redirect
  // to a different retailer is not evidence for the original store.
  const targets = new Map();
  for (const [key,row] of latest) {
    for (const {url} of row.sources) {
      if (!targets.has(url)) targets.set(url, new Set());
      targets.get(url).add(key);
    }
  }
  const fetched = await sweepOfficialSources([...targets.keys()].map(url => ({ url, hosts: [new URL(url).hostname] })));
  const results = fetched.map(result => ({ ...result, offers: [...targets.get(result.address)],
    outcome: result.transport === "ok" ? "fetched" : "unconfirmed" }));
  await mkdir(dirname(input), { recursive: true });
  await writeFile(input, JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2) + "\n", "utf8");
  console.log(JSON.stringify({ sources: results.length, unavailable: results.filter(row => row.outcome === "unconfirmed").length }));
  if (results.some(row => row.outcome === "unconfirmed")) process.exitCode = 2;
} else if (command === "append" && input && [undefined, "--apply"].includes(flag)) {
  const { observations } = JSON.parse((await readFile(input, "utf8")).replace(/^\uFEFF/, ""));
  const result = reconcilePhoneOffers(catalog, observations, { requireComplete: false });
  console.log(JSON.stringify({ appended: result.accepted.length, issues: result.issues }));
  if (flag === "--apply" && result.accepted.length) {
    const tempUrl = new URL("phone-return-watch.json.next", catalogUrl);
    await writeFile(tempUrl, JSON.stringify(result.catalog, null, 2) + "\n", { encoding: "utf8", flag: "wx" });
    await rename(tempUrl, catalogUrl);
  }
} else {
  console.error("Usage: phone-return-watch.mjs check <private-report.json> | append <reviewed.json> [--apply]");
  process.exitCode = 1;
}
