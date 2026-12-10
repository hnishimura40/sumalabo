import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { setTimeout } from "node:timers/promises";

export function isAstroContentCacheRenameFailure(diagnostics) {
  return /EPERM:[^\r\n]*\brename [^\r\n]*[\\/]\.astro[\\/]content-modules\.mjs\.tmp['"]? -> [^\r\n]*[\\/]\.astro[\\/]content-modules\.mjs(?:['"]|\s|$)/i.test(diagnostics);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const require = createRequire(import.meta.url);
  const packagePath = require.resolve("astro/package.json");
  const cliPath = resolve(dirname(packagePath), require(packagePath).bin.astro);
  const windows = process.platform === "win32";
  const args = [cliPath, "build", ...process.argv.slice(2)];
  const build = () => {
    const result = spawnSync(process.execPath, args, {
      stdio: windows ? ["inherit", "pipe", "pipe"] : "inherit",
      encoding: "utf8",
      maxBuffer: 32 * 1024 * 1024,
    });
    if (result.stdout) process.stdout.write(result.stdout);
    if (result.stderr) process.stderr.write(result.stderr);
    if (result.error) console.error(result.error);
    return result;
  };
  let result = build();
  if (windows && result.status > 0 && isAstroContentCacheRenameFailure([result.stdout, result.stderr].join("\n"))) {
    console.warn("[build] Astro の content-modules キャッシュの置換に失敗。2秒後にビルドを1回再試行します。");
    await setTimeout(2000);
    result = build();
  }
  process.exitCode = result.status ?? 1;
}
