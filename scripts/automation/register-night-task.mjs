#!/usr/bin/env node
// scripts/automation/register-night-task.mjs — 夜間自動運転のタスクスケジューラ登録。

import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import process from "node:process";
import { existsSync } from "node:fs";
import { ENTRY_ROOT, NIGHT_ENVIRONMENT } from "./night-environment.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const TASK_NAME = "Sumalabo Night Driver";
export const WATCHDOG_TASK_NAME = "Sumalabo Night Watchdog";
export const AUTH_PROBE_TASK_NAME = "Sumalabo Codex Auth Probe";
export const LEGACY_AUTH_PROBE_TASK_NAME = "Sumalabo Claude Auth Probe";
export const FORBIDDEN_PRODUCTION_FLAGS = /-(?:RunnerSelfTest|BrowserCheckOnly|DryRun|TestMode)\b/i;
export const DRIVER_ENTRY = path.join(ENTRY_ROOT, "sumalabo-night-entry.cmd");
export const WATCHDOG_ENTRY = path.join(ENTRY_ROOT, "sumalabo-night-watchdog-entry.cmd");
export const AUTH_PROBE_ENTRY = path.join(ENTRY_ROOT, "sumalabo-night-auth-probe-entry.cmd");

export const QUIET_EXE = path.join(ENTRY_ROOT,NIGHT_ENVIRONMENT.quietTasks.launcher);
export const MOBILE_TASK = "Sumalabo Mobile Driver";
export const MOBILE_WATCH = "Sumalabo Mobile Watchdog";
export function buildNightTaskCommand() {
  return QUIET_EXE + " morning";
}

export function validateNightTaskXml(xml, root = ROOT) {
  const text = String(xml || "");
  const expectedScript = QUIET_EXE;
  const problems = [];
  if (!text.includes("<Command>"+QUIET_EXE+"</Command>")) problems.push("quiet_launcher_missing");
  if (!/<Arguments>morning<\/Arguments>/.test(text)) problems.push("morning_role_missing");
  if (FORBIDDEN_PRODUCTION_FLAGS.test(text)) problems.push("test_flag_present");
  if (!/<ExecutionTimeLimit>PT12H<\/ExecutionTimeLimit>/i.test(text)) problems.push("execution_time_limit_not_12h");
  if (!/<DisallowStartIfOnBatteries>false<\/DisallowStartIfOnBatteries>/i.test(text)) problems.push("battery_start_disallowed");
  if (!/<StopIfGoingOnBatteries>false<\/StopIfGoingOnBatteries>/i.test(text)) problems.push("battery_stop_enabled");
  if (!/<StopOnIdleEnd>false<\/StopOnIdleEnd>/i.test(text)) problems.push("idle_stop_enabled");
  return { ok: problems.length === 0, problems, expectedScript };
}

function queryAndValidateRegistration() {
  const query = spawnSync("schtasks", ["/query", "/tn", TASK_NAME, "/xml"], { encoding: "utf-8" });
  if (query.status !== 0) return { ok: false, problems: ["task_query_failed"], detail: query.stderr || query.stdout };
  return { ...validateNightTaskXml(query.stdout), xml: query.stdout };
}

function main() {
  const argv = process.argv.slice(2);
  const timeIdx = argv.indexOf("--time");
  const time = timeIdx >= 0 ? argv[timeIdx + 1] : "04:30";
  const remove = argv.includes("--remove");
  const validateOnly = argv.includes("--validate-registration");
  const leaveDisabled = argv.includes("--disabled");

  if (validateOnly) {
    const result = queryAndValidateRegistration();
    console.log(JSON.stringify({ ok: result.ok, taskName: TASK_NAME, problems: result.problems, expectedScript: result.expectedScript }, null, 2));
    process.exitCode = result.ok ? 0 : 1;
    return;
  }
  if (remove) {
    let status = 0;
    for (const taskName of [TASK_NAME, WATCHDOG_TASK_NAME, AUTH_PROBE_TASK_NAME, LEGACY_AUTH_PROBE_TASK_NAME, MOBILE_TASK, MOBILE_WATCH]) {
      const r = spawnSync("schtasks", ["/delete", "/tn", taskName, "/f"], { encoding: "utf-8" });
      console.log(r.stdout || r.stderr);
      if (r.status !== 0) status = r.status ?? 1;
    }
    process.exitCode = status;
    return;
  }
  if (!/^\d{2}:\d{2}$/.test(time)) {
    console.error("--time は HH:MM 形式（例: 04:30）");
    process.exitCode = 2;
    return;
  }

  if (!existsSync(QUIET_EXE)) throw Error("Build QuietNight.cs as a WinExe in the entry directory first.");
  const prepare = spawnSync(process.execPath, [path.join(ROOT, "scripts", "automation", "prepare-night-runner.mjs")], { encoding: "utf-8", cwd: ROOT });
  console.log(prepare.stdout || prepare.stderr);
  if (prepare.status !== 0) { process.exitCode = prepare.status ?? 1; return; }

  const taskCommand = buildNightTaskCommand();
  const r = spawnSync("schtasks", ["/create", "/tn", TASK_NAME, "/tr", taskCommand, "/sc", "daily", "/st", time, "/f"], { encoding: "utf-8" });
  console.log(r.stdout || r.stderr);
  if (r.status === 0) {
    spawnSync("schtasks", ["/delete", "/tn", LEGACY_AUTH_PROBE_TASK_NAME, "/f"], { encoding: "utf-8" });
    const watchdogTr = QUIET_EXE + " watch";
    const w = spawnSync("schtasks", ["/create", "/tn", WATCHDOG_TASK_NAME, "/tr", watchdogTr, "/sc", "daily", "/st", "05:30", "/f"], { encoding: "utf-8" });
    console.log(w.stdout || w.stderr);
    if (w.status !== 0) { process.exitCode = w.status ?? 1; return; }
    const authTr = QUIET_EXE + " auth";
    const a = spawnSync("schtasks", ["/create", "/tn", AUTH_PROBE_TASK_NAME, "/tr", authTr, "/sc", "daily", "/st", "03:30", "/f"], { encoding: "utf-8" });
    console.log(a.stdout || a.stderr);
    if (a.status !== 0) { process.exitCode = a.status ?? 1; return; }
    for (const [task,role,at] of [[MOBILE_TASK,"mobile",NIGHT_ENVIRONMENT.quietTasks.mobileTime],[MOBILE_WATCH,"mobile-watch",NIGHT_ENVIRONMENT.quietTasks.mobileWatchTime]]) {
      const result=spawnSync("schtasks",["/create","/tn",task,"/tr",QUIET_EXE+" "+role,"/sc","daily","/st",at,"/f"],{encoding:"utf8",windowsHide:true});
      if (result.status!==0) throw Error("mobile_task_registration_failed:"+task);
    }
    const harden = spawnSync("powershell.exe", ["-NoProfile", "-Command", [
      `$names=@('${TASK_NAME}','${WATCHDOG_TASK_NAME}','${AUTH_PROBE_TASK_NAME}','${MOBILE_TASK}','${MOBILE_WATCH}')`,
      "foreach($name in $names){$settings=New-ScheduledTaskSettingsSet -Priority 8 -WakeToRun -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -DontStopOnIdleEnd -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Hours 12); Set-ScheduledTask -TaskName $name -Settings $settings | Out-Null}",
    ].join("; ")], { encoding: "utf-8" });
    if (harden.status !== 0) console.warn(`警告: 復帰・取りこぼし設定の反映に失敗: ${harden.stderr || harden.stdout}`);
    if (leaveDisabled) {
      const disable = spawnSync("powershell.exe", ["-NoProfile", "-Command", [
        `$names=@('${TASK_NAME}','${WATCHDOG_TASK_NAME}','${AUTH_PROBE_TASK_NAME}','${MOBILE_TASK}','${MOBILE_WATCH}')`,
        "foreach($name in $names){Disable-ScheduledTask -TaskName $name | Out-Null}",
      ].join("; ")], { encoding: "utf-8" });
      if (disable.status !== 0) {
        console.error(`failed to leave scheduled tasks disabled: ${disable.stderr || disable.stdout}`);
        process.exitCode = disable.status ?? 1;
        return;
      }
    }
    const registration = queryAndValidateRegistration();
    if (!registration.ok) {
      console.error(`本番タスク登録検査に失敗: ${registration.problems.join(", ")}`);
      process.exitCode = 1;
      return;
    }
    console.log(`登録完了: "${AUTH_PROBE_TASK_NAME}" 03:30 / "${TASK_NAME}" ${time} / "${WATCHDOG_TASK_NAME}" 05:30 / ${MOBILE_TASK} ${NIGHT_ENVIRONMENT.quietTasks.mobileTime} / ${MOBILE_WATCH} ${NIGHT_ENVIRONMENT.quietTasks.mobileWatchTime}`);
    const q = spawnSync("schtasks", ["/query", "/tn", TASK_NAME, "/v", "/fo", "list"], { encoding: "utf-8" });
    console.log(q.stdout);
  }
  process.exitCode = r.status ?? 1;
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isDirectRun) main();
