import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { runNpmSync, processFailureDetail } from "../../scripts/automation/npm-process.mjs";

test("actual npm launcher works without a command shell", () => {
  const result = runNpmSync(["--version"], { encoding: "utf8" });
  assert.equal(result.status, 0, processFailureDetail(result));
  assert.match(result.stdout.trim(), /^\d+\.\d+\.\d+/);
});

test("npm ci works in a path with spaces and Japanese text; invalid locks fail", () => {
  const root = mkdtempSync(path.join(os.tmpdir(), "sumalabo npm 日本語 "));
  writeFileSync(path.join(root, "package.json"), JSON.stringify({name:"night-install-check",version:"1.0.0",private:true}));
  const args = ["install", "--package-lock-only", "--offline", "--no-audit", "--no-fund", "--ignore-scripts"];
  const lock = runNpmSync(args, {cwd:root,encoding:"utf8"});
  assert.equal(lock.status, 0, processFailureDetail(lock));
  const ci = runNpmSync(["ci", "--offline", "--no-audit", "--no-fund", "--ignore-scripts"], {cwd:root,encoding:"utf8"});
  assert.equal(ci.status, 0, processFailureDetail(ci));
  assert.equal(existsSync(path.join(root, "package-lock.json")), true);
  writeFileSync(path.join(root, "package-lock.json"), "broken lock");
  const failed = runNpmSync(["ci", "--offline", "--no-audit", "--no-fund", "--ignore-scripts"], {cwd:root,encoding:"utf8"});
  assert.notEqual(failed.status, 0);
  assert.ok(processFailureDetail(failed).length > 0);
});

test("spawn errors remain visible even when no output was produced", () => {
  assert.match(processFailureDetail({error:{code:"EINVAL",message:"spawn failed"},stdout:null,stderr:null}), /EINVAL.*\nspawn failed/);
});
