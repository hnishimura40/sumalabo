// 並走（shadow）の共通処理。夜間本番のスクリプトからは import されない。
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

export function loadConfig(file = path.join(REPO, "config/shadow-templates.json")) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

export function git(repo, args, { allowFail = false } = {}) {
  const r = spawnSync("git", ["-C", repo, ...args], { encoding: "utf8", maxBuffer: 32 * 1024 * 1024, windowsHide: true });
  if (r.status !== 0 && !allowFail) throw new Error(`git ${args.join(" ")} failed: ${(r.stderr || "").slice(0, 300)}`);
  return r.status === 0 ? r.stdout : null;
}

/** origin/main の最新の記事マージ（preview/<slug>）を新しい順に返す。作業ツリーには触れない */
export function recentArticleMerges(repo, limit = 6) {
  const out = git(repo, ["log", "origin/main", "--merges", "--grep=preview/", `-n${limit}`, "--format=%H\t%cI\t%s"]);
  return out.trim().split("\n").filter(Boolean).map((line) => {
    const [sha, at, subject] = line.split("\t");
    const slug = /preview\/([\w-]+)/.exec(subject)?.[1];
    return { sha, at, slug };
  }).filter((m) => m.slug);
}

export function showFile(repo, ref, file) {
  return git(repo, ["show", `${ref}:${file}`], { allowFail: true });
}

export function runsDir(cfg) {
  return path.join(cfg.outputRoot, "runs");
}

export function listRuns(cfg) {
  const dir = runsDir(cfg);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).sort().map((name) => {
    const f = path.join(dir, name, "run.json");
    return fs.existsSync(f) ? { name, dir: path.join(dir, name), ...JSON.parse(fs.readFileSync(f, "utf8")) } : null;
  }).filter(Boolean);
}

export function jstStamp(d = new Date()) {
  const j = new Date(d.getTime() + 9 * 3600 * 1000);
  return j.toISOString().slice(0, 19).replace("T", " ");
}
