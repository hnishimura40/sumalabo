import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (relative) => readFileSync(path.join(ROOT, relative), "utf8");

test("recovery resumes the first pending workspace stage after validating all text steps", () => {
  const wrapper = read("scripts/automation/night-run.ps1");
  assert.match(wrapper, /\$missing = @\(\$textSteps \| Where-Object \{ \$state.steps.\$_ -ne "done" \}\)/);
  assert.match(wrapper, /\$resumeStep = \$workspaceSteps \| Where-Object \{ \$state.steps.\$_ -eq "pending" \} \| Select-Object -First 1/);
  assert.match(wrapper, /-or -not \$resumeStep/);
  assert.match(wrapper, /nextStep=\$resumeStep/);
  assert.match(wrapper, /\$refinement.nextStep -notin \$allowedNextSteps/);
});

test("approval endpoint and component are removed while veto remains", () => {
  assert.equal(existsSync(path.join(ROOT, "functions/api/approve-preview.ts")), false);
  assert.equal(existsSync(path.join(ROOT, "src/components/PreviewApprovalButton.astro")), false);
  assert.equal(existsSync(path.join(ROOT, "functions/api/veto-preview.ts")), true);
  const vetoUi = read("src/components/PreviewVetoButton.astro");
  assert.match(vetoUi, /\/api\/veto-preview/);
  assert.doesNotMatch(vetoUi, /approve-preview|GITHUB_TOKEN/);
});

test("Cloudflare Functions no longer reference the retired GITHUB_TOKEN", () => {
  const functionDir = path.join(ROOT, "functions/api");
  const files = readdirSync(functionDir, { recursive: true }).filter((name) => /\.(?:ts|js)$/i.test(name));
  const matches = files.filter((name) => readFileSync(path.join(functionDir, name), "utf8").includes("GITHUB_TOKEN"));
  assert.deepEqual(matches, []);
});

test("night prompts and wrapper have no approval or veto-wait branch", () => {
  const text = [
    read("docs/night_driver_prompt.md"),
    read("docs/night_driver_resume_prompt.md"),
    read("scripts/automation/night-run.ps1"),
  ].join("\n");
  assert.doesNotMatch(text, /Start-Sleep\s+-Seconds\s+300|AskUserQuestion|request_user_input/);
  assert.match(text, /承認待ち・veto待ち・時刻待ちは禁止/);
  assert.match(text, /Phase B: review-item反映を30秒間隔・最大10回待って/);
  assert.match(text, /outer scout --auto-pick/);
  assert.match(text, /Record-ContractOutcome "stop" "no_scout_target"/);
});

test("scheduler entry wrappers are ASCII-only and point only to dedicated clone", () => {
  for (const name of ["night-entry.cmd", "night-watchdog-entry.cmd", "night-auth-probe-entry.cmd", "vivant-reannounce-entry.cmd"]) {
    const bytes = readFileSync(path.join(ROOT, "scripts/automation", name));
    assert.ok([...bytes].every((value) => value <= 0x7f), `${name} is not ASCII-only`);
    const text = bytes.toString("ascii");
    assert.match(text, /__RUNNER_ROOT__/);
    assert.doesNotMatch(text, /documents|\.ps1"?\s*$.*動画/u);
  }
  const entry = read("scripts/automation/night-run-entry.mjs");
  assert.match(entry, /inspectRunnerHygiene/);
  assert.match(entry, /git", \["fetch", "origin", "main"/);
  assert.match(entry, /git", \["checkout", "--detach", "origin\/main"/);
  assert.match(read("scripts/automation/runner-hygiene.mjs"), /runner_clone_dirty/);
  const prepare = read("scripts/automation/prepare-night-runner.mjs");
  assert.match(prepare, /replaceAll\("__RUNNER_ROOT__", RUNNER_ROOT\)/);
  assert.match(prepare, /PRIVATE_RUNTIME_FILES/);
  assert.match(prepare, /data\/automation\/autonomy\.json/);
  assert.match(prepare, /runner-package-lock\.sha256/);
  assert.match(prepare, /createHash\("sha256"\)/);
  assert.match(prepare, /preservedGeneratedPaths/);
  assert.match(prepare, /invalid handoff is never sufficient/i);
});

test("runner hygiene deletes only configured temporary paths and distinguishes harmless untracked artifacts", async () => {
  const environment = JSON.parse(read("config/night-environment.json"));
  const hygiene = await import("../../scripts/automation/runner-hygiene.mjs");
  assert.deepEqual(environment.runnerHygiene.cleanupAllowlist, [".wrangler/"]);
  assert.deepEqual(environment.runnerHygiene.harmlessUntrackedAllowlist, ["drafts/refinement/"]);

  const classified = hygiene.classifyRunnerStatus([
    "?? drafts/refinement/preserved/final_article.md",
    "?? unexpected-token.txt",
    " M scripts/automation/night-run.ps1",
  ].join("\n"), environment.runnerHygiene.harmlessUntrackedAllowlist);
  assert.deepEqual(classified.harmless, ["?? drafts/refinement/preserved/final_article.md"]);
  assert.deepEqual(classified.dangerous, ["?? unexpected-token.txt", " M scripts/automation/night-run.ps1"]);

  const root = mkdtempSync(path.join(os.tmpdir(), "sumalabo-runner-hygiene-"));
  mkdirSync(path.join(root, ".wrangler", "tmp"), { recursive: true });
  writeFileSync(path.join(root, ".wrangler", "tmp", "cache.json"), "{}\n");
  writeFileSync(path.join(root, "dangerous.txt"), "preserve\n");
  assert.deepEqual(hygiene.cleanupAllowlistedPaths(root, environment.runnerHygiene.cleanupAllowlist), [".wrangler/"]);
  assert.equal(existsSync(path.join(root, ".wrangler")), false);
  assert.equal(existsSync(path.join(root, "dangerous.txt")), true);
  assert.throws(() => hygiene.cleanupAllowlistedPaths(root, ["../outside"]), /unsafe runner policy path/);
});

test("night Codex uses an external run-scoped temp directory and finalizer recovers unexpected untracked files", () => {
  const wrapper = read("scripts/automation/night-run.ps1");
  const prompt = read("docs/night_driver_prompt.md");
  assert.match(wrapper, /SUMALABO_NIGHT_TEMP_DIR/);
  assert.match(wrapper, /sumalabo-night\\\$RunId/);
  assert.match(wrapper, /runner-hygiene-recovery\.mjs/);
  assert.match(wrapper, /runner hygiene WARNING/);
  assert.match(wrapper, /hygieneRecovery=\$script:HygieneRecovery/);
  assert.match(prompt, /SUMALABO_NIGHT_TEMP_DIR/);
  assert.match(prompt, /runner直下へ一時ファイルを作らない/);
});

test("parent, child command, and standalone inspection share the same preserved-folder decision", async () => {
  const root = mkdtempSync(path.join(os.tmpdir(), "sumalabo-runner-child-view-"));
  const policyRoot = mkdtempSync(path.join(os.tmpdir(), "sumalabo-runner-policy-"));
  mkdirSync(path.join(root, "drafts", "refinement", "202608-chatgpt-pc-mac"), { recursive: true });
  const environmentFile = path.join(policyRoot, "night-environment.json");
  writeFileSync(environmentFile, JSON.stringify({
    runnerHygiene: { cleanupAllowlist: [".wrangler/"], harmlessUntrackedAllowlist: ["drafts/refinement/"] },
  }));
  writeFileSync(path.join(root, "drafts", "refinement", "202608-chatgpt-pc-mac", "final_article.md"), "preserved\n");
  assert.equal(spawnSync("git", ["init", "--quiet", root], { encoding: "utf8" }).status, 0);
  const hygiene = await import("../../scripts/automation/runner-hygiene.mjs");
  const parent = hygiene.inspectRunnerHygiene({ root, environmentFile });
  const childCommand = spawnSync(process.execPath, [path.join(ROOT, "scripts", "automation", "runner-hygiene.mjs"), "--root", root, "--environment-file", environmentFile], { encoding: "utf8" });
  assert.equal(childCommand.status, 0, childCommand.stderr);
  const standalone = JSON.parse(childCommand.stdout);
  assert.equal(parent.ok, standalone.ok);
  assert.deepEqual(parent.harmless, standalone.harmless);
  assert.deepEqual(parent.dangerous, standalone.dangerous);
  assert.equal(parent.ok, true);
  assert.deepEqual(parent.dangerous, []);
  writeFileSync(path.join(root, "dangerous.txt"), "block\n");
  const blocked = spawnSync(process.execPath, [path.join(ROOT, "scripts", "automation", "runner-hygiene.mjs"), "--root", root, "--environment-file", environmentFile], { encoding: "utf8" });
  assert.equal(blocked.status, 30);
  assert.deepEqual(JSON.parse(blocked.stdout).dangerous, ["?? dangerous.txt"]);
  const prompt = read("docs/night_driver_prompt.md");
  assert.match(prompt, /node scripts\/automation\/night-environment-check\.mjs --generation-only/);
  assert.match(prompt, /独自にclean\/dirtyを再判定してはならない/);
  assert.doesNotMatch(prompt, /`git status --short`/);
  assert.match(read("package.json"), /"night:runner-hygiene"/);
});

test("entry-death contract is discoverable by the watchdog", () => {
  const entry = read("scripts/automation/night-run-entry.mjs");
  const watchdog = read("scripts/automation/night-watchdog.ps1");
  assert.match(entry, /writeLatestEntry\(\{ runId, startedAt, status: "entry_started" \}\)/);
  assert.match(entry, /recordRunOutcome\(\{ runId, outcome: OUTCOMES\.FAILED, reason, detail \}/);
  assert.match(entry, /writeLatestEntry\(\{ runId, startedAt, finishedAt: record\.finishedAt, status: "failed"/);
  assert.match(watchdog, /latest-entry\.json/);
  assert.match(watchdog, /Sort-Object[\s\S]*startedAt/);
  assert.match(watchdog, /'--run-id', \$activeRunId/);
});

test("simulation scheduling requires a current editor instruction and never auto-reschedules", () => {
  const environment = JSON.parse(read("config/night-environment.json"));
  const scheduler = read("scripts/automation/schedule-night-acceptance.ps1");
  const policy = read("docs/night_run_approval_policy.md");
  assert.equal(environment.runApproval.simulationRequiresEditorInstruction, true);
  assert.equal(environment.runApproval.acceptanceRequiresEditorInstruction, true);
  assert.equal(environment.runApproval.autoRescheduleAfterFailure, false);
  assert.match(scheduler, /\[switch\]\$EditorApproved/);
  assert.match(scheduler, /if \(-not \$EditorApproved\) \{ throw 'editor_instruction_required' \}/);
  assert.match(scheduler, /autoRescheduleAfterFailure -ne \$false/);
  assert.match(policy, /Never schedule a retry automatically/);
});

test("VIVANT reannouncement registration uses the weekly ASCII task entry", async () => {
  const registration = await import("../../scripts/automation/register-vivant-reannounce-task.mjs");
  const runner = await import("../../scripts/automation/vivant-reannounce-runner.mjs");
  assert.equal(registration.taskCommand(), "cmd.exe /d /c D:\\work\\sumalabo-vivant-reannounce-entry.cmd");
  assert.deepEqual(registration.validateTaskXml("<Command>cmd.exe</Command>D:\\work\\sumalabo-vivant-reannounce-entry.cmd<DaysOfWeek><Sunday/></DaysOfWeek>"), { ok: true, problems: [] });
  const existing = runner.existingReannouncement([{ slug: "202607-vivant-ai-hayato-reality-check", recoveryPosts: [{ postUrl: "https://x.com/suma_labo/status/2081707073398861988", replyUrl: "https://x.com/suma_labo/status/2081707172615135658" }] }]);
  assert.equal(existing.postUrl, "https://x.com/suma_labo/status/2081707073398861988");
});

test("outer publisher uses REST PR resolution and can complete a recovered handoff", async () => {
  const outer = await import("../../scripts/automation/phase-a-outer-publish.mjs");
  const calls = [];
  const prUrl = await outer.resolvePullRequest({
    branch: "preview/202608-iphone-9-9-9-12",
    title: "regression",
    token: "test-token",
    fetchImpl: async (url, options = {}) => {
      calls.push({ url, options });
      return { ok: true, status: 200, json: async () => [{ html_url: "https://github.com/hnishimura40/sumalabo/pull/284" }] };
    },
  });
  assert.equal(prUrl, "https://github.com/hnishimura40/sumalabo/pull/284");
  assert.equal(calls.length, 1);
  assert.match(calls[0].url, /api\.github\.com\/repos\/hnishimura40\/sumalabo\/pulls/);
  assert.doesNotMatch(read("scripts/automation/phase-a-outer-publish.mjs"), /gh", \["pr"/);
  assert.match(read("scripts/automation/phase-a-outer-publish.mjs"), /--mark-completed/);
  const outerSource = read("scripts/automation/phase-a-outer-publish.mjs");
  assert.ok(outerSource.indexOf("normalize-publish-at.mjs") < outerSource.indexOf('run("git", ["add", "--", ...expected])'));
  assert.match(outerSource, /resume_publish_at_normalize_failed/);
});

test("Phase B merges through REST without GraphQL", async () => {
  const phaseB = await import("../../scripts/automation/auto-phase-b.mjs");
  const calls = [];
  const result = await phaseB.mergePr(284, false, {
    token: "test-token",
    fetchImpl: async (url, options = {}) => {
      calls.push({ url, options });
      if (url.includes('/files?')) return { ok: true, json: async () => [] };
      if (!options.method) return { ok: true, status: 200, json: async () => ({ state: "open", merged: false, draft: false, head:{sha:'a'.repeat(40)} }) };
      return { ok: true, status: 200, json: async () => ({ merged: true }) };
    },
  });
  assert.deepEqual(result, { ok: true });
  assert.equal(calls.length, 3);
  assert.equal(calls[2].options.method, "PUT");
  assert.equal(JSON.parse(calls[2].options.body).sha, 'a'.repeat(40));
  assert.doesNotMatch(read("scripts/automation/auto-phase-b.mjs"), /gh", \["pr"/);
});

test("Phase B retries an initially invisible target and later selects it", async () => {
  const phaseB = await import("../../scripts/automation/auto-phase-b.mjs");
  let loads = 0;
  const sleeps = [];
  const target = { slug: "202608-line-mute-message-lyp-premium", status: "review_waiting", prUrl: "https://github.com/hnishimura40/sumalabo/pull/285" };
  const result = await phaseB.waitForEligibleTarget({
    load: async () => (++loads < 3 ? [] : [target]),
    slug: target.slug,
    attempts: 10,
    intervalMs: 30_000,
    sleepImpl: async (milliseconds) => sleeps.push(milliseconds),
  });
  assert.equal(result.ok, true);
  assert.equal(result.attempt, 3);
  assert.deepEqual(sleeps, [30_000, 30_000]);
});

test("Phase B target retry exhausts ten 30-second waits before failing closed", async () => {
  const phaseB = await import("../../scripts/automation/auto-phase-b.mjs");
  const sleeps = [];
  const result = await phaseB.waitForEligibleTarget({
    load: async () => [],
    slug: "202608-line-mute-message-lyp-premium",
    attempts: 10,
    intervalMs: 30_000,
    sleepImpl: async (milliseconds) => sleeps.push(milliseconds),
  });
  assert.equal(result.ok, false);
  assert.equal(result.reason, "phase_b_target_not_found_after_retry");
  assert.equal(result.retries, 10);
  assert.equal(sleeps.length, 10);
  assert.ok(sleeps.every((milliseconds) => milliseconds === 30_000));
});

test("primary 3-point contract completes before the independent fail-soft X step", () => {
  const wrapper = read("scripts/automation/night-run.ps1");
  const xStep = read("scripts/automation/night-x-post-step.ps1");
  const generator = read("scripts/run/generate-x-post.mjs");
  const retry = wrapper.indexOf("--wait-for-target --attempts=10 --interval-ms=30000");
  const verify = wrapper.indexOf("phase-b-check --slug");
  const primary = wrapper.indexOf("primary-check --run-id");
  const notify = wrapper.indexOf("Notify PASS");
  const social = wrapper.indexOf("social-post-step.mjs --slug=");
  const phaseC = wrapper.indexOf("$XStepScript = Join-Path");
  const generate = xStep.indexOf("generate-x-post.mjs --slug");
  const xPrompt = xStep.indexOf("x-post-codex-night-prompt.md");
  assert.ok(retry >= 0 && retry < verify);
  assert.ok(verify < primary && primary < notify && notify < social && social < phaseC);
  assert.ok(generate >= 0 && generate < xPrompt);
  assert.match(wrapper, /phase_b_target_not_found_after_retry/);
  assert.match(wrapper, /主契約は成功のまま継続する/);
  assert.match(wrapper, /notifyStatus=if\(\$script:NotifyResult\)/);
  assert.match(wrapper, /socialStatus=if\(\$script:SocialResult\)/);
  assert.match(read("scripts/automation/night-watchdog.ps1"), /social: threads=\$threadsStatus, bluesky=\$blueskyStatus/);
  assert.match(read("scripts/automation/night-watchdog.ps1"), /setup-social-auth\.mjs の再実行が必要/);
  assert.doesNotMatch(wrapper, /PreflightWarnings|XPreflightWarnings|warningCsv/);
  assert.match(xStep, /x-pending-bundle\.mjs create/);
  assert.match(xStep, /x-posted-ledger\.mjs --verify-two-stage \$Slug/);
  assert.match(xStep, /x_ledger_io_unavailable/);
  assert.match(generator, /args\["search-phrase"\] \?\? fm\.title/);
  assert.doesNotMatch(read("scripts/automation/auto-phase-b.mjs"), /phase-c-auto\.mjs/);
});

test("Codex auth probe is non-interactive and never uses auth status", () => {
  const source = read("scripts/automation/codex-auth-probe.mjs");
  assert.match(source, /"exec"/);
  assert.match(source, /CODEX_AUTH_PROBE_OK/);
  assert.match(source, /\b401\b/);
  assert.doesNotMatch(source, /auth\s+status/i);
});

test("night parent actor is Codex while Git and X stay outside its sandbox", () => {
  const wrapper = read("scripts/automation/night-run.ps1");
  const prompt = read("docs/night_driver_prompt.md");
  const outer = read("scripts/automation/phase-a-outer-publish.mjs");
  assert.match(wrapper, /codex\.exe/);
  assert.match(wrapper, /"--agent-exe"/);
  assert.doesNotMatch(wrapper, /\$GitMetadataDir|\$GitHubCliConfigDir|"--add-dir", \$GitMetadataDir/);
  assert.match(wrapper, /phase-a-outer-publish\.mjs/);
  assert.match(wrapper, /Remove-Item Env:GH_TOKEN/);
  assert.match(wrapper, /\$env:GH_TOKEN = \$publisherToken/);
  assert.match(outer, /process\.env\.GH_TOKEN/);
  assert.match(outer, /gh_token_missing/);
  assert.match(outer, /--decide-json/);
  assert.match(wrapper, /phase-a-outer-publish\.mjs --decide-json/);
  assert.doesNotMatch(wrapper, /claude\.exe|--claude-exe|claude-opus/);
  assert.doesNotMatch(prompt, /mcp__claude-in-chrome__/);
  assert.match(prompt, /Xを操作・投稿しない/);
  assert.match(prompt, /GitHub CLI設定やGitHub\/Xの資格情報を読まない/);
  assert.match(prompt, /Codex内からRSS取得やスカウト再実行をしない/);
  assert.ok(wrapper.indexOf("codex-refinement-step.mjs") < wrapper.indexOf("Invoke-CodexIsolated $Prompt $codexArgs"));
  assert.match(wrapper, /--require-eight-body-figures/);
});

test("night refinement binds the topic to this run and publishing requires eight numbered body figures", async () => {
  const { validateNightPick } = await import("../../scripts/automation/codex-refinement-step.mjs");
  const { verifyEightBodyFigures } = await import("../../scripts/automation/phase-a-outer-publish.mjs");
  const slug = "202611-eight-figures";
  const startedAt = "2026-11-07T19:30:00Z";
  const now = Date.parse("2026-11-07T19:30:05Z");
  const pick = { title: "test", suggestedSlug: slug, at: "2026-11-07T19:30:01Z" };
  assert.equal(validateNightPick(pick, startedAt, now), slug);
  assert.throws(() => validateNightPick({ ...pick, at: "2026-11-06T19:30:01Z" }, startedAt, now), /fresh_scout_pick_required/);

  const root = mkdtempSync(path.join(os.tmpdir(), "sumalabo-eight-figures-"));
  const articles = path.join(root, "content", "articles");
  const images = path.join(root, "public", "images", "articles", slug);
  mkdirSync(articles, { recursive: true });
  mkdirSync(images, { recursive: true });
  const mdx = path.join(articles, slug + ".mdx");
  const plan = path.join(root, "drafts", "refinement", slug, "slide_plan.md");
  mkdirSync(path.dirname(plan), { recursive: true });
  const wideClass = " article-wide-block";
  const sections = Array.from({ length: 8 }, (_, index) => {
    const image = "slide0" + (index + 1) + "-caption.webp";
    writeFileSync(path.join(images, image), "fixture");
    return '<section class="article-slide-section' + (index === 2 ? wideClass : "") + '">' +
      '<p class="slide-intro">導入</p><figure class="article-slide-figure"><img width="1280" height="1600" src="/images/articles/' + slug + '/' + image + '" /></figure>' +
      '<div class="slide-reading-note">補足</div></section>';
  });
  const layoutPlan = sections.map((_, index) => "## slide0" + (index + 1) + "\n- 表示: " + (index === 2 ? "比較表" : "通常")).join("\n");
  const heading = "## 本文\n";
  writeFileSync(plan, layoutPlan);
  writeFileSync(mdx, heading + sections.join("\n"));
  assert.doesNotThrow(() => verifyEightBodyFigures(slug, root));
  writeFileSync(mdx, heading + sections.join("\n").replace(wideClass, ""));
  assert.throws(() => verifyEightBodyFigures(slug, root), /body_figure_layout_mismatch:slide03/);
  writeFileSync(mdx, heading + sections.join("\n").replace('class="article-slide-section"', 'class="article-slide-section article-wide-block"'));
  assert.throws(() => verifyEightBodyFigures(slug, root), /body_figure_layout_mismatch:slide01/);
  writeFileSync(mdx, heading + sections.join("\n").replace('height="1600"', 'height="900"'));
  assert.throws(() => verifyEightBodyFigures(slug, root), /body_figure_layout_markup:slide01/);
  writeFileSync(mdx, sections.join("\n"));
  assert.throws(() => verifyEightBodyFigures(slug, root), /body_figure_layout_heading_missing:slide01/);
  writeFileSync(mdx, heading + sections.join("\n"));
  writeFileSync(plan, layoutPlan.replace("- 表示: 通常", ""));
  assert.throws(() => verifyEightBodyFigures(slug, root), /body_figure_layout_plan_invalid:slide01/);
  writeFileSync(mdx, sections.slice(0, 7).join("\n"));
  assert.throws(() => verifyEightBodyFigures(slug, root), /eight_numbered_body_figures_required/);
  writeFileSync(mdx, [...sections.slice(0, 7), sections[6]].join("\n"));
  assert.throws(() => verifyEightBodyFigures(slug, root), /eight_numbered_body_figures_required/);
});

test("night slide planning receives the latest ten visible articles and their available designs", async () => {
  const { recentIllustrations } = await import("../../scripts/automation/codex-refinement-step.mjs");
  const root = mkdtempSync(path.join(os.tmpdir(), "sumalabo-recent-figures-"));
  const articles = path.join(root, "content", "articles");
  mkdirSync(articles, { recursive: true });
  function article(slug, date, extra = "") {
    writeFileSync(path.join(articles, `${slug}.mdx`), `---\nslug: ${slug}\nstatus: published\npriority: 10\nthumbnailAlt: ${slug} alt\npubDate: ${date}\n${extra}---\nbody\n`);
  }
  for (let day = 1; day <= 11; day++) article(`article-${day}`, `2026-10-${String(day).padStart(2, "0")}`);
  article("future", "2026-10-20", "publishAt: 2026-11-12T00:00:00Z\n");
  article("draft", "2026-10-20", "draft: true\n");
  const planDir = path.join(root, "drafts", "refinement", "article-11");
  mkdirSync(planDir, { recursive: true });
  writeFileSync(path.join(planDir, "slide_plan.md"), "## 演出ブロック\n\n- 衣装: 作業着\n\n## thumbnail\n\n構図: 端末を比べる");

  const context = recentIllustrations(root, new Date("2026-11-11T00:00:00Z"));
  assert.deepEqual(context.map(({ slug }) => slug), Array.from({ length: 10 }, (_, index) => `article-${11 - index}`));
  assert.equal(context[0].thumbnailAlt, "article-11 alt");
  assert.match(context[0].plan, /衣装: 作業着[\s\S]*構図: 端末を比べる/);
});

test("night Phase C uses a fresh Codex-owned Chrome tab without GitHub credentials", () => {
  const wrapper = read("scripts/automation/night-x-post-step.ps1");
  const prompt = read("docs/x-post-codex-night-prompt.md");
  assert.match(wrapper, /x-post-codex-night-prompt\.md/);
  assert.match(wrapper, /night-process-runner\.mjs/);
  assert.match(wrapper, /Remove-Item Env:GH_TOKEN/);
  assert.match(prompt, /tabs\.new\(\)/);
  assert.match(prompt, /handoff.*claim.*しない/);
  assert.match(prompt, /@suma_labo/);
  assert.match(prompt, /N→N\+1/);
  assert.match(prompt, /route: codex/);
  assert.match(prompt, /GH_TOKEN.*読まない/);
  assert.match(wrapper, /x-post-chrome\.ps1/);
  assert.match(wrapper, /x_clipboard_prestage_failed/);
  assert.match(wrapper, /XImages\.Count -ne 4/);
  assert.match(wrapper, /XImageArg = \$XImages -join ','/);
  assert.match(wrapper, /night-x-profile-check\.ps1/);
  assert.match(wrapper, /x_profile_check_failed/);
  assert.doesNotMatch(wrapper, /Select-Object -First 1[\s\S]{0,200}x_visible_window_missing_before_prestage/);
  assert.ok(wrapper.indexOf("night-x-profile-check.ps1") < wrapper.indexOf("-ImagePaths $XImageArg -ClipboardOnly"));
  assert.match(wrapper, /-ImagePaths \$XImageArg -ClipboardOnly/);
  assert.match(wrapper, /--add-dir', \$StateDirectory/);
  assert.match(prompt, /外側工程.*CF_HDROP/);
  assert.match(prompt, /file chooser.*使わない/);
  assert.match(prompt, /Ctrl\+V.*1回だけ/);
  assert.match(prompt, /添付数が4/);
});

test("publishing parent is Chrome-free and the X step owns the profile gate", () => {
  const wrapper = read("scripts/automation/night-run.ps1");
  const xStep = read("scripts/automation/night-x-post-step.ps1");
  const recovery = read("scripts/automation/recover-x-pending.ps1");
  const ensure = read("scripts/automation/ensure-chrome.ps1");
  const profileCheck = read("scripts/automation/night-x-profile-check.ps1");
  const environment = JSON.parse(read("config/night-environment.json"));
  assert.equal(environment.chrome.profileDirectory, "Profile 2");
  assert.equal(environment.chrome.userDataDirectory, "D:\\work\\sumalabo-x-chrome");
  assert.match(wrapper, /night-environment-check\.mjs --article-only/);
  assert.doesNotMatch(wrapper, /Start-Process[\s\S]{0,300}(?:chrome|x\.com)|Get-CimInstance|CODEX_CHROMIUM|night_environment_dom_probe|--dom-evidence|--static-only/);
  assert.match(xStep, /night-x-profile-check\.ps1/);
  assert.match(recovery, /night-x-profile-check\.ps1/);
  assert.match(ensure, /config\\night-environment\.json/);
  assert.match(ensure, /--user-data-dir=`"\$ChromeUserDataDirectory`"/);
  assert.match(ensure, /--profile-directory=`"\$ChromeProfileDirectory`"/);
  assert.doesNotMatch(ensure, /デフォルトプロファイル起動/);
  for (const source of [ensure, profileCheck]) {
    assert.match(source, /Get-CimInstance Win32_Process/);
    assert.match(source, /--user-data-dir=\(\?:`"\$escapedUserData`"\|\$escapedUserData\)/);
    assert.match(source, /--profile-directory=\(\?:`"\$escapedProfile`"\|\$escapedProfile\)/);
  }
  assert.match(profileCheck, /--user-data-dir=`"\$ChromeUserDataDirectory`"/);
  assert.match(profileCheck, /--profile-directory=`"\$ChromeProfileDirectory`"/);
  assert.match(profileCheck, /--x-profile-only --profile-matched --dom-evidence/);
  assert.match(profileCheck, /https:\/\/x\.com\/home/);
  assert.match(wrapper, /environment_preflight_failed:\$missing/);
  const domProbe = read("docs/night_environment_dom_probe.md");
  assert.match(domProbe, /wait 5 seconds/i);
  assert.match(domProbe, /19 total attempts/);
  assert.match(domProbe, /90 seconds maximum/);
  assert.match(domProbe, /50% safety margin/);
  assert.match(domProbe, /Do not return failure after only the first read/);
  const phaseCPrompt = read("docs/x-post-codex-night-prompt.md");
  assert.match(phaseCPrompt, /Cold-start X readiness/);
  assert.match(phaseCPrompt, /config\/night-environment\.json/);
  assert.match(phaseCPrompt, /90-second maximum/);
  assert.match(read("scripts/automation/x-post-chrome.ps1"), /MainWindowHandle -ne 0/);
});

test("night environment configuration owns paths, token names, and permissions", () => {
  const environment = JSON.parse(read("config/night-environment.json"));
  assert.equal(environment.runnerPath, "D:\\work\\sumalabo-night-runner");
  assert.equal(environment.repositoryShaPolicy, "runner_matches_origin_main");
  assert.equal(environment.xPostedLedger.pathTemplate, "%USERPROFILE%\\.sumalabo\\state\\x-posted.json");
  assert.equal(environment.socialPostedLedger.pathTemplate, "%USERPROFILE%\\.sumalabo\\state\\social-posted.json");
  assert.equal(environment.threadsAuth.pathTemplate, "%USERPROFILE%\\.sumalabo\\state\\threads-auth.json");
  assert.equal(environment.threadsAuth.callbackPort, 43821);
  assert.equal(environment.threadsAuth.certificateValidityDays, 7);
  assert.equal(environment.blueskyAuth.pathTemplate, "%USERPROFILE%\\.sumalabo\\state\\bluesky-auth.json");
  assert.equal(environment.pendingPublish.pathTemplate, "%USERPROFILE%\\.sumalabo\\state\\pending-publish.json");
  assert.equal(environment.previewVerification.httpRetryIntervalSeconds, 15);
  assert.equal(environment.previewVerification.httpMaxWaitSeconds, 600);
  assert.ok(environment.warningChecks.includes("x_ledger_state"));
  assert.equal(environment.chrome.extensionId, "hehggadaopoacecdllhhajmbjkdcmajg");
  assert.equal(environment.tokens.github, "GH_TOKEN");
  assert.match(environment.codex.executable, /codex\.exe$/);
  assert.equal(environment.browserPermissions.requiredOrigin, "https://x.com");
  assert.deepEqual(environment.chrome.xReadiness, {
    retryIntervalSeconds: 5,
    maxWaitSeconds: 90,
    maxAttempts: 19,
    measuredReadyBySeconds: 60,
    safetyMultiplier: 1.5,
  });
  assert.deepEqual(environment.fatalChecks, ["environment_definition", "github_token", "repository_sha", "runner_dirty"]);
  assert.deepEqual(environment.articleChecks, environment.fatalChecks);
  assert.deepEqual(environment.generationChecks, ["environment_definition", "repository_sha", "runner_dirty"]);
  assert.ok(environment.warningChecks.includes("x_login_href"));
  assert.deepEqual(environment.xStepFatalChecks, ["chrome_profile", "x_login_href", "dom_read"]);
  assert.ok(environment.requiredChecks.includes("dom_read"));
  assert.ok(environment.requiredChecks.includes("runner_dirty"));
  assert.doesNotMatch(read("scripts/automation/prepare-night-runner.mjs"), /D:\\\\work\\\\sumalabo-night-runner/);
});

test("night run never performs automatic archive deletion", () => {
  const wrapper = read("scripts/automation/night-run.ps1");
  assert.doesNotMatch(wrapper, /image-output-lifecycle\.mjs --prune/);
  assert.doesNotMatch(wrapper, /Remove-Item -LiteralPath \$RunnerOut,\$RunnerErr/);
  assert.match(wrapper, /automatic prune disabled by permanent safety rule/);
});

test("night publishing parent owns no Chrome lifecycle", () => {
  const wrapper = read("scripts/automation/night-run.ps1");
  assert.doesNotMatch(wrapper, /ChromeRunPid|ChromeRunExe|Get-Process chrome|Stop-Process[^\r\n]*Chrome|Start-Process[^\r\n]*Chrome/);
  assert.match(wrapper, /chromeTouched=\$false; xChecksExecuted=\$false/);
});

test("runner keeps generated evidence private and the X ledger entirely outside Git", () => {
  const ignore = read(".gitignore");
  const prepare = read("scripts/automation/prepare-night-runner.mjs");
  const ledgerPath = read("scripts/sumahon/x-posted-path.mjs");
  const backup = read("scripts/automation/backup-x-posted-ledger.mjs");
  const setup = read("docs/night_run_setup.md");
  for (const pattern of ["logs/night/", "logs/article/", "logs/preview/", "logs/scout/", "logs/social/", "drafts/social/"]) {
    assert.match(ignore, new RegExp(pattern.replace("/", "\\/")));
  }
  assert.match(ignore, /^\.wrangler\/$/m, "Wrangler's generated cache must not make the dedicated runner dirty");
  assert.match(ignore, /data\/social\/x-posted\.json/);
  assert.doesNotMatch(prepare, /PRIVATE_TRACKED_RUNTIME_FILES/);
  assert.doesNotMatch(prepare, /skip-worktree/);
  assert.doesNotMatch(prepare, /data\/social\/x-posted\.json/);
  assert.match(ledgerPath, /%USERPROFILE%/);
  assert.match(backup, /backupDirectory/);
  assert.match(prepare, /if \(existsSync\(target\)\) continue;/);
  assert.doesNotMatch(setup, /ヘッドレスClaude Code|claude-opus-4-8|Sumalabo Claude Auth Probe|軽量な`claude -p`/);
});

test("watchdog audits the exact run id instead of a same-day record", () => {
  const watchdog = read("scripts/automation/night-watchdog.ps1");
  assert.match(watchdog, /\$activeRunId/);
  assert.match(watchdog, /'--run-id', \$activeRunId/);
  assert.doesNotMatch(watchdog, /'audit', '--date'/);
  assert.match(watchdog, /backup-x-posted-ledger\.mjs/);
  assert.match(watchdog, /nextPreflightExit/);
  assert.match(watchdog, /本体成功／X失敗/);
  assert.match(watchdog, /notifyLine = "notify: \$notifyStatus"/);
  assert.match(watchdog, /notifyStatus = \$notifyStatus/);
});

test("production deploy runs fail-soft search notify only after strict verification", () => {
  const deploy = read("scripts/automation/deploy-production-from-main.mjs");
  const verify = deploy.indexOf("await stepPostPublishVerify");
  const notify = deploy.indexOf("stepSearchNotify(result, args.slug)");
  assert.ok(verify >= 0 && verify < notify);
  assert.match(deploy, /Search notification is an independent fail-soft step/);
  assert.doesNotMatch(deploy.slice(notify, notify + 500), /return false|process\.exitCode = 1/);
});

test("run finalizer records advisory next-run preflight without changing the main contract", () => {
  const wrapper = read("scripts/automation/night-run.ps1");
  assert.match(wrapper, /function Invoke-NextRunPreflight/);
  assert.match(wrapper, /night-environment-check\.mjs --article-only/);
  assert.match(wrapper, /今回runの成否は変更しない/);
  assert.match(wrapper, /nextPreflight=\$script:NextPreflight/);
});

test("X pending recovery is a one-command fail-closed runner flow", () => {
  const pkg = JSON.parse(read("package.json"));
  const launcher = read("scripts/automation/recover-x-pending.mjs");
  const recovery = read("scripts/automation/recover-x-pending.ps1");
  assert.equal(pkg.scripts["social:recover-x-pending"], "node scripts/automation/recover-x-pending.mjs");
  assert.match(launcher, /NIGHT_ENVIRONMENT\.runnerPath/);
  assert.match(launcher, /latestPendingBundle/);
  assert.match(recovery, /x-pending-bundle\.mjs verify/);
  assert.match(recovery, /post-to-x\.mjs --check/);
  assert.match(recovery, /--add-dir',\$StateDirectory/);
  assert.match(recovery, /\$imagePaths\.Count -ne 4/);
  assert.match(recovery, /docs\\x-post-codex-night-prompt\.md/);
  assert.match(recovery, /--completion-kind recovery/);
  assert.doesNotMatch(recovery, /Remove-Item\s+-LiteralPath/);
});

test("scheduled acceptance is an explicit stopped outcome, never success", () => {
  const wrapper = read("scripts/automation/night-run.ps1");
  const contract = read("scripts/automation/night-run-contract.mjs");
  assert.match(wrapper, /Record-ContractOutcome "stop" "scheduled_acceptance"/);
  assert.match(wrapper, /SCHEDULED ACCEPTANCE OK[\s\S]{0,500}if \(\$exitCode -ne 20\) \{ exit \$exitCode \}[\s\S]{0,100}exit 0/);
  assert.match(contract, /"scheduled_acceptance"/);
});
