#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import crypto from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { OUTCOMES, outcomeFile, recordRunOutcome } from "./night-run-contract.mjs";
import { inspectRunnerHygiene } from "./runner-hygiene.mjs";
import { runNpmSync, processFailureDetail } from "./npm-process.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const ENVIRONMENT_FILE = path.join(ROOT, "config", "night-environment.json");
const LATEST_ENTRY_FILE = path.join(ROOT, "logs", "night", process.env.SUMALABO_SLOT === "mobile" ? "latest-entry.mobile.json" : "latest-entry.json");

function run(command, args) {
  return spawnSync(command, args, { cwd: ROOT, encoding: "utf8", windowsHide: true });
}

let validationOnly = false;
function writeLatestEntry(value) {
  if (validationOnly || value.reason === 'scheduled_acceptance' || value.reason === 'invalid_or_expired_acceptance_request') return;
  mkdirSync(path.dirname(LATEST_ENTRY_FILE), { recursive: true });
  const temporary = `${LATEST_ENTRY_FILE}.${process.pid}.tmp`;
  writeFileSync(temporary, `${JSON.stringify(value, null, 2)}\n`, "utf8");
  renameSync(temporary, LATEST_ENTRY_FILE);
}

export function isolatedShellOptions({ cwd = ROOT, env = process.env } = {}) {
  return {
    cwd,
    env,
    detached: process.platform === "win32",
    windowsHide: true,
    stdio: ["ignore", "pipe", "pipe"],
  };
}

export function runIsolatedShell(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, isolatedShellOptions(options));
    child.stdout?.pipe(process.stdout);
    child.stderr?.pipe(process.stderr);
    child.once("error", reject);
    child.once("exit", (code, signal) => resolve({ status: code ?? 1, signal: signal || null }));
  });
}

export function runPowerShellIsolated(scriptPath, scriptArgs = [], options = {}) {
  const powershellArgs = [
    "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", scriptPath,
    ...scriptArgs,
  ];
  if (process.platform === "win32") {
    // A directly detached powershell.exe can return 0 without running -File on
    // Windows. A detached cmd.exe owns the new process group, waits for
    // PowerShell, and preserves its real exit code.
    return runIsolatedShell("cmd.exe", ["/d", "/c", "powershell.exe", ...powershellArgs], options);
  }
  return runIsolatedShell("powershell.exe", powershellArgs, options);
}

function runIdFor(date) {
  const pad = (value, width = 2) => String(value).padStart(width, "0");
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}.${pad(date.getMilliseconds(), 3)}`;
}

function fail(runId, startedAt, reason, detail) {
  const record = recordRunOutcome({ runId, outcome: OUTCOMES.FAILED, reason, detail }, { root: ROOT, startedAt });
  writeLatestEntry({ runId, startedAt, finishedAt: record.finishedAt, status: "failed", outcome: record.outcome, reason: record.reason });
  console.error(`[night-entry] ${reason}`);
  process.exitCode = 30;
}

async function main() {
  const started = new Date();
  const startedAt = started.toISOString();
  const runId = runIdFor(started);
  process.env.SUMALABO_NIGHT_RUN_ID = runId;
  process.env.SUMALABO_NIGHT_RUN_STARTED_AT = startedAt;
  // A repeated trigger must not replace a completed slot's watchdog evidence.
  const slot = process.env.SUMALABO_SLOT === "mobile" ? "mobile" : "morning";
  const folder = path.dirname(LATEST_ENTRY_FILE);
  const acceptance = path.join(folder, slot === "mobile" ? "mobile-acceptance.request.json" : "scheduled-acceptance.request.json");
  validationOnly = existsSync(acceptance);
  if (validationOnly) process.env.SUMALABO_VALIDATION_ONLY = "1";
  if (!validationOnly) {
    const day = new Date(started.getTime()+9*3600000).toISOString().slice(0,10);
    const key = day + (slot === "mobile" ? ".mobile" : "");
    const claim = path.join(folder, key + ".claimed");
    mkdirSync(folder,{recursive:true});
    if (existsSync(path.join(folder, key + ".completion.json"))) { process.exitCode=20; return; }
    try { writeFileSync(claim, runId, {flag:"wx"}); }
    catch (e) { if (e.code !== "EEXIST") throw e; process.exitCode=20; return; }
    writeLatestEntry({ runId, startedAt, status: "entry_started" });
  }

  try { JSON.parse(readFileSync(ENVIRONMENT_FILE, "utf8").replace(/^\uFEFF/u, "")); }
  catch (error) { fail(runId, startedAt, "runner_environment_definition_invalid", error.message); }
  if (process.exitCode !== 30) {
    try {
      const hygiene = inspectRunnerHygiene({ root: ROOT, environmentFile: ENVIRONMENT_FILE, cleanup: true });
      if (!hygiene.ok) fail(runId, startedAt, hygiene.reason, String(hygiene.gitError || hygiene.dangerous.join("\n")).slice(0, 2000));
    } catch (error) {
      fail(runId, startedAt, "runner_cleanup_allowlist_failed", error.message);
    }
  }
  if (process.exitCode !== 30) {
    const fetch = run("git", ["fetch", "origin", "main", "--prune"]);
    if (fetch.status !== 0) fail(runId, startedAt, "runner_clone_fetch_failed", String(fetch.stderr || "").trim());
    else {
      const checkout = run("git", ["checkout", "--detach", "origin/main"]);
      if (checkout.status !== 0) fail(runId, startedAt, "runner_clone_checkout_failed", String(checkout.stderr || "").trim());
      else {
        const nodeModules = path.join(ROOT, "node_modules");
        const lockFile = path.join(ROOT, "package-lock.json");
        const marker = path.join(ROOT, "logs", "night", "runner-package-lock.sha256");
        const lockHash = existsSync(lockFile) ? crypto.createHash("sha256").update(readFileSync(lockFile)).digest("hex") : "no-lockfile";
        const installedHash = existsSync(marker) ? readFileSync(marker, "utf8").trim() : "";
        if (!existsSync(nodeModules) || installedHash !== lockHash) {
          const install = runNpmSync(["ci", "--no-audit", "--no-fund"], { cwd: ROOT, encoding: "utf8", windowsHide: true });
          if (install.status !== 0) {
            fail(runId, startedAt, "runner_clone_dependency_install_failed", processFailureDetail(install));
          } else {
            mkdirSync(path.dirname(marker), { recursive: true });
            writeFileSync(marker, `${lockHash}\n`, "utf8");
          }
        }
        if (process.exitCode !== 30) {
          const shell = await runPowerShellIsolated(
            path.join(ROOT, "scripts", "automation", "night-run.ps1"),
            [],
            { cwd: ROOT, env: process.env },
          );
          if (!existsSync(outcomeFile(runId, ROOT))) {
            fail(runId, startedAt, "night_run_returned_without_contract", `exit=${shell.status ?? 1}`);
          } else {
            const record = JSON.parse(readFileSync(outcomeFile(runId, ROOT), "utf8").replace(/^\uFEFF/u, ""));
            writeLatestEntry({ runId, startedAt, finishedAt: record.finishedAt, status: "completed", outcome: record.outcome, reason: record.reason });
            process.exitCode = shell.status ?? 30;
          }
        }
      }
    }
  }
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isDirectRun) await main();
