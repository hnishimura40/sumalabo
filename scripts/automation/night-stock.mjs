#!/usr/bin/env node
// Operates only before the outer publisher. Never pushes, posts or schedules a run.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SLUG = /^20\d{4}-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const REASONS = new Set(["outer_scout_failed", "outer_refinement_failed", "codex_final_failure", "phase_a_output_missing"]);
const SLIDES = Array.from({ length: 8 }, (_, i) => "slide0" + (i + 1) + ".webp");
const REPORTS = ["independent-inspection.json", "hand-crop-inspection.json"];
const REQUIRED = ["article.mdx", "thumbnail.webp", ...SLIDES, "final_article.md", "review_report.md", "slide_plan.md"];
const ALLOWED = new Set([...REQUIRED, "research_report.md", "editorial_selection.md", "draft_article.md", "revised_article.md"]);
const digest = bytes => createHash("sha256").update(bytes).digest("hex");
const json = file => JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
const list = dir => existsSync(dir) ? readdirSync(dir) : [];
const jst = date => new Date(+new Date(date) + 9 * 3600000).toISOString().slice(0, 19) + "+09:00";
const day = date => jst(date).slice(0, 10);
const key = slug => slug.replace(/^20\d{4}-/, "");
function requireOk(ok, reason) { if (!ok) throw new Error(reason); }
function writeOnce(file, data) {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, data, { flag: "wx" });
}

// Read once: the exact bytes validated against the trusted pin are the ones staged.
// Only the read-only checker accepts a custom directory on the command line.
export function inspectStock({ root = ROOT, stockRoot, now = new Date() }) {
  const pin = readFileSync(path.join(root, "config/night-stock.sha256"), "utf8").trim();
  const raw = readFileSync(path.join(stockRoot, "manifest.json"));
  requireOk(pin === digest(raw), "stock_manifest_digest_mismatch");
  const manifest = JSON.parse(raw.toString("utf8").replace(/^\uFEFF/, ""));
  requireOk(manifest.schemaVersion === 1 && Array.isArray(manifest.articles), "invalid_stock_manifest");
  const ids = new Set(), slugs = new Set();
  const used = new Set(), held = new Set();
  for (const [dir, suffix, keys] of [
    ["content/articles", ".mdx", used],
    ["logs/article", ".publish-handoff.json", held],
    ...REPORTS.map(name => ["logs/article", "." + name, held]),
    ["drafts/refinement", "", held],
  ]) {
    for (const name of list(path.join(root, dir))) {
      if (name.endsWith(suffix)) keys.add(key(name.slice(0, name.length - suffix.length)));
    }
  }
  const reservations = path.join(root, "logs/night/stock");
  for (const name of list(reservations).filter(file => /^\d{4}-\d{2}-\d{2}\.json$/.test(file))) {
    const prior = json(path.join(reservations, name));
    requireOk(SLUG.test(prior.slug), "invalid_stock_reservation");
    held.add(key(prior.slug));
  }

  return manifest.articles.map(item => {
    const { id, slug: base, status, files } = item;
    requireOk(typeof id === "string" && /^\d{2}$/.test(id) && !ids.has(id), "invalid_stock_id");
    requireOk(typeof base === "string" && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(base) && !slugs.has(base), "invalid_stock_slug");
    ids.add(id);
    slugs.add(base);
    const slug = day(now).slice(0, 7).replace("-", "") + "-" + base;
    if (status !== "ready" || held.has(base) || used.has(base)) return { id, slug, state: used.has(base) ? "used" : "hold" };
    try {
      const dir = path.join(stockRoot, id);
      requireOk(lstatSync(dir).isDirectory(), "invalid_stock_folder");
      requireOk(files && REQUIRED.every(name => Object.hasOwn(files, name)), "missing_required_digest");
      const bytes = new Map();
      for (const [name, hash] of Object.entries(files)) {
        requireOk(ALLOWED.has(name), "unexpected_stock_file");
        const file = path.join(dir, name);
        requireOk(lstatSync(file).isFile(), "invalid_stock_file");
        const content = readFileSync(file);
        requireOk(content.length && digest(content) === hash, "stock_file_digest_mismatch:" + name);
        bytes.set(name, content);
      }
      const source = bytes.get("article.mdx").toString("utf8").replace(/^\uFEFF/, "");
      const fm = source.match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n/);
      const title = fm?.[1].match(/^title: "(.+)"\r?$/m)?.[1];
      requireOk(title && fm[1].includes('slug: "' + base + '"') && /^status: "ready"\r?$/m.test(fm[1])
        && !/^draft: true/m.test(fm[1]) && !/^hasAffiliate: true/m.test(fm[1]), "invalid_stock_frontmatter");
      const stamp = jst(now);
      let header = fm[1];
      for (const [field, value] of Object.entries({ slug, pubDate: day(now), updated: day(now), publishAt: stamp })) {
        const pattern = new RegExp("^" + field + ": [^\\r\\n]+", "gm");
        requireOk(header.match(pattern)?.length === 1, "stock_missing_field:" + field);
        header = header.replace(pattern, field + ': "' + value + '"');
      }
      const updatePaths = text => text
        .replaceAll("/images/articles/" + base + "/", "/images/articles/" + slug + "/")
        .replaceAll("/images/thumbnails/" + base + ".webp", "/images/thumbnails/" + slug + ".webp");
      const mdx = updatePaths("---\n" + header + "\n---\n" + source.slice(fm[0].length));
      requireOk(mdx.includes('/images/thumbnails/' + slug + '.webp') &&
        SLIDES.every(name => mdx.includes("/images/articles/" + slug + "/" + name)), "stock_incomplete_image_references");
      bytes.set("article.mdx", Buffer.from(mdx));
      for (const [name, file] of bytes) {
        if (name.endsWith(".md")) bytes.set(name, Buffer.from(updatePaths(file.toString("utf8"))));
      }
      const reports = new Map();
      for (const name of REPORTS) {
        const file = path.join(dir, "production", name);
        requireOk(lstatSync(file).isFile(), "invalid_stock_report");
        const content = readFileSync(file);
        requireOk(digest(content) === item.reports?.[name], "stock_report_digest_mismatch:" + name);
        reports.set(name, content);
      }
      const review = JSON.parse(reports.get(REPORTS[0]).toString("utf8"));
      const hands = JSON.parse(reports.get(REPORTS[1]).toString("utf8"));
      requireOk(review.overallPass === true && review.slides?.length === 8 &&
        review.xSelection?.[0] === "thumbnail" && review.xSelection.length <= 4 &&
        review.xSelection.slice(1).every(id => SLIDES.includes(id + ".webp")) &&
        hands.verdictCounts?.needs_revision === 0, "stock_inspection_incomplete");
      return { id, slug, state: "available", title, bytes, reports, pin };
    } catch (error) {
      return { id, slug, state: "invalid", reason: error.code || error.message };
    }
  });
}

// No retries after a handoff, including inconclusive Phase B and X-only failures.
export function checkWindow({ root, runId, startedAt, now, reason, failedSlug }) {
  const night = path.join(root, "logs/night");
  requireOk(REASONS.has(reason) && /^\d{8}T\d{6}\.\d{3}$/.test(runId), "invalid_stock_trigger");
  requireOk(!failedSlug || SLUG.test(failedSlug), "invalid_failed_slug");
  requireOk(day(startedAt) === day(now) && Date.parse(startedAt) <= +now, "stock_window_closed");
  requireOk(!existsSync(path.join(night, "scheduled-acceptance.request.json"))
    && !existsSync(path.join(night, "run-contract", runId + ".json"))
    && !existsSync(path.join(night, "stock", day(now) + ".json")), "already_recorded_or_acceptance");
  const lock = json(path.join(night, "run.lock"));
  requireOk(lock.runId === runId && !lock.selfTest && !["running", "retry_wait"].includes(lock.status), "inactive_stock_lock");
  const outcomes = path.join(night, "run-contract/run-outcomes.jsonl");
  if (existsSync(outcomes)) {
    for (const line of readFileSync(outcomes, "utf8").split(/\r?\n/).filter(Boolean)) {
      const record = JSON.parse(line);
      if (record.primaryContract?.ok || ["success", "stopped_x_pending"].includes(record.outcome)) {
        requireOk(day(record.finishedAt) !== day(now), "article_already_published");
      }
    }
  }
  const article = path.join(root, "logs/article");
  for (const name of list(article).filter(f => f.endsWith(".publish-handoff.json"))) {
    const record = json(path.join(article, name));
    if (failedSlug && name === failedSlug + ".publish-handoff.json") {
      requireOk(record.slug === failedSlug && record.status === "failed"
        && Date.parse(record.createdAt || record.updatedAt) >= Date.parse(startedAt), "original_handoff_not_failed");
    }
    if (["ready", "pending", "completed"].includes(record.status)) {
      const date = record.completedAt || record.pendingAt || record.createdAt || record.updatedAt;
      requireOk(day(date) !== day(now), "publication_already_started");
    }
  }
}

export function prepareStock(options, { recover, preflight, validate, allowedPaths, now = () => new Date() }) {
  const { root, runId, reason, failedSlug } = options;
  checkWindow({ ...options, now: now() });
  const entries = inspectStock({ ...options, now: now() });
  const item = entries.find(entry => entry.state === "available");
  requireOk(item, "no_verified_unused_stock");
  const { id, slug, title, bytes, pin } = item;
  const paths = allowedPaths(slug);
  for (const relative of paths) requireOk(!existsSync(path.join(root, relative)), "stock_target_exists");
  const source = recover(options);
  preflight();
  const log = path.join(root, "logs/article", slug + ".publish-handoff.json");
  const stock = { id, slug, runId, reason, failedSlug: failedSlug || null, manifestSha256: pin, recovery: source };
  for (const [name, content] of bytes) {
    const relative = name === "article.mdx" ? paths[0] : name === "thumbnail.webp" ? paths[2]
      : path.join(name.endsWith(".md") ? paths[3] : paths[1], name);
    writeOnce(path.join(root, relative), content);
  }
  // Preserve inspection evidence for attachment selection, outside the publish paths.
  for (const [name, content] of item.reports) {
    writeOnce(path.join(root, "logs/article", slug + "." + name), content);
  }
  validate(slug);
  const checkedAt = now();
  checkWindow({ ...options, now: checkedAt });
  // Claim the entire night atomically before the publisher can see a ready handoff.
  // An interrupted or uncertain publish remains reserved for manual recovery.
  const ready = { schemaVersion: 1, slug, title, branch: "preview/" + slug, paths,
    status: "ready", createdAt: checkedAt.toISOString(), owner: "night-run-entry", stock };
  writeOnce(path.join(root, "logs/night/stock", day(checkedAt) + ".json"), JSON.stringify(stock, null, 2) + "\n");
  writeOnce(log, JSON.stringify(ready, null, 2) + "\n");
  return { ok: true, id, slug, runId, reason, failedSlug: failedSlug || null };
}

async function main() {
  const argv = process.argv.slice(2);
  const arg = name => argv.includes(name) ? argv[argv.indexOf(name) + 1] : null;
  const loadConfig = () => json(path.join(ROOT, "config/night-environment.json"));
  if (argv[0] === "--check") {
    const stockRoot = arg("--stock-root") || path.join(loadConfig().canonicalWorkspacePath, "drafts/night-stock");
    const entries = inspectStock({ stockRoot });
    const rows = entries.map(({ id, slug, state, reason }) => ({ id, slug, state, reason }));
    console.log(JSON.stringify(rows, null, 2));
    if (rows.some(row => row.state === "invalid") || !rows.some(row => row.state === "available")) process.exitCode = 1;
    return;
  }
  const config = loadConfig();
  const stockRoot = path.join(config.canonicalWorkspacePath, "drafts/night-stock");
  requireOk(argv[0] === "--prepare" && path.relative(ROOT, path.resolve(config.runnerPath)) === "", "stock_runner_only");
  const { recoverFailedRunArtifacts } = await import("./night-failure-recovery.mjs");
  const { recoverRunnerHygieneArtifacts } = await import("./runner-hygiene-recovery.mjs");
  const { allowedPaths, verifyEightBodyFigures } = await import("./phase-a-outer-publish.mjs");
  const { runNpmSync } = await import("./npm-process.mjs");
  const env = { ...process.env };
  for (const name of ["GH_TOKEN", "GH_TOKEN_EXPIRES_AT", "GITHUB_TOKEN"]) delete env[name];
  const opts = { cwd: ROOT, windowsHide: true, stdio: ["ignore", 2, 2], env };
  function node(script, ...args) {
    requireOk(spawnSync(process.execPath, ["scripts/" + script + ".mjs", ...args], opts).status === 0, "stock_check_failed:" + script);
  }
  const active = () => node("automation/test-mode", "--status");
  active();
  const result = prepareStock({ root: ROOT, stockRoot, runId: process.env.SUMALABO_NIGHT_RUN_ID,
    startedAt: process.env.SUMALABO_NIGHT_RUN_STARTED_AT, reason: argv[1], failedSlug: arg("--failed-slug") }, {
    allowedPaths,
    recover({ root, runId, startedAt, failedSlug }) {
      const original = failedSlug ? recoverFailedRunArtifacts({ root, runId, startedAt, slug: failedSlug }) : null;
      const residual = recoverRunnerHygieneArtifacts({ root, runId });
      requireOk(residual.ok, "stock_runner_recovery_failed");
      return original?.manifestPath || residual.manifestPath || null;
    },
    preflight() { node("automation/night-environment-check", "--generation-only"); },
    validate(slug) {
      node("sumalabo-gate", "--slug", slug, "--stage", "draft");
      verifyEightBodyFigures(slug);
      for (const task of ["security:scan", "build"]) {
        requireOk(runNpmSync(["run", task], opts).status === 0, "stock_check_failed:" + task);
      }
      requireOk(existsSync(path.join(ROOT, "dist/articles", slug, "index.html")), "stock_dist_missing");
      node("sumalabo-gate", "--slug", slug, "--stage", "workspace");
      active();
    },
  });
  console.log(JSON.stringify(result));
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch(error => {
    console.error("[night-stock]", error.message);
    console.log(JSON.stringify({ ok: false, reason: error.code || error.message }));
    process.exitCode = 30;
  });
}
