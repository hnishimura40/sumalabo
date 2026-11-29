import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

// Windows batch launchers cannot be executed directly by spawnSync.
// Invoke the npm CLI shipped beside the running Node without a shell.
export function runNpmSync(args, options = {}) {
  if (process.platform !== "win32") return spawnSync("npm", args, { ...options, shell: false });
  const cli = path.join(path.dirname(process.execPath), "node_modules", "npm", "bin", "npm-cli.js");
  if (!existsSync(cli)) {
    const error = new Error(`npm CLI missing beside Node: ${cli}`);
    error.code = "NPM_CLI_NOT_FOUND";
    return { status: null, error, stdout: "", stderr: "" };
  }
  return spawnSync(process.execPath, [cli, ...args], { ...options, windowsHide: true, shell: false });
}

export function processFailureDetail(result) {
  return [result.error?.code, result.error?.message, result.stderr, result.stdout]
    .filter(Boolean).join("\n").trim().slice(-4000);
}
