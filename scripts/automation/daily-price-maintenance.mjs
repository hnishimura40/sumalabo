#!/usr/bin/env node
import { spawn } from "node:child_process";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { reconcilePrices } from "../../src/lib/mnp-device-prices.mjs";
import { reconcilePhoneOffers } from "../../src/lib/phone-return-watch.mjs";

import { reviewDiscovery, health } from "./mobile-discovery.mjs";

const [command, directory, input, flag] = process.argv.slice(2);
const stateRoot = process.env.SUMALABO_PRICE_RUNS_DIR || join(homedir(), ".sumalabo", "state", "price-maintenance");
const read = async path => JSON.parse((await readFile(path, "utf8")).replace(/^\uFEFF/, ""));
async function write(path, value) {
  await mkdir(dirname(path), { recursive: true });
  const temp = path + "." + process.pid + ".tmp";
  await writeFile(temp, JSON.stringify(value, null, 2) + "\n", { flag: "wx" });
  await rename(temp, path);
}

function runCheck(script, path) {
  const file = fileURLToPath(new URL(script, import.meta.url));
  return new Promise((resolveRun, reject) => {
    const processRun = spawn(process.execPath, [file, "check", path], { stdio: "inherit", windowsHide: true });
    processRun.once("error", reject);
    processRun.once("exit", code => [0, 2].includes(code) ? resolveRun(code) : reject(Error(script + " failed: " + code)));
  });
}

function summarize(updated, ended, issues) {
  return { updated, ended, failed: issues.filter(row => row.kind === "failed").length,
    held: issues.filter(row => row.kind === "held").length };
}

if (!directory) throw Error("Usage: daily-price-maintenance.mjs check <run-dir> | review <run-dir> <reviewed.json> [--apply] | record <run-dir> <published-commit|no-change|blocked>");
const runDir = resolve(directory);
const reviewPath = join(runDir, "review.json");
const mnpPath = fileURLToPath(new URL("../../data/mnp-device-prices.json", import.meta.url));
const iphonePath = fileURLToPath(new URL("../../data/phone-return-watch.json", import.meta.url));

const queue = join(stateRoot, 'mnp-pending.json');
const snapshot = join(runDir, 'discovery.json');
async function optional(file, fallback) {
  try { return await read(file); } catch (e) {
    if (e.code === 'ENOENT') return fallback;
    throw e;
  }
}
if (command === "check") {
  if (await optional(join(runDir, 'check.json'), null)) throw Error("Use a fresh run directory");
  const results = await Promise.allSettled([
    runCheck("./mnp-device-prices.mjs", join(runDir, "official-mnp.json")),
    runCheck("./phone-return-watch.mjs", join(runDir, "official-iphone.json")),
  ]);
  const entries = results.map(result => result.status === "fulfilled" ? result.value : { error: result.reason.message });
  const checkedAt = new Date().toISOString();
  const check = { checkedAt, mnp: entries[0], iphone: entries[1] };
  const prior = await optional(queue, { pending: [] });
  const scan = results[0].status === 'fulfilled' ? (await read(join(runDir, 'official-mnp.json'))).scan : null;
  const discovery = reviewDiscovery(scan, (await read(mnpPath)).rows, [], checkedAt, prior.pending);
  await write(snapshot, { checkedAt, ...discovery });
  await write(queue, { checkedAt, pending: discovery.pending });
  const failed = results.some(r => r.status === 'rejected');
  const incomplete = entries.includes(2) || discovery.pending.length || discovery.problems.length;
  const acquisition = failed ? 'failed' : incomplete ? 'partial' : 'complete';
  await write(join(runDir, "check.json"), { ...check, acquisition, pending: discovery.pending.length });
  console.log(JSON.stringify({ acquisition, pending: discovery.pending.length, issues: discovery.problems.length }));
  if (failed || incomplete) process.exitCode = failed ? 1 : 2;
} else if (command === "review" && input && [undefined, "--apply"].includes(flag)) {
  const now = new Date();
  const checked = await read(join(runDir, "check.json"));
  const finished = Date.parse(checked.checkedAt);
  if (!Number.isFinite(finished) || finished > now || now - finished > 86_400_000)
    throw Error("公式巡回の日時が無効、または24時間を過ぎています");
  const reviewed = await read(input);
  const oldMnp = await read(mnpPath);
  const oldIphone = await read(iphonePath);
  const requireComplete = reviewed.scope !== "partial";
  const mnp = reconcilePrices(oldMnp, reviewed.mnp, { now: now.toISOString(), requireComplete });
  const iphone = reconcilePhoneOffers(oldIphone, reviewed.iphone?.observations, { now: +now, requireComplete });
  const stats = {
    mnp: summarize(mnp.catalog.rows.filter(row => row.status === "verified"
      && oldMnp.rows.find(old => old.id === row.id)?.checkedAt !== row.checkedAt).length,
    mnp.changes.filter(row => row.kind === "ended").length, mnp.issues),
    iphone: summarize(iphone.accepted.filter(row => row.status === "verified").length,
      iphone.accepted.filter(row => row.status === "ended").length, iphone.issues),
  };
  const changes = { mnp: JSON.stringify(mnp.catalog) !== JSON.stringify(oldMnp), iphone: iphone.accepted.length > 0 };
  const scan = (await optional(join(runDir, 'official-mnp.json'), {})).scan;
  const discovery = reviewDiscovery(scan, mnp.catalog.rows, reviewed.mnp.decisions, now.toISOString(),
    (await optional(snapshot, {})).pending);
  const scope = requireComplete ? "full" : "partial";
  const acquisition = health(checked, discovery, stats, scope);
  const report = { scope, acquisition, discovery, checkedAt: checked.checkedAt, reviewedAt: now.toISOString(), applied: flag === "--apply", stats, changes,
    mnpIssues: mnp.issues, iphoneIssues: iphone.issues, mnpChanges: mnp.changes };
  await write(join(runDir, "next-mnp.json"), mnp.catalog);
  await write(join(runDir, "next-iphone.json"), iphone.catalog);
  if (flag === "--apply") {
    if (changes.mnp) await write(mnpPath, mnp.catalog);
    if (changes.iphone) await write(iphonePath, iphone.catalog);
  }
  await write(reviewPath, report);
  console.log(JSON.stringify({ runDir, ...stats, changes, acquisition, pending: discovery.pending.length }));
} else if (command === "record" && input) {
  const report = await read(reviewPath);
  let status = input;
  let commit = null;
  if (status === "no-change" && Object.values(report.changes).some(Boolean)) throw Error("Differences still exist");
  if (!["blocked", "no-change"].includes(status)) {
    if (!/^[a-f0-9]{12,40}$/.test(input) || !report.applied) throw Error("Applied review and a published commit are required");
    const response = await fetch("https://sumalabo.com/version.json", { signal: AbortSignal.timeout(20_000), cache: "no-store" });
    if (!response.ok || (await response.json()).commit !== input.slice(0, 12)) throw Error("Published build does not match");
    for (const slug of ['mnp-smartphone-price-comparison','iphone-18-pro-return-price-watch']) {
      const base = 'https://sumalabo.com';
      const options = { signal: AbortSignal.timeout(20_000), cache: 'no-store', redirect: 'error' };
      const [page, verify] = await Promise.all([fetch(base+'/articles/'+slug+'/',options),
        fetch(base+'/api/verify-publication?slug='+slug+'&strict=1',options)]);
      if (page.status!==200 || !verify.ok || (await verify.json()).status!=='published')
        throw Error("Strict publication check failed: "+slug);
    }
    status = "published";
    commit = input;
  }
  const acquisition = report.acquisition ?? "partial";
  const pending = report.discovery?.pending ?? [];
  const current = await optional(queue, {});
  if (current.checkedAt && current.checkedAt !== report.checkedAt) throw Error('A newer scan owns the queue');
  const receipt = { acquisition, pending: status==='blocked' ? current.pending?.length : pending.length,
    pendingBands: status==="blocked" ? undefined : report.discovery?.bands,
    discoveryIssues: report.discovery?.problems.length, scope: report.scope, reviewedAt: report.reviewedAt, recordedAt: new Date().toISOString(), status, commit, stats: report.stats };
  await write(join(runDir, "publication.json"), receipt);
  if (status!=='blocked' && report.discovery && current.checkedAt===report.checkedAt)
    await write(queue, { checkedAt: report.checkedAt, pending });
  await write(join(stateRoot, "latest.json"), receipt);
  console.log(JSON.stringify(receipt));
} else {
  throw Error("Unrecognized daily price maintenance command");
}
