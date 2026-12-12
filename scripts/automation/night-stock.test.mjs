import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { checkWindow, inspectStock, prepareStock } from "./night-stock.mjs";

const now = () => new Date("2027-01-01T04:48:00+09:00");
const runId = "20270101T043000.001";
const hash = str => createHash("sha256").update(str).digest("hex");
function fixture(t) {
  const root = mkdtempSync(path.join(tmpdir(), "sumalabo-stock-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const stockRoot = path.join(root, "local");
  const write = (relative, text) => {
    const file = path.join(root, relative);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, typeof text === "string" ? text : JSON.stringify(text));
  };
  const articles = ["ai-guidance", "extra-topic"].map((slug, i) => {
    const id = "0" + (i + 1);
    const slides = Array.from({ length: 8 }, (_, i) => "slide0" + (i + 1) + ".webp");
    const mdx = ["---", 'title: "お知らせの読み方"', 'slug: "' + slug + '"', 'status: "ready"',
      'thumbnail: "/images/thumbnails/' + slug + '.webp"', 'updated: "2026-12-12"', 'pubDate: "2026-12-12"',
      'publishAt: "2026-12-12T10:00:00+09:00"', "---", ...slides.map(s => "/images/articles/" + slug + "/" + s)].join("\r\n");
    const files = {};
    for (const name of ["article.mdx", "thumbnail.webp", ...slides, "final_article.md", "review_report.md", "slide_plan.md"]) {
      const text = name === "article.mdx" ? mdx : name;
      write("local/" + id + "/" + name, text);
      files[name] = hash(text);
    }
    const reports = {};
    for (const [name, data] of Object.entries({
      "independent-inspection.json": { overallPass: true, slides, xSelection: ["thumbnail", "slide03"] },
      "hand-crop-inspection.json": { verdictCounts: { needs_revision: 0 } },
    })) {
      write("local/" + id + "/production/" + name, data);
      reports[name] = hash(JSON.stringify(data));
    }
    return { id, slug, files, reports, status: "ready" };
  });
  function pin() {
    const raw = JSON.stringify({ schemaVersion: 1, articles });
    write("local/manifest.json", raw);
    write("config/night-stock.sha256", hash(raw));
  }
  const options = { root, stockRoot, runId, startedAt: "2027-01-01T04:30:00+09:00", now: now(),
    reason: "phase_a_output_missing", failedSlug: "202701-failed-news" };
  write("logs/night/run.lock", { runId, selfTest: false, status: "completed" });
  write("logs/article/202701-failed-news.publish-handoff.json", {
    slug: options.failedSlug, status: "failed", createdAt: "2027-01-01T04:45:00+09:00",
  });
  pin();
  const events = [];
  const hooks = {
    now, recover: () => { events.push("recover"); return null; },
    preflight: () => events.push("preflight"), validate: slug => events.push("validate:" + slug),
    allowedPaths: slug => ["content/articles/" + slug + ".mdx", "public/images/articles/" + slug,
      "public/images/thumbnails/" + slug + ".webp", "drafts/refinement/" + slug],
  };
  return { options, write, hooks, events, articles, pin, root };
}

test("JST month rollover, original evidence, one claim, publisher input", t => {
  const { options, hooks, events, root } = fixture(t);
  const result = prepareStock(options, hooks);
  const slug = "202701-ai-guidance";
  assert.equal(result.slug, slug);
  const review = JSON.parse(readFileSync(path.join(root,"logs/article/" + slug + ".independent-inspection.json"), "utf8"));
  assert.deepEqual(review.xSelection, ["thumbnail", "slide03"]);
  assert.deepEqual(events, ["recover", "preflight", "validate:" + slug]);
  const mdx = readFileSync(path.join(root, "content/articles/" + slug + ".mdx"), "utf8");
  assert.match(mdx, /publishAt: "2027-01-01T04:48:00\+09:00"/);
  assert.match(mdx, /pubDate: "2027-01-01"/);
  assert.match(mdx, /updated: "2027-01-01"/);
  assert.match(mdx, /\/images\/articles\/202701-ai-guidance\/slide08.webp/);
  assert.match(mdx, /\/images\/thumbnails\/202701-ai-guidance.webp/);
  assert.match(readFileSync(path.join(root, "local/01/article.mdx"), "utf8"), /2026-12-12/);
  const ready = JSON.parse(readFileSync(path.join(root, "logs/article/" + slug + ".publish-handoff.json")));
  assert.equal(ready.status, "ready");
  assert.equal(ready.branch, "preview/" + slug);
  assert.equal(ready.stock.failedSlug, options.failedSlug);
  assert.equal(ready.title, "お知らせの読み方");
  assert.deepEqual(ready.paths, hooks.allowedPaths(slug));
  assert.throws(() => prepareStock(options, hooks), /already_recorded/);
  assert.equal(events.length, 3);
});

test("skip used slug from earlier months and hold entries", t => {
  const { options, write, articles, pin } = fixture(t);
  write("content/articles/202612-ai-guidance.mdx", "published");
  articles[1].status = "draft";
  pin();
  assert.deepEqual(inspectStock(options).map(r => r.state), ["used", "hold"]);
});

test("skip corrupted bytes without modifying stock or signoff", t => {
  const { options, write, hooks } = fixture(t);
  write("local/01/slide08.webp", "replacement");
  assert.match(inspectStock(options)[0].reason, /digest_mismatch/);
  assert.equal(prepareStock(options, hooks).id, "02");
});

test("changed or failed independent inspection cannot be selected", t => {
  const { options, write, hooks, articles, pin } = fixture(t);
  write("local/01/production/independent-inspection.json", {});
  const rejected = { verdictCounts: { needs_revision: 1 } };
  write("local/02/production/hand-crop-inspection.json", rejected);
  articles[1].reports["hand-crop-inspection.json"] = hash(JSON.stringify(rejected));
  pin();
  assert.throws(() => prepareStock(options, hooks), /no_verified_unused_stock/);
});

test("pin, path allowlist and missing slides fail closed", t => {
  const { options, write, hooks, articles, pin, events } = fixture(t);
  write("local/manifest.json", "changed");
  assert.throws(() => inspectStock(options), /manifest_digest/);
  delete articles[0].files["slide03.webp"];
  articles[1].files["../bad.md"] = hash("bad");
  pin();
  assert.throws(() => prepareStock(options, hooks), /no_verified_unused_stock/);
  assert.deepEqual(events, []);
});

test("allow only a same-run pre-publish trigger, excluding handoff, Phase B and X failures", t => {
  const { options, write } = fixture(t);
  for (const reason of ["outer_scout_failed", "outer_refinement_failed", "codex_final_failure", "phase_a_output_missing"]) {
    checkWindow({ ...options, reason });
  }
  for (const reason of ["no_scout_target", "preflight_inactive", "outer_publish_failed", "phase_b_publish_failed", "x_post_failed"]) {
    assert.throws(() => checkWindow({ ...options, reason }), /invalid_stock_trigger/);
  }
  assert.throws(() => checkWindow({ ...options, startedAt: "2026-12-31T23:59:00+09:00" }), /window_closed/);
  for (const status of ["ready", "completed", "pending"]) {
    write("logs/article/202701-failed-news.publish-handoff.json", { slug: options.failedSlug, status, createdAt: options.startedAt });
    assert.throws(() => checkWindow(options), /original_handoff_not_failed/);
  }
});

test("do not mix into a completed, concurrent or synthetic run", t => {
  const { options, write } = fixture(t);
  write("logs/night/run.lock", { runId, selfTest: true });
  assert.throws(() => checkWindow(options), /inactive_stock_lock/);
  write("logs/night/run.lock", { runId, status: "running" });
  assert.throws(() => checkWindow(options), /inactive_stock_lock/);
  write("logs/night/run.lock", { runId, status: "failed" });
  write("logs/night/run-contract/run-outcomes.jsonl", { outcome: "stopped_x_pending", finishedAt: options.startedAt });
  assert.throws(() => checkWindow(options), /article_already_published/);
  write("logs/night/scheduled-acceptance.request.json", {});
  assert.throws(() => checkWindow(options), /already_recorded/);
});

test("preflight, validator or concurrent contract failure never produces ready stock", t => {
  for (const failure of ["preflight", "validate", "race"]) {
    const { options, hooks, write, root } = fixture(t);
    if (failure === "race") hooks.validate = () => write("logs/night/run-contract/" + runId + ".json", {});
    else hooks[failure] = () => { throw new Error("failed:" + failure); };
    assert.throws(() => prepareStock(options, hooks), /failed|already_recorded/);
    assert.equal(existsSync(path.join(root, "logs/article/202701-ai-guidance.publish-handoff.json")), false);
    assert.equal(existsSync(path.join(root, "logs/night/stock/2027-01-01.json")), false);
  }
});

test("one outer publisher, before existing Phase B, recovery classification", () => {
  const ps = readFileSync(new URL("./night-run.ps1", import.meta.url), "utf8");
  assert.equal(ps.match(/--require-eight-body-figures/g)?.length, 1);
  assert.ok(ps.indexOf("night-stock.mjs") > ps.indexOf("$env:GH_TOKEN = $publisherToken"));
  assert.ok(ps.indexOf("night-stock.mjs") < ps.indexOf("--require-eight-body-figures"));
  assert.ok(ps.indexOf("--require-eight-body-figures") < ps.indexOf("--wait-for-target"));
  assert.match(ps, /if \(\$ResumeSlug -or \$stockHandoff\).*'--completion-kind', 'recovery'/);
  assert.match(ps, /\$stockReason -and -not \$ResumeSlug -and -not \$RunnerSelfTest/);
});
