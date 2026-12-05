#!/usr/bin/env node
// Codex CLI image-generation carrier for the Phase A orchestrator.
// Generated PNGs stay outside the repository. Only audit/usage manifests are
// written under logs/article so the existing independent inspection remains a
// separate downstream stage.

import { createHash } from "node:crypto";
import { spawn } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { markGenerated } from "./image-output-lifecycle.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const DEFAULT_OUTPUT_ROOT = "D:\\downloads\\sumalabo-codex";
const DEFAULT_TIMEOUT_MS = 12 * 60 * 1000;
const CANONICAL = [
  path.join(ROOT, "assets", "characters", "himari-canonical.png"),
  path.join(ROOT, "assets", "characters", "labomaru-canonical.png"),
];

export const FALLBACK_CONDITIONS = Object.freeze([
  "content_policy_refusal",
  "japanese_text_mismatch",
  "character_anchor_mismatch",
  "authentication_required",
  "cli_abnormal_exit",
  "generation_timeout",
  "targeted_retry_exhausted",
]);

function usagePath(slug) {
  return path.join(ROOT, "logs", "article", `${slug}.codex-image-usage.json`);
}

function manifestPath(slug) {
  return path.join(ROOT, "logs", "article", `${slug}.codex-images.json`);
}

function fallbackPath(slug) {
  return path.join(ROOT, "logs", "article", `${slug}.image-fallback.json`);
}

function promptPath(slug, itemId) {
  return path.join(ROOT, "logs", "article", `${slug}.${itemId}.codex-image-prompt.md`);
}

function readJson(file, fallback) {
  if (!existsSync(file)) return fallback;
  try { return JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, "")); }
  catch { return fallback; }
}

function writeJson(file, value) {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

export function parseSlidePlan(text) {
  const performanceBlock = parsePerformanceBlock(text);
  const headings = [...text.matchAll(/^##\s+([^\r\n]+)$/gm)];
  return headings.map((match, index) => {
    const idMatch = match[1].match(/^(thumbnail|slide\d{2})/i);
    if (!idMatch) return null;
    const id = idMatch[1].toLowerCase();
    const end = headings[index + 1]?.index ?? text.length;
    return {
      id,
      section: text.slice(match.index, end).trim(),
      performanceBlock,
      width: id === "thumbnail" ? 1600 : 1122,
      height: id === "thumbnail" ? 900 : 1402,
    };
  }).filter((item) => item && (item.id === "thumbnail" || /^slide0[1-8]$/.test(item.id)));
}

export function parsePerformanceBlock(text) {
  const headings = [...text.matchAll(/^##\s+([^\r\n]+)$/gm)];
  const index = headings.findIndex((match) => /^演出ブロック(?:\s|（|\(|$)/.test(match[1].trim()));
  if (index < 0) return "";
  const start = headings[index].index;
  const end = headings[index + 1]?.index ?? text.length;
  return text.slice(start, end).trim();
}

export function pngDimensions(file) {
  const data = readFileSync(file);
  if (data.length < 24 || data.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
    throw new Error("not_png");
  }
  return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
}

export function sha256(file) {
  return createHash("sha256").update(readFileSync(file)).digest("hex");
}

// A parent Codex can generate through its built-in tool without launching a
// second Codex. Advancing still requires every planned PNG and its real hash.
export function verifyGeneratedManifest({ slug, planPath, manifestFile }) {
  try {
    const manifest = JSON.parse(readFileSync(manifestFile, "utf8"));
    if (manifest.slug !== slug) throw new Error("slug_mismatch");
    if (!["codex_builtin_imagegen", "codex_exec", "workshop_chat"].includes(manifest.transport)) throw new Error("transport_missing_or_invalid");
    const expected = parseSlidePlan(readFileSync(planPath, "utf8")).map(item => item.id);
    if (!expected.length || new Set(expected).size !== expected.length) throw new Error("invalid_slide_plan");
    const outputs = manifest.outputs;
    if (!Array.isArray(outputs) || outputs.length !== expected.length) throw new Error("image_count_mismatch");
    const ids = new Set(), hashes = new Set();
    for (const output of outputs) {
      if (!expected.includes(output.id) || ids.has(output.id)) throw new Error("image_id_mismatch");
      if (!path.isAbsolute(output.path || "")) throw new Error("image_path_not_absolute");
      const { width, height } = pngDimensions(output.path);
      const hash = sha256(output.path);
      if (statSync(output.path).size < 1024) throw new Error("image_empty");
      if (output.width !== width || output.height !== height) throw new Error("image_dimensions_mismatch");
      if (output.sha256 !== hash || hashes.has(hash)) throw new Error("image_hash_mismatch_or_duplicate");
      ids.add(output.id); hashes.add(hash);
    }
    return { ok: true, manifest };
  } catch (error) {
    return { ok: false, reason: `generated_images_invalid:${error.message}` };
  }
}

function resolveCodexCli() {
  const configured = process.env.SUMALABO_CODEX_CLI;
  if (configured) return { command: configured, argsPrefix: [] };
  if (process.platform === "win32") {
    const appData = process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming");
    const explicit = path.join(appData, "npm", "codex.cmd");
    const cliJs = path.join(appData, "npm", "node_modules", "@openai", "codex", "bin", "codex.js");
    if (existsSync(cliJs)) return { command: process.execPath, argsPrefix: [cliJs] };
    if (existsSync(explicit)) return { command: explicit, argsPrefix: [] };
    return { command: "codex.cmd", argsPrefix: [] };
  }
  return { command: "codex", argsPrefix: [] };
}

function buildImagePrompt({ item, correction = "", anatomyRetry = false }) {
  const performanceBlock = item.performanceBlock || `## 演出ブロック（互換補完）
- 衣装: 記事テーマから導いた衣装・アクセサリーを必ず使う。標準衣装を許すのは中立解説系で、標準にする理由を明記した場合だけ
- 小道具: 対象セクションで意味のある道具を最低1点使う。手で持たせなくても、傍らに置く・首かけ・肩掛け・バッジ・ヘッドセット・机上装置で演出してよい
- 手・小道具: 自然な構図を優先し、開いた手・軽く添える手を小さめ・遠めに描く。動作する手は片手だけ、もう片方は体側で自然に休ませる。強い把持、両手の別動作、指を組む・数えるポーズ、クローズアップを避ける
- ポーズ・動き: 覗き込む・見上げる・振り返る・身を乗り出す・画面外へ視線を送る等、手を主役にしない姿勢と視線で主題を表す
- 背景・状況: テーマ固有の現場を、奥行き・照明・机上機器・環境小物まで作り込む
- 演出根拠: 対象セクションの中心名詞から導出する
- 日付型判定: 非該当
- 変化の中身: 非該当
- 主要モチーフ: 対象セクション固有の作業・対象物
- 日付ラベル: なし
- 直近10記事類型チェック: 汎用補完のため類似なし`;
  return `添付した2枚はキャラクター正本です。最初に両方を見比べ、「同一性」と「演出」を混同せずに描いてください。

【同一性（正本厳守・変更禁止）】
- ひまり: 金髪サイドテール、水色〜ティールのリボン、大きな青い瞳、正本と同じ顔立ち・頭身・体型。
- サイドテールの根元、リボン、ヘアピンはすべてひまり本人の左側。正面から見て画面右側にそろえる。鏡像にせず、横顔や斜め向きでも本人の左側を維持する。
- らぼまる: 白い卵型ボディ、黄緑アンテナ1本、黒い丸い目、胸のオレンジのハートボタン、青い首輪バンド、左右の青い耳ビレ。
- 耳ビレは正本同様の横へ伸びる青い形を保つ。短く丸い突起へ縮めすぎない。首輪バンドと耳ビレを省略しない。
- 別人化、人型メカ化、アンテナ増加、体型変更は禁止。

【身体構造（公開ブロック・最重要）】
- 生成の既定は「壊れにくい手を自然に描く」。手を隠すことを既定にせず、開いた手・軽く添える手を優先する。手は小さめ・遠め、動作する手は片手だけにし、もう片方は体側で自然に休ませる。
- ひまりは腕2本・手2つ・脚2本だけ。手が見える場合は原則5本指で、重複・余分な手指・腕と小道具の融合を禁止する。左右の腕は、それぞれの肩から肘、袖口、手首まで別々の輪郭でつなぐ。腕や袖同士を融合させたり、反対側の腕と付け根を共有させたりしない。鞄の帯や机との重なりでも腕の境界を読める構図にする。
  - らぼまるは腕と手が左右各1つ、脚と足が左右各1つだけ。体から出る追加突起は黄緑アンテナ1本と左右の青い耳ビレだけで、道具を支える謎の手を追加しない。腕は正本同様に短く・太く・丸くし、体側から見える長さは胴体幅のおおむね4分の1以内。細長い触手状・ホース状・急なS字・にょきっと伸びる腕を描かない。
- 小道具が必要な場合は既存の片手で軽く添えるか軽く持ち、空いている手は体側で自然に休ませる。両手持ちは避ける。小道具や操作対象は自然に手が届く距離へ置き、構図の都合で腕を伸長させない。
- 物を強く握る、両手で別々の動作をする、指を複雑に組む・数えるポーズ、手のクローズアップを避ける。小道具が不可欠な場合だけ片手で軽く持つ。
- 見える各手は左手／右手として解剖学的に自然な向きにする。親指は手の向きと体側に対して正しい側へ置き、手首と前腕をねじれ・継ぎ足しなく接続し、親指を含む指の長さ・太さを自然な比率にする。
  - 対象セクションで複数パネルへの登場を明示していない限り、ひまり・らぼまるは各1人/1体だけ。構図の穴埋めとして複製・分身を追加しない。
  - 背景の人物も左右の手と腕を正しく接続する。主題に関係しない人物には、手を使う動きや手前に突き出す身振りを足さない。
  - 描画後に人物ごとに腕・手・脚を数え、腕・脚の長さと太さ、付け根と関節、顔、手指、身体と物体の融合、不快な触手状シルエットがないことを確認してから保存する。

【安全制約の適用範囲】
- 上の身体構造ルールは、手足の本数・形・接続・比率と、手を使う動作だけを制約する。衣装、身につけるアクセサリー、手で持たない小道具、姿勢・視線、背景の作り込みを弱める理由にしてはならない。
- 手のリスクを下げるときは、道具を傍らや机上に置く、首かけ・肩掛け・バッジ・ヘッドセットとして身につける、手が役割を持たない構図では前景の机や操作卓で手首から先を完全に隠す、覗き込む・見上げる・振り返る、背景を作り込む、の順で演出を代替する。標準衣装・棒立ちへの退避は禁止する。
- 手を隠しても、テーマ衣装、小道具の配置、姿勢と視線、テーマ固有の背景のうち最低2種類を必ず強く残す。「安全のため演出を減らす」は不可。

【演出（記事テーマに合わせて積極的に変える）】
- 衣装・小道具・ポーズ・背景はキャラ同一性の判定対象ではない。下の演出ブロックを優先し、記事テーマ固有の体験を描く。
- サムネの衣装は必ずテーマ別にする。標準衣装を許すのは中立解説系で、演出ブロックに理由が明記されている場合だけ。標準衣装・棒立ち・指さし説明を既定にしない。
- サムネは、記事主題に対する具体的な感情、題材へ働きかける行動、背景・小物・人物が同居する場面として描く。立つだけ、微笑むだけ、テキストパネル横の紹介役は禁止する。
- 日付・期日・変更日を含むサムネでは、カレンダー・日めくり・スケジュール帳を主要モチーフにしない。日付ではなく演出ブロックの「変化の中身」を人物の行動・対象物・場所で描き、日付は短い文字ラベルだけにする。カレンダー類は片隅の小道具に限る。
- 消える・有料化・増量・発表待ち・条件変更の例示構図をそのまま反復しない。演出ブロックの「直近10記事類型チェック」に従い、類似時は主要モチーフ・場所・人物の動きを変える。
- スマホ/PCを実際に使う、選択肢を見比べる、覗き込む、計算・メモをする等、対象セクションで指定された記事固有の動作を必ず描く。スマホ保持・単純な指さしは許容し、手の接写・細かな操作・複雑な指形は避ける。
- 文字を含む場合は文字込み一枚絵として生成し、顔・胴体・動作を覆わない余白を場面内へ確保する。文字なしベース画像への後乗せを前提にしない。
- 手を使わずに絵を豊かにできる要素（衣装差分、首かけ・肩掛け・バッジ、傍らや机上の小道具、姿勢・視線、テーマ固有の背景）を最低2種類使う。
- 本文スライドも、小道具・ポーズ・背景は各スライドの役割に合わせて変えてよい。衣装を変える場合は演出ブロックに従い、記事内で一貫させる。
- 露出の多い衣装、記事と無関係なコスプレ、実在ロゴは不可。

${performanceBlock}

演出ブロックと身体構造が競合する場合は、主題に必要な手の動作を片手だけの単純動作に替える。演出の密度は衣装・小物・姿勢・視線・背景で保つ。
${anatomyRetry ? `
【身体構造の再生成。この段落の構図を優先】
- 元の身振り、操作位置、カメラ角度を引き継がず、主役と周囲の人物を含めてゼロから構図を組み直す。対象セクションや修正指示に元の手の配置が書かれていても再現しない。
- 情報を伝えるのに手が不要なら、主役は正面寄りで自然な胸上の画角、周囲の人物は横顔やカウンター越しに置く。手で持っていた小道具はスタンドや机に置き、手首から先が見切れた不自然な手を残さない。場面の意味は表情、視線、姿勢、機器の状態で伝える。
- 手が事実を伝えるため不可欠なときは、画面の手前に出さず片手だけで行う。左右の肩から袖口、手首、親指へ別々に輪郭をたどれる向きで描く。他の人物に手の動作を追加しない。
- 元と同じ図番号・要点・確認済みの数値・正本・テーマ衣装を保つ。背景と小物を題材に合わせ、置き方や人物の視線で場面を成立させる。` : ""}

対象: ${item.id}
画面の向き: ${item.id === "thumbnail" ? "横長（16:9）" : "縦長（4:5）"}

対象セクション:
${item.section}

共通品質:
- 日本語は対象セクションの表記を1文字ずつ正確に描く。特に 目/自、未/末、微/徴、数字、日付、$ 記号を確認する。
- 実在企業ロゴ、ブランドロゴ、実在人物を描かない。英字の商品名は文字情報としてのみ扱う。
- 明るく読みやすい日本のアニメ調・パステル調。文字を見切れさせない。
${correction ? `\n修正指示（今回必ず直す）:\n${correction}\n対象図の指摘箇所を修正する。共通の演出ブロックで指定された衣装・背景、キャラクター正本、同じ図番号と伝える事実は引き継ぐ。手の配置は新たに描き足さず、手の動作が不要なら表情・視線・道具の配置で伝える。\n` : ""}`.trim();
}

export function buildPrompt({ item, outputFile, planPath, correction = "", anatomyRetry = false }) {
  return `画像生成ジョブを1件だけ実行してください。必ず imagegen スキルと built-in imagegen を使います。

${buildImagePrompt({ item, correction, anatomyRetry })}

出力: PNG ${item.width}×${item.height}px
保存先（絶対パス）: ${outputFile}
slide_plan: ${planPath}
- このプロジェクト内は一切変更・保存しない。指定した外部PNGだけを作成する。
- 生成後、指定パスにファイルが存在し、寸法が完全一致するところまで行う。
完了時は、保存した絶対パスだけを最終回答に書いてください。`;
}

function parseUsageLine(line, aggregate) {
  let event;
  try { event = JSON.parse(line); } catch { return; }
  const usage = event?.usage || event?.turn?.usage || event?.item?.usage;
  if (!usage || typeof usage !== "object") return;
  for (const [key, value] of Object.entries(usage)) {
    if (typeof value === "number") aggregate[key] = (aggregate[key] || 0) + value;
  }
}

function classifyFailure(text, timedOut) {
  if (timedOut) return "generation_timeout";
  if (/not logged in|login required|authentication|unauthorized|401/i.test(text)) return "authentication_required";
  if (/content.?policy|safety policy|couldn.?t generate|cannot generate|refus/i.test(text)) return "content_policy_refusal";
  return "cli_abnormal_exit";
}

async function runCodex({ prompt, outputDir, timeoutMs }) {
  const cli = resolveCodexCli();
  // 2026-07-19: node_modules 消失事故の恒久対策。
  // workspace-write の書き込み先はリポジトリ ROOT ではなく「外部の出力ディレクトリ」に限定する。
  // 以前は `--cd ROOT` で Codex にリポジトリ全体（node_modules 含む）への書き込みを許していた。
  // 画像工程が必要とするのは (1) 正本画像の読み込み（--image で添付＝FS不要）、
  // (2) 出力 PNG の書き込み（outputDir・外部）だけ。slide_plan の対象セクションはプロンプトに
  // インライン展開済みなのでリポジトリへの FS アクセスは不要。よって書き込み可能領域を
  // outputDir だけに絞り、リポジトリ（＝node_modules）を Codex から保護する。
  const args = [...cli.argsPrefix,
    "exec", "--json", "--ephemeral", "--skip-git-repo-check", "--sandbox", "workspace-write",
    "--cd", outputDir,
    "--image", CANONICAL[0], "--image", CANONICAL[1], "-",
  ];
  const started = Date.now();
  const usage = {};
  let stdout = "";
  let stderr = "";
  let timedOut = false;

  const child = spawn(cli.command, args, {
    cwd: ROOT,
    shell: process.platform === "win32" && /\.(cmd|bat)$/i.test(cli.command),
    windowsHide: true,
    env: {
      ...process.env,
      LANG: process.env.LANG || "ja_JP.UTF-8",
      LC_ALL: process.env.LC_ALL || "ja_JP.UTF-8",
      PYTHONIOENCODING: "utf-8",
    },
    stdio: ["pipe", "pipe", "pipe"],
  });
  child.stdin.setDefaultEncoding("utf8");
  child.stdin.end(prompt, "utf8");
  child.stdout.setEncoding("utf8");
  child.stderr.setEncoding("utf8");
  child.stdout.on("data", (chunk) => {
    stdout += chunk;
    for (const line of chunk.split(/\r?\n/)) parseUsageLine(line, usage);
  });
  child.stderr.on("data", (chunk) => { stderr += chunk; });
  const timer = setTimeout(() => {
    timedOut = true;
    child.kill();
  }, timeoutMs);
  const exitCode = await new Promise((resolve, reject) => {
    child.once("error", reject);
    child.once("close", (code) => resolve(code ?? 1));
  }).finally(() => clearTimeout(timer));

  return {
    ok: exitCode === 0 && !timedOut,
    exitCode,
    timedOut,
    elapsedMs: Date.now() - started,
    usage,
    stdout,
    stderr,
    failureCondition: exitCode === 0 && !timedOut ? null : classifyFailure(`${stdout}\n${stderr}`, timedOut),
  };
}

function appendUsage(slug, entry) {
  const file = usagePath(slug);
  const doc = readJson(file, { slug, transport: "codex_exec", runs: [] });
  doc.runs.push(entry);
  doc.updatedAt = new Date().toISOString();
  doc.totalElapsedMs = doc.runs.reduce((sum, run) => sum + (run.elapsedMs || 0), 0);
  doc.totalUsage = doc.runs.reduce((totals, run) => {
    for (const [key, value] of Object.entries(run.usage || {})) totals[key] = (totals[key] || 0) + value;
    return totals;
  }, {});
  writeJson(file, doc);
}

export function recordFallback(slug, condition, details = {}) {
  if (!FALLBACK_CONDITIONS.includes(condition)) throw new Error(`unknown fallback condition: ${condition}`);
  const file = fallbackPath(slug);
  const doc = readJson(file, { slug, required: false, events: [] });
  doc.required = true;
  doc.preferredTransport = "workshop_chat";
  doc.events.push({ condition, at: new Date().toISOString(), ...details });
  doc.updatedAt = new Date().toISOString();
  writeJson(file, doc);
  return file;
}

function verifyOutput(item, outputFile, beforeSha, seenShas) {
  if (!existsSync(outputFile) || statSync(outputFile).size < 1024) throw new Error("output_missing_or_empty");
  const dimensions = pngDimensions(outputFile);
  if (dimensions.width !== item.width || dimensions.height !== item.height) {
    throw new Error(`dimension_mismatch:${dimensions.width}x${dimensions.height}`);
  }
  const hash = sha256(outputFile);
  if (beforeSha && hash === beforeSha) throw new Error("sha_unchanged");
  if (seenShas.has(hash)) throw new Error("sha_duplicate_in_batch");
  seenShas.add(hash);
  return { ...dimensions, sha256: hash, bytes: statSync(outputFile).size };
}

function parseArgs(argv) {
  const args = { slug: null, outputDir: null, only: [], timeoutMs: DEFAULT_TIMEOUT_MS, correction: "", dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === "--slug") args.slug = argv[++i];
    else if (token === "--output-dir") args.outputDir = path.resolve(argv[++i]);
    else if (token === "--only") args.only.push(...argv[++i].split(",").map((v) => v.trim().toLowerCase()).filter(Boolean));
    else if (token === "--timeout-ms") args.timeoutMs = Number(argv[++i]);
    else if (token === "--correction") args.correction = argv[++i];
    else if (token === "--anatomy-retry") args.anatomyRetry = true;
    else if (token === "--dry-run") args.dryRun = true;
    else if (token === "--prompt-only") args.promptOnly = true;
  }
  return args;
}

export async function runImageStage(options) {
  const { slug } = options;
  if (!slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) throw new Error("valid --slug is required");
  for (const canonical of CANONICAL) if (!existsSync(canonical)) throw new Error(`canonical_missing:${canonical}`);
  const planPath = path.join(ROOT, "drafts", "refinement", slug, "slide_plan.md");
  if (!existsSync(planPath)) throw new Error(`slide_plan_missing:${planPath}`);
  const allItems = parseSlidePlan(readFileSync(planPath, "utf8"));
  const items = options.only?.length ? allItems.filter((item) => options.only.includes(item.id)) : allItems;
  if (!items.length) throw new Error("no_generation_items");
  if (options.promptOnly) {
    if (options.only?.some(id => !items.some(item => item.id === id))) throw new Error("unknown_generation_item");
    return {
      ok: true,
      slug,
      jobs: items.map(item => ({
        id: item.id,
        prompt: buildImagePrompt({ item, correction: options.correction, anatomyRetry: options.anatomyRetry }),
        referenced_image_paths: CANONICAL,
      })),
    };
  }
  const outputDir = options.outputDir || path.join(process.env.SUMALABO_CODEX_IMAGE_OUTPUT_ROOT || DEFAULT_OUTPUT_ROOT, slug);
  if (options.dryRun) return { ok: true, dryRun: true, slug, outputDir, items };
  mkdirSync(outputDir, { recursive: true });

  const seenShas = new Set();
  const outputs = [];
  for (const item of items) {
    const outputFile = path.join(outputDir, `${item.id}.png`);
    const beforeSha = existsSync(outputFile) ? sha256(outputFile) : null;
    const prompt = buildPrompt({ item, outputFile, planPath, correction: options.correction, anatomyRetry: options.anatomyRetry });
    writeFileSync(promptPath(slug, item.id), `${prompt}\n`, "utf8");
    const result = await runCodex({ prompt, outputDir, timeoutMs: options.timeoutMs || DEFAULT_TIMEOUT_MS });
    const runEntry = {
      item: item.id,
      startedAt: new Date(Date.now() - result.elapsedMs).toISOString(),
      finishedAt: new Date().toISOString(),
      elapsedMs: result.elapsedMs,
      exitCode: result.exitCode,
      usage: result.usage,
      failureCondition: result.failureCondition,
    };
    if (!result.ok) {
      appendUsage(slug, runEntry);
      const fallback = recordFallback(slug, result.failureCondition, { item: item.id, exitCode: result.exitCode });
      return { ok: false, fallbackRequired: true, condition: result.failureCondition, item: item.id, fallback };
    }
    try {
      const verification = verifyOutput(item, outputFile, beforeSha, seenShas);
      Object.assign(runEntry, verification, { outputFile });
      outputs.push({ id: item.id, path: outputFile, ...verification });
    } catch (error) {
      runEntry.failureCondition = "cli_abnormal_exit";
      runEntry.verificationError = String(error.message || error);
      appendUsage(slug, runEntry);
      const fallback = recordFallback(slug, "cli_abnormal_exit", { item: item.id, verificationError: runEntry.verificationError });
      return { ok: false, fallbackRequired: true, condition: "cli_abnormal_exit", item: item.id, fallback };
    }
    appendUsage(slug, runEntry);
  }

  const prior = readJson(manifestPath(slug), { slug, transport: "codex_exec", outputs: [] });
  const byId = new Map(prior.outputs.map((entry) => [entry.id, entry]));
  for (const output of outputs) byId.set(output.id, output);
  const manifest = {
    slug,
    transport: "codex_exec",
    outputDir,
    canonicalImages: CANONICAL,
    outputs: [...byId.values()],
    completedAt: new Date().toISOString(),
  };
  writeJson(manifestPath(slug), manifest);
  markGenerated(slug, manifest.outputs);
  return { ok: true, ...manifest };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  try {
    const result = await runImageStage(args);
    console.log(JSON.stringify(result, null, 2));
    process.exitCode = result.ok ? 0 : 10;
  } catch (error) {
    console.error(JSON.stringify({ ok: false, error: String(error.message || error) }));
    process.exitCode = 1;
  }
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isDirectRun) await main();
