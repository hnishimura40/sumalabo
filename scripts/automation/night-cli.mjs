import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { NIGHT_ENVIRONMENT } from './night-environment.mjs';

// Resolve the current user's installed package after Store updates, without changing global CLI settings.
let resolved;
export function nightCli() {
  if (resolved) return resolved;
  const { packageFamily, executable } = NIGHT_ENVIRONMENT.codex;
  if (packageFamily !== 'OpenAI.Codex_2p2nqsd0c76g0' || executable !== 'app\\resources\\codex.exe') throw Error('invalid_desktop_package');
  const shell = path.join(process.env.SystemRoot, 'System32','WindowsPowerShell','v1.0','powershell.exe');
  const location = execFileSync(shell, ['-NoProfile','-NonInteractive','-Command',
    "(Get-AppxPackage -Name OpenAI.Codex | Where-Object PackageFamilyName -eq '" + packageFamily + "' | Select-Object -First 1).InstallLocation"],
    { encoding:'utf8', windowsHide:true, timeout:30000 }).trim();
  const exe = path.join(location, executable);
  if (!path.isAbsolute(location) || !existsSync(exe)) throw Error('codex_desktop_missing');
  resolved = exe;
  return exe;
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) console.log(nightCli());
