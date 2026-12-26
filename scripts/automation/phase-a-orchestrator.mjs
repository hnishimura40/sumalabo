#!/usr/bin/env node
// scripts/automation/phase-a-orchestrator.mjs — Phase A 無人オーケストレータ (L3 コア)。
//
// ゴール: `npm run article -- --theme "テーマ1行"` の 1 コマンドで Phase A
// (research → ChatGPT Refinement Loop → スライド9枚 → ファクトチェック → WebP →
//  MDX → gate → build → 外側ラッパーへの公開handoff) を完走させる状態機械。
//
// 設計:
//   - 各ステップ完了時に logs/article/{slug}.state.json へチェックポイントを書く。
//     中断しても同コマンドで途中から再開できる（worktree 事故の教訓）
//   - ステップは 2 種類:
//       script   … 本スクリプトが直接実行する（gate / WebP / handoff など）
//       assisted … ChatGPT ブラウザ操作・画像読解など Codex が実行する。
//                  本スクリプトは「NEXT ACTION」(手順+頑丈化チェックリスト) を出力して
//                  exit 10 で停止し、完了後に `--advance <step> [--result <path>]` で進める
//   - 有料 API は一切使わない（記事/画像 = 既存のChatGPT/Codex経路）
//   - リトライは各ステップ 2 回まで。超えたら state を保存して停止・通知（無理に進まない）
//   - 再開時、final_article が 7 日超なら鮮度チェック（公式再取得）ステップへ差し戻す
//
// 使い方:
//   node scripts/automation/phase-a-orchestrator.mjs --theme "テーマ1行" --slug <slug>
//   node scripts/automation/phase-a-orchestrator.mjs --slug <slug>                 # 再開
//   node scripts/automation/phase-a-orchestrator.mjs --slug <slug> --status       # 状態表示
//   node scripts/automation/phase-a-orchestrator.mjs --slug <slug> --advance <step> [--result <path>]
//   node scripts/automation/phase-a-orchestrator.mjs --slug <slug> --fail <step> --reason "..."
//
// 終了コード: 0=完走 or 状態表示 / 10=assisted ステップ待ち / 20=リトライ上限で停止 / 1=エラー / 2=引数

import {isAiV2,aiV2Prompt,aiPolicy} from "./ai-article-v2.mjs";
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import process from "node:process";
import { gate } from "./autonomy.mjs";
import { notifyAutonomyEvent } from "./autonomy-notify.mjs";
import { recordFallback, verifyGeneratedManifest } from "./codex-image-stage.mjs";
import { markAdopted, markInspection, markGenerated } from "./image-output-lifecycle.mjs";
import { NIGHT_ENVIRONMENT } from "./night-environment.mjs";
import { classifyArticleCategory } from "../sumahon/category-classification.mjs";
import { articleVisualGuidance } from "../sumahon/article-visual-guidance.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "..");
const STUB = process.env.ORCH_STUB === "1"; // テスト: script ステップを no-op 化
const MAX_ATTEMPTS = 2;
const MAX_TARGETED_IMAGE_RETRIES = 3;
const FRESHNESS_DAYS = 7;

export function hasIdentityAnchorMismatch(issueText = "") {
  return /認識アンカー|別人|別キャラ|顔立ち|髪色|髪型|頭身|サイドテール|耳ビレ|首輪|アンテナ|ハート(?:ボタン|バッジ)?|体型|人型メカ|卵型ボディ/i.test(issueText);
}

export function validatePerformanceBlock(text = "") {
  if (!/^##\s+演出ブロック(?:\s|（|\(|$)/m.test(text)) return { ok: false, missing: ["演出ブロック"] };
  const required = ["衣装", "小道具", "手・小道具", "ポーズ", "背景", "表情", "演出根拠", "日付型判定", "主要モチーフ", "直近10記事類型チェック"];
  const missing = required.filter((label) => !text.includes(label));
  const outfitLine = text.match(/^\s*-\s*(?:\*\*)?衣装[^:：]*[:：](.*)$/m)?.[1]?.trim() || "";
  const standardOnly = /(?:正本準拠|標準)(?:の)?白衣|標準衣装/.test(outfitLine)
    && !/(?:テーマ|風|アクセ|バッジ|チャーム|ストラップ|ジャケット|ベスト|ヘッドセット|帽子|肩掛け|首かけ)/.test(outfitLine);
  if (standardOnly && !/中立解説系.*(?:理由|ため)|中立.*(?:理由|ため)/.test(outfitLine)) {
    missing.push("テーマ別衣装（標準衣装は中立解説系の理由明記時のみ）");
  }
  const handLine = text.match(/^\s*-\s*(?:\*\*)?手・小道具[^:：]*[:：](.*)$/m)?.[1]?.trim() || "";
  if (!/(?:自然な構図|壊れにくい手)/.test(handLine)) {
    missing.push("手・小道具の『壊れにくい手を自然に描く』既定");
  }
  if (!/(?:開いた手|軽く添える手)/.test(handLine)) {
    missing.push("手・小道具の低リスクな自然手指定");
  }
  const dateType = text.match(/^\s*-\s*(?:\*\*)?日付型判定[^:：]*[:：](.*)$/m)?.[1]?.trim() || "";
  const mainMotif = text.match(/^\s*-\s*(?:\*\*)?主要モチーフ[^:：]*[:：](.*)$/m)?.[1]?.trim() || "";
  const positiveMotif = mainMotif.replace(/(?:カレンダー類?|日めくり|スケジュール帳)(?:や日付そのもの)?(?:を|は)(?:主要モチーフにしない|使わない|使用しない)/g, "");
  const recentCheck = text.match(/^\s*-\s*(?:\*\*)?直近10記事類型チェック[^:：]*[:：](.*)$/m)?.[1]?.trim() || "";
  if (/該当/.test(dateType) && !/非該当/.test(dateType)) {
    if (!/^\s*-\s*(?:\*\*)?変化の中身[^:：]*[:：].+/m.test(text)) missing.push("日付型記事の『変化の中身』");
    if (!/^\s*-\s*(?:\*\*)?日付ラベル[^:：]*[:：].+/m.test(text)) missing.push("日付型記事の短い日付ラベル");
    if (/カレンダー|日めくり|スケジュール帳/.test(positiveMotif)) {
      missing.push("日付型記事の主要モチーフはカレンダー類禁止");
    }
  }
  if (!/(?:類似なし|重複なし|異なる|変更)/.test(recentCheck)) {
    missing.push("直近10記事との類型比較結果と、類似時の構図変更");
  }
  return { ok: missing.length === 0, missing };
}

// ---------- ステップ定義（順序どおり） ----------
export const STEPS = [
  { name: "init", type: "script" },
  { name: "freshness_check", type: "script" },
  { name: "chatgpt_turn1_research", type: "assisted", label: "Turn1: Research Pass（公式・一次情報の調査）" },
  { name: "chatgpt_turn2_selection", type: "assisted", label: "Turn2: Editorial Selection（採用/不採用の取捨選択）" },
  { name: "chatgpt_turn3_draft", type: "assisted", label: "Turn3: 本文ドラフト（lead-first）" },
  { name: "chatgpt_turn4_review", type: "assisted", label: "Turn4: セルフレビュー（禁則・断定・線引き）" },
  { name: "chatgpt_turn5_final", type: "assisted", label: "Turn5: 最終確定稿" },
  { name: "chatgpt_turn6_slideplan", type: "assisted", label: "Turn6: slide_plan（8枚+サムネ体験図）" },
  { name: "save_drafts", type: "script" },
  { name: "gate_draft", type: "script" },
  { name: "generate_images", type: "script", label: "親CodexのImageGenでスライド8枚+サムネ生成（正本参照）" },
  { name: "factcheck_images", type: "assisted", label: "画像ファクトチェック（Claude が画像を読み slide_plan と突き合わせ）" },
  { name: "webp_convert", type: "script" },
  { name: "write_mdx", type: "assisted", label: "MDX 作成（final_article v→ 記事テンプレ準拠）" },
  { name: "commit_pr", type: "script" },
  { name: "finalize", type: "script" },
];

const REQUIRED_DRAFTS = [
  "research_report.md", "editorial_selection.md", "draft_article.md",
  "review_report.md", "final_article.md", "slide_plan.md",
];

export const CHATGPT_OUTPUTS = {
  chatgpt_turn1_research: "research_report.md",
  chatgpt_turn2_selection: "editorial_selection.md",
  chatgpt_turn3_draft: "draft_article.md",
  chatgpt_turn4_review: "review_report.md",
  chatgpt_turn5_final: "final_article.md",
  chatgpt_turn6_slideplan: "slide_plan.md",
};

// ---------- 頑丈化チェックリスト（この数日の 4 障害への対策。assisted 出力に毎回添付） ----------
const HARDENING = `
【ChatGPT ブラウザ操作の頑丈化チェックリスト（必須）】
 1. タブ分離: 自動化専用のタブグループ/ウィンドウを使う。人間の作業タブ・別作業のタブを流用しない。
    操作前に document.visibilityState === "visible" のタブだけを対象にする（タブ混線対策）
 2. 送信の二段構え: 送信は要素特定（send ボタンの DOM）→ クリック → 3 秒後に composer が
    空になったか読み戻して確認。残っていれば composer に focus して Enter キー（座標クリック非依存）
 3. 貼り付け検証: 入力後に composer の innerText を読み戻して意図した文字列と前方一致するか検証。
    不一致なら selectAll → delete で全消去 → 再入力（貼り付け破壊対策）
 4. 応答待ち: ポーリング（10 秒間隔）+ 最大待ち時間（テキスト 5 分 / 画像 4 分）。
    タブ無応答（スクリプト実行がタイムアウト）なら新規タブを作成し会話 URL で復帰（タブ死亡対策）
 5. リトライは 2 回まで。ダメなら --fail で記録し停止（オーケストレータが通知する）`;

const RESPONSE_HEALTH = `
【ChatGPT 応答の保存・健全性ゲート（必須）】
 1. /backend-api/conversation/{id} の JSON は加工前のまま logs/article/{slug}.{step}.attempt{N}.raw.json に保存する。
 2. mapping の Object.values() 順や「最後に追加された assistant」を使わない。current_node から parent をたどる正規ブランチ抽出は chatgpt-response-health.mjs に任せる。
 3. 画面に本文があるのに API 抽出が空なら、最後の [data-message-author-role="assistant"] の innerText を rendered.txt に保存し --dom-fallback へ渡す。これは取得修復であり再生成回数に数えない。
 4. chatgpt-response-health.mjs を実行し、healthy:true の report だけを --advance --result へ渡す。
 5. 本文が本当に空/極端に少ない場合は生成された構造化 retry-prompt を同じ会話へ1回だけ送る。調査サイト・調査結果・引用は減らさず、画像は再生成しない。attempt2 も unhealthy なら report を --advance に渡して即停止する。`;

// ---------- state I/O ----------
function statePath(slug) {
  return path.join(ROOT, "logs", "article", `${slug}.state.json`);
}

export function loadState(slug) {
  const p = statePath(slug);
  if (!existsSync(p)) return null;
  return JSON.parse(readFileSync(p, "utf-8"));
}

export function saveState(state) {
  const p = statePath(state.slug);
  mkdirSync(path.dirname(p), { recursive: true });
  state.updatedAt = new Date().toISOString();
  writeFileSync(p, JSON.stringify(state, null, 2) + "\n", "utf-8");
}

export function newState({ slug, theme, templateVersion = null }) {
  if (templateVersion !== null && templateVersion !== 'ai-v2') throw new Error('unsupported_template_version');
  return {
    slug,
    theme,
    templateVersion,
    category: classifyArticleCategory(theme),
    createdAt: new Date().toISOString(),
    updatedAt: null,
    halted: false,
    steps: Object.fromEntries(STEPS.map((s) => [s.name, { status: "pending", attempts: 0 }])),
  };
}

export function currentStep(state) {
  for (const s of STEPS) {
    if (state.steps[s.name].status !== "done") return s;
  }
  return null;
}

// ---------- script ステップ実装 ----------
function run(cmd, args) {
  if (STUB) return { status: 0 };
  return spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit", env: process.env, shell: process.platform === "win32" && /\.(cmd|bat)$/i.test(cmd) });
}

const scriptSteps = {
  init(state) {
    // autonomy ゲート（finalize フェーズ扱い: paused なら開始しない）
    const g = gate({ phase: "finalize", trigger: "manual" });
    if (!g.allowed) return { ok: false, reason: `autonomy_${g.reason}` };
    mkdirSync(path.join(ROOT, "logs", "article"), { recursive: true });
    mkdirSync(path.join(ROOT, "drafts", "refinement", state.slug), { recursive: true });
    return { ok: true, data: { autonomyLevel: g.level } };
  },

  freshness_check(state) {
    // 再開時: final_article が 7 日超なら research からやり直し（CLAUDE.md 鮮度ルール）
    const fa = path.join(ROOT, "drafts", "refinement", state.slug, "final_article.md");
    if (existsSync(fa)) {
      const ageDays = (Date.now() - statSync(fa).mtimeMs) / 86400000;
      if (ageDays > FRESHNESS_DAYS) {
        for (const s of STEPS) {
          if (s.name.startsWith("chatgpt_")) state.steps[s.name] = { status: "pending", attempts: 0 };
        }
        return { ok: true, data: { stale: true, ageDays: Math.round(ageDays) } };
      }
      return { ok: true, data: { stale: false, ageDays: Math.round(ageDays * 10) / 10 } };
    }
    return { ok: true, data: { stale: false, newArticle: true } };
  },

  save_drafts(state) {
    if (STUB) return { ok: true };
    const dir = path.join(ROOT, "drafts", "refinement", state.slug);
    const missing = REQUIRED_DRAFTS.filter((f) => !existsSync(path.join(dir, f)));
    if (missing.length) return { ok: false, reason: `drafts_missing: ${missing.join(", ")}` };
    const slidePlanText = readFileSync(path.join(dir, "slide_plan.md"), "utf-8");
    const performance = validatePerformanceBlock(slidePlanText);
    if (!performance.ok) {
      return { ok: false, reason: `slide_plan_performance_block_missing: ${performance.missing.join(", ")}` };
    }
    return { ok: true };
  },

  gate_draft(state) {
    const r = run(process.execPath, [path.join(ROOT, "scripts", "sumalabo-gate.mjs"), "--slug", state.slug, "--stage", "draft"]);
    return r.status === 0 ? { ok: true } : { ok: false, reason: "gate_draft_failed" };
  },

  generate_images(state) {
    if (STUB) return { ok: true, data: { transport: "codex_exec", stub: true } };
    if (NIGHT_ENVIRONMENT.codex.imageTransport === "codex_builtin_imagegen") {
      // Return work to the current Codex rather than blocking it on a nested
      // generation process. exit 10 is the existing assisted-action contract.
      return { ok: false, fallback: true, data: { transport: "codex_builtin_imagegen" } };
    }
    const r = spawnSync(process.execPath, [
      path.join(ROOT, "scripts", "automation", "codex-image-stage.mjs"),
      "--slug", state.slug,
    ], { cwd: ROOT, stdio: "inherit", env: process.env });
    if (r.status === 0) return { ok: true, data: { transport: "codex_exec" } };
    if (r.status === 10) {
      return {
        ok: false,
        fallback: true,
        reason: "codex_exec_fallback_required",
        data: { transport: "workshop_chat", fallbackManifest: `logs/article/${state.slug}.image-fallback.json` },
      };
    }
    return { ok: false, reason: `codex_image_stage_failed_exit_${r.status ?? "unknown"}` };
  },

  webp_convert(state) {
    if (STUB) return { ok: true };
    // factcheck_images の結果に含まれる mapping（logs/article/{slug}.images.json）を変換
    const mapPath = path.join(ROOT, "logs", "article", `${state.slug}.images.json`);
    if (!existsSync(mapPath)) return { ok: false, reason: "images_json_missing（factcheck_images の --result で作成される）" };
    const map = JSON.parse(readFileSync(mapPath, "utf-8"));
    const jobs = [
      ...map.slides.map((s2) => [s2.src, path.join(ROOT, "public", "images", "articles", state.slug, s2.name), 1280, 1600]),
      [map.thumbnail.src, path.join(ROOT, "public", "images", "thumbnails", `${state.slug}.webp`), 1600, 900],
    ];
    const script = `
const sharp = require("sharp");
const jobs = ${JSON.stringify(jobs)};
(async () => {
  for (const [src, dst, w, h] of jobs) {
    require("fs").mkdirSync(require("path").dirname(dst), { recursive: true });
    let q = 82, buf;
    for (; q >= 40; q -= 8) {
      // Preserve the artwork's intrinsic ratio. Unexpected source dimensions
      // must be letterboxed instead of stretching characters and diagrams.
      buf = await sharp(src)
        .resize(w, h, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
        .webp({ quality: q })
        .toBuffer();
      if (buf.length <= 500 * 1024) break;
    }
    require("fs").writeFileSync(dst, buf);
    console.log(dst.split(/[\\\\/]/).pop(), Math.round(buf.length / 1024) + "KB");
  }
})();`;
    const r = spawnSync(process.execPath, ["-e", script], { cwd: ROOT, stdio: "inherit" });
    if (r.status !== 0) return { ok: false, reason: "webp_convert_failed" };
    try {
      markAdopted(state.slug, jobs.map(([, destination]) => destination));
    } catch (error) {
      // 工房fallbackなどCodex outputDirを使わない経路では状態ファイルを作らない。
      console.warn(`[orchestrator] image output adoption marker skipped: ${error.message || error}`);
    }
    return { ok: true };
  },

  commit_pr(state) {
    const slug = state.slug;
    const branch = `preview/${slug}`;
    const paths = [
      `content/articles/${slug}.mdx`,
      `public/images/articles/${slug}`,
      `public/images/thumbnails/${slug}.webp`,
      `drafts/refinement/${slug}`,
    ];
    const handoffPath = path.join(ROOT, "logs", "article", `${slug}.publish-handoff.json`);
    const handoff = {
      schemaVersion: 1,
      slug,
      title: state.steps.write_mdx.data?.title || state.theme || slug,
      branch,
      paths,
      createdAt: new Date().toISOString(),
      status: "ready",
      owner: "night-run-entry",
    };
    if (!STUB) writeFileSync(handoffPath, JSON.stringify(handoff, null, 2) + "\n", "utf-8");
    return { ok: true, data: { branch, handoffPath: path.relative(ROOT, handoffPath).replace(/\\/g, "/"), deferredToOuter: true } };
  },

  finalize(state) {
    return { ok: true, data: { deferredToOuter: true, owner: "night-run-entry" } };
  },
};

// ---------- assisted ステップの指示文 ----------
export function assistedInstruction(state, step, { nightRefinement = false } = {}) {
  const slug = state.slug;
  const dir = `drafts/refinement/${slug}`;
  const chatgptResult = CHATGPT_OUTPUTS[step.name] ? ` --result logs/article/${slug}.${step.name}.health.json` : "";
  const common = `\n完了したら:\n  node scripts/automation/phase-a-orchestrator.mjs --slug ${slug} --advance ${step.name}${step.name === "factcheck_images" ? " --result logs/article/" + slug + ".factcheck.json" : chatgptResult}\n失敗したら:\n  node scripts/automation/phase-a-orchestrator.mjs --slug ${slug} --fail ${step.name} --reason "..."\n${HARDENING}${CHATGPT_OUTPUTS[step.name] ? RESPONSE_HEALTH : ""}`;
  const map = {
    chatgpt_turn1_research: `ChatGPT「すまラボ台本」プロジェクトで新規チャットを開き、テーマ「${state.theme}」の Research Pass を実行。公式一次情報を根拠に facts/claims/uncertain を区分した research_report を作らせ、${dir}/research_report.md に保存（出所ヘッダ付き）。`,
    chatgpt_turn2_selection: `同チャットで Editorial Selection（採用/限定採用/不採用）→ ${dir}/editorial_selection.md に保存。カテゴリ候補は「${state.category?.name || "ニュースをかみくだく"}」。当サイトの実体験・検証が記事の核なら hands-on を選ぶ。**docs/general_reader_explainer_policy.md の『生成前の読者翻訳設計』を適用し、必ず \`## 読者翻訳設計\` を追加する。主題の一言説明、関係がある人、あまり関係がない人、全専門語の \`専門語 → 普通の日本語による短い説明\`、事実から言えること/言えないことを記録する。これは内部成果物であり公開本文へコピーしない。**`,
    chatgpt_turn3_draft: `同チャットで本文ドラフト → ${dir}/draft_article.md に保存。**docs/general_reader_explainer_policy.md を正本として、専門ニュースの要約ではなく、その言葉を初めて聞く人への説明にする。順序は『これは何か→自分に関係するか→何が変わったか→何が便利か→注意点→詳しい情報』。30秒欄は一般読者向け生成規則の data-summary-point 4項目を使う。公開文は題材固有の答えから自然につなぎ、重複する要約を削る。専門語は初出で普通の日本語に直し、読者翻訳設計の全用語を回収する。**`,
    chatgpt_turn4_review: `同チャットでセルフレビュー → ${dir}/review_report.md に保存。日付数値整合 / 煽り断定 / 禁則語 / 線引き / 旧情報残存に加え、**(1)主題の説明が冒頭にある、(2)30秒欄4項目だけで理解できる、(3)関係がある人/薄い人が分かる、(4)読者翻訳設計の専門語が初出で説明される、(5)キャラが読者の疑問を代弁する、(6)噛み砕きが長文化していない、(7)スカウト元・コピー指示・自動公開・veto・内部用・生成prompt等が公開文に無い**ことを項目別に合否判定する。`,
    chatgpt_turn5_final: `レビュー反映の確定稿 → ${dir}/final_article.md に保存。レビューの一般読者向け7項目に1つでも不合格が残る場合は保存せず修正する。事実→一般向け説明の順序を守り、不明点は断定しない。`,
    chatgpt_turn6_slideplan: `slide_plan（本文スライド8枚 4:5 1280×1600 + サムネ16:9 体験図方針）→ ${dir}/slide_plan.md に保存。サムネは assets/characters/character-sheet.md の「体験図」3型から選ぶこと。**先頭付近に必ず \`## 演出ブロック\` を設け、\`衣装\`・\`小道具\`・\`ポーズ・動き\`・\`背景・状況\`・\`演出根拠\` の5欄を記事テーマから自動生成する。さらに \`スライド演出方針\` として、本文8枚で使う小道具・動き・背景（必要なら一貫したテーマ衣装）を記す。** サムネイル節には \`感情\`・\`行動\`・\`場面\`・\`手の動作\` を独立した必須欄として書く。感情は記事主題に対する驚き/困惑/発見/感心/呆れ/迷い/喜び等を具体化し、行動はスマホ/PCを使う、選択肢を見比べる、覗き込む、計算・メモをする等から記事固有のものを最低1つ指定する。背景・小物・キャラクターは同じ状況の中に置き、立つだけ・微笑むだけ・テキストパネル横の紹介役は禁止する。スマホ保持・単純な指さしは許容し、手の接写・細かな操作・複雑な指形は避ける。文字は顔・胴体・動作と干渉しない余白へ一枚絵として生成する。 同一性は「顔・体型・髪型・耳ビレ・首輪・アンテナ・ハート」の正本アンカーに限定して固定し、衣装・小道具・ポーズ・背景は演出ブロックに従い自由に変える。**衣装は記事テーマから必ず具体化し、標準衣装を許すのは中立解説系で標準にする理由を衣装欄へ明記した場合だけ。** サムネは標準衣装＋棒立ちを禁止し、記事テーマから連想される衣装・小道具・シチュエーションを最低1つ入れる。スライドも置物化を避け、比較なら2つを見比べる、検証なら道具で調べる等の動きを付ける。スライドで衣装を変える場合は8枚で一貫させる（露出過多・無関係なコスプレNG）。**日付・期日・変更日が主題に含まれる記事は、カレンダー・日めくり・スケジュール帳を主要モチーフにしない。日付ではなく「何がどう変わるか」を人物の行動と場面で演じ、日付は「8/26から」のような短い文字ラベルだけにする。消える・有料化・増量・発表待ち・条件変更等の例は発想の補助であり、同じ棚・箱・分岐路を使い回して新しい固定型にしてはならない。** slide_plan作成前に公開日順の直近10記事のthumbnailAltと利用可能なslide_planを確認し、同じ類型なら主要モチーフ・場所・人物の動きを変更する。演出ブロックへ \`日付型判定\`・\`変化の中身\`・\`主要モチーフ\`・\`日付ラベル\`・\`直近10記事類型チェック\` を記録する。例:
\`## 演出ブロック\`
\`- 衣装: 検証用の作業ベスト\`
\`- 小道具: 虫眼鏡、工具、対象機器\`
\`- ポーズ・動き: 手元を調べ、らぼまるがチェックする\`
\`- 背景・状況: 明るい検品机\`
\`- 演出根拠: 「実機検証」→点検作業を体験図にする\`
\`- 日付型判定: 非該当\`
\`- 変化の中身: 非該当\`
\`- 主要モチーフ: 対象機器を点検する作業台\`
\`- 日付ラベル: なし\`
\`- 直近10記事類型チェック: 点検作業台型は類似なし\`
\`- スライド演出方針: 衣装は一貫、小道具・ポーズ・背景は各purposeに合わせる\`
**漢字化け対策（docs/kanji_pitfalls.md）: スライドの帯・見出し・吹き出しの短い文言は、化けやすい漢字（目/未/末/微 等）を避け、ひらがな・言い換えを優先する（例「目的別」→「使い方で」）。特に1〜4文字のラベルは優先的にやさしい和語にする。** **X直接投稿を見据え、各スライドは「文字量を絞り・数字は正確に・単体で意味が通る」ことを意識（文字密度の高いスライドは X 選抜から外れ記事内専用になる）。**`,
    generate_images: NIGHT_ENVIRONMENT.codex.imageTransport === "codex_builtin_imagegen"
      ? `この親Codex自身のbuilt-in ImageGenを直接使う。imagegenスキルを読み、node scripts/automation/codex-image-stage.mjs --slug ${slug} --prompt-only --only <図ID> で図ごとの指示を取得する。各jobのpromptとreferenced_image_pathsを組でそのまま渡す。--prompt-onlyは読み取り専用。画像生成CLIや別のCodexを入れ子起動しない。assets/characters/himari-canonical.pngとlabomaru-canonical.pngを実見して参照し、本文slide01〜slide08と別thumbnailを各1枚生成する。画像内の日本語も一枚絵で生成し、文字の後乗せは禁止。既存の生成済み画像はハッシュ照合して維持し、未生成・要修正分だけを作る。PNGをD:/downloads/sumalabo-codex/${slug}/へ原本保全して保存する。実際の出力寸法を記録し、比率は引き伸ばさず後段のWebP変換で整える。logs/article/${slug}.codex-images.jsonへslug、transport=codex_builtin_imagegen、outputs（各id/path/width/height/sha256/bytes）、実際の生成元と時刻を記録する。使用量をツールが返さない場合は未取得理由を記し、数値を推測しない。--advance generate_imagesは全画像の実体とハッシュを再検査する。独立検品・身体構造・別セッション手クロップ検品は後段で必ず実行し、自己検品を独立合格扱いしない。直接ツールの実エラー時だけrecordFallbackで定義済み条件を記録し工房退避を試みる。過去の入れ子timeoutだけを理由に直接ImageGenを飛ばさない。`
      : `Codex execの退避条件をlogs/article/${slug}.image-fallback.jsonで確認し、正本2枚と演出ブロックを維持して未生成・要修正分だけを工房で生成する。衣装・小道具・ポーズ・背景の変化をキャラ不一致の理由にしない。実画像とハッシュをcodex-images.jsonへ記録してから--advance generate_imagesで続行する。`,
    factcheck_images: `logs/article/${slug}.codex-images.json に記録された画像を1枚ずつ Read し、slide_plan と突き合わせて数値・固有名詞・誤字・ブランド表記を検査。**キャラ破綻は認識アンカー（ひまり=金髪サイドテール・顔立ち・頭身／らぼまる=白い卵型ボディ・黄緑アンテナ1本・胸のハートボタン・青い首輪バンド・左右の青い耳ビレ）だけで判定**。耳ビレが正本より短い・丸い傾向は warning として監視し、別キャラ化していなければ pass のまま。服・小道具・ポーズ・背景の違いは破綻ではない。**演出ブロックと照合し、衣装・小道具・ポーズ・背景が記事テーマを体験として表しているかを warning 観察項目にする。弱くても公開停止はしないが改善点を記録する。** 結果を logs/article/${slug}.factcheck.json に保存:\n  { "pass": true|false, "regenerate": [{"which":"slide06","reason":"..."}], "slides": [{"src":"D:/downloads/xxx.png","name":"slide01-xxx.webp"}...], "thumbnail": {"src":"D:/downloads/yyy.png"}, "performanceFit": "themed" | "weak_warning" }\n--advance では不合格画像だけを画像ごとに初回とは別に最大3回修正し、各版を独立再検品する。3回後も不合格なら工房チャットへ退避する。演出が弱いだけなら warning とし、Hiroの実物レビューへ回す。pass 時は slides/thumbnail のマッピングが logs/article/${slug}.images.json にコピーされる。`,
    write_mdx: `final_article を MDX 化（frontmatter 12キー / lead-first / 禁則語なし）→ content/articles/${slug}.mdx。**docs/general_reader_explainer_policy.md を維持し、MDX化で専門語の初出説明や30秒欄4項目を削らない。editorial_selectionの『読者翻訳設計』は検査には使うが、公開MDXへ貼らない。スカウト元、コピー可能、生成・自動公開・veto・内部用prompt等の工程文言は一切出さない。** category は「${state.category?.name || "ニュースをかみくだく"}」。当サイトの実体験・検証を軸にした記事は「やってみた・検証」（hands-on）に分類する。前記事への内部リンクがテーマ上自然なら本文に入れる。**収益記事(モバイルバッテリー比較 /articles/power-bank-comparison/・USB-C充電器比較 /articles/usb-c-charger-comparison/・リコール確認 /articles/power-bank-recall-check/)への文脈リンクは、本文が実際にそのトピックに触れたときだけ自然な一文で1本まで（言及が無ければ入れない・宣伝臭NG）。記事末尾の関連ガイドカードは自動表示されるので本文の手動リンクは重複させない。定義: data/related-guides.json。**
  **publishAt は実公開見込み時刻を入れる（2026-07-14・一覧順ずれ防止）**: 固定の朝時刻（08:00 等）をデフォルトにしない。完走型なら「今」に近い時刻、後で公開予定なら公開予定時刻。未来にすると build から除外され、他記事より古いと一覧で最上位に来ない。**公開直前（Phase B deploy 前）に \`npm run normalize:publish-at -- --slug ${slug}\` を実行して実公開時刻へ自動補正し、その変更を build→commit に含めて deploy する。**
  **タイトルは「感情に刺す主タイトル＋やさしく整理するサブ」で組む（2026-07-14 バズ強化・第一候補）:**
  - 主タイトルは「読者への影響」を主語にした感情に刺す型を第一候補にする。型の例:「消える／変わる／損する＋あなた（のデータ／料金／使い方）」「まだ〇〇してるの?」「知らないと損する〇〇」。例:「Atlasは8月9日で終了へ」→「Atlasが8/9で消える。あなたのデータも」。
  - **ただし事実に反する煽りは禁止**。主タイトルの主張（消える・値上げ・終了・危険 等）と数字・固有名詞は、必ず final_article の facts で裏付けられていること（未確定を確定と言い切らない。gate の title-fact-backing 検査で弾かれる）。
  - サブタイトル（description 相当・本文リード）は従来どおり「何が変わって誰に関係あるかをやさしく整理」を維持する。主タイトルで刺し、サブと本文で落ち着かせる二段構え。
  - 「絶対」「100%」「必見」「全部〇〇化」等の断定・誇張、および既存の禁則語（普通の人 等）はタイトルにも入れない。
  **本文は v3 コンポーネントで組む（docs/article_components_v3.md 準拠・2026-07-08 有効化。お手本: content/articles/202607-claude-fable-5-free-extension-july13.mdx）:**
  - import 文を frontmatter 直後に置く（Summary30 / Callout / Chip / NumCards / Timeline / TimelineItem / CharacterBubble / Note など。使うものだけ。パスは ../../src/components/article/{Name}.astro）
  - 冒頭に <Summary30>（1記事1回）。本文完成稿の data-summary-point と data-reader-scope、題材固有の文言を保持する。一般読者向け生成規則の4項目をそろえる。
  - editorial_selection の facts / claims / uncertain を確度 Callout に 1:1 マッピング（kind="facts" / "claims" / "unc"。unc は「〜時点」を明記）
  - 経緯・締切・続報は <Timeline> + <TimelineItem date="...">（今後動く点は hot）
  - 単位の違う価格・日付・数量などを個別に示すときは <NumCards items={[{num,cap},...]}>（3枚組基本・事実確認済みの数字のみ）
  - ひまり・らぼまるの会話は <CharacterBubble speaker="himari|labo" mood="...">（himari: curious/aha/explain、labo: smile/point/worried。labo worried は unc ボックス併設が定型）
  - 確度ラベルを使う場合は <Chip kind="..."> を本文から独立した位置に置く（1段落2個まで）。**「確定・報道・未確定」はChipまたは見出しのラベルとしてのみ使用し、地の文に単独で書かない。Chipの直後へ引用や本文を続けず、句読点または改行で区切る。**軽い注記は <Note>
  - **図解スライド8枚（article-slide-section + slide-reading-note + ライトボックス）と「## 参考情報」（URL2件以上）は従来どおり併用**（v3 はこれらを置き換えない）。slide-reading-noteに『図のポイント（コピー可能）』等の制作ラベルは付けず、読者向け補足だけを書く。`,
  };
  if(isAiV2(state)){
    const contract=aiV2Prompt({slug:state.slug,theme:state.theme});
    for(const key of ['chatgpt_turn3_draft','chatgpt_turn5_final','write_mdx'])map[key]=contract+`\n対象工程：${key}。${dir}の一次調査資料と読者翻訳設計を維持し、この型で保存する。`;
    map.chatgpt_turn4_review=`${dir}/review_report.md にMarkdownのセルフレビューを保存する。docs/ai-article-template-v2.md §7の10チェックIDを一つずつpass/fail/理由付きnot_applicableで判定する。headline-answer-alignは数値だけでなく条件・意味の方向も確認。根拠URL、専門語の初出説明、製品・サービスの対象地域と条件も照合し、未修正のfailがあれば最終稿へ進まない。JSONモデルをレビュー本文の代わりに出力しない。`;
    map.chatgpt_turn6_slideplan=`${dir}/slide_plan.md を作る。本文図は0〜1枚とサムネ1枚。図が不要ならサムネのみ。見出しは ## thumbnail と任意の ## slide01 を使い、slide02以降は作らない。## 演出ブロック に衣装・小道具・ポーズ・背景・表情・演出根拠・日付型判定・主要モチーフ・直近10記事類型チェックを具体化する。サムネ節には感情・行動・場面・手の動作を独立して記し、キャラクター正本と文字の一枚絵生成を維持する。`;
  }
  map.chatgpt_turn6_slideplan += `\n**演出ブロックの追加必須欄**: \`手・小道具\` は「壊れにくい手を自然に描く」を既定にする。自然な構図を優先し、手を隠すことを既定にしない。開いた手・軽く添える手を優先し、手は小さめ・遠め、動作する手は片手だけ、もう片方は体側で自然に休ませる。物を強く握る、両手で別々の動作をする、指を複雑に組む・数える、手のクローズアップは避ける。小道具が不可欠な場合だけ片手で軽く持つ。手を消すためだけの後ろ手・机の陰・フレームアウトは使わない。テーマ衣装・小道具・姿勢・視線・背景を削らず、標準衣装・棒立ちへ退避しない。\`表情\` も記事の感情トーンから自動導出する。身体構造は、ひまり=腕/手/脚各2、らぼまる=腕・手・脚・足が左右各1つ（追加突起はアンテナ1本と左右の耳ビレのみ、腕は短く・太く・丸い）を前提にする。`;
  map.factcheck_images += `\n**身体構造は認識アンカーとは別の公開ブロック項目**: 手がある画像は手の本数と指を最初に確認し、形・比率・付け根も見る。ひまりは腕/手/脚各2、らぼまるは腕・手・脚・足が左右各1つで、追加突起はアンテナ1本と左右の耳ビレだけ。余分な手・腕、重複、顔の破綻、物体との融合、腕・脚の不自然な長さ/細さ、触手状・ホース状・急なS字、付け根や関節の破綻は needs_revision。日本語誤字・アンカー不一致と同様に、不合格の画像だけCodexで最大3回再生成し、各版を再検品する。`;
  if (!isAiV2(state)) {
    const visualGuidance = articleVisualGuidance(step.name);
    if (visualGuidance) map[step.name] += "\n" + visualGuidance;
    map.chatgpt_turn6_slideplan += "\n各本文図の節に `- 表示: 通常` または `- 表示: 比較表` の行を1つ置く。比較項目と値を行・列で読み取る表を画像に描く場合だけ「比較表」。対比イラスト、比較写真、手順図は「通常」。サムネイルにこの項目は不要。";
    map.write_mdx += "\nCLAUDE.mdの図解スライド規則に従う。通常の縦長図は対応するh2の下で <section class=\"article-slide-section\">。比較表を描いた画像のsectionだけに article-wide-block を追加する。slide_plan.mdの表示区分に合わせ、画像の実寸と読み取りの補足を記載する。";
  }
  map.chatgpt_turn4_review += "\nニュース欄は docs/sumalabo-editorial-identity.md「ニュース欄のGoogle検索判定」に従い、Pass 2 に newsCoverage（brief / analysis / test）と理由を記録する。独自の結論がある場合は根拠と、条件次第で判断が変わる具体例を示す。";
  map.write_mdx += "\nニュース欄は review_report.md と最終本文を照合し、通常の必須項目に加えて frontmatter に newsCoverage を記入する。docs/sumalabo-editorial-identity.md「ニュース欄のGoogle検索判定」に従い、analysis と test は本文から独自の結論を一文そのまま originalFinding に転記する。analysis は外部一次資料へのリンク、test は handsOnEvidence も必要。根拠不足や判断に迷う場合は brief。自動判定で allowGoogleIndex や guide を代用しない。";
  const label=isAiV2(state)&&step.name==='chatgpt_turn6_slideplan'?'Turn6: slide_plan（本文図0〜1枚とサムネ）':step.label;
  if (nightRefinement) {
    return map[step.name].replace(/^ChatGPT「すまラボ台本」プロジェクトで新規チャットを開き、|^同チャットで /, "");
  }
  return `\n=== NEXT ACTION [${step.name}] ${label} ===\n${map[step.name] || "(手順未定義)"}\n${common}`;
}

// ---------- advance/fail 時の付随処理 ----------
function onAdvance(state, stepName, resultPath) {
  if (stepName === "generate_images" && !STUB) {
    const checked = verifyGeneratedManifest({
      slug: state.slug,
      planPath: path.join(ROOT, "drafts", "refinement", state.slug, "slide_plan.md"),
      manifestFile: path.join(ROOT, "logs", "article", `${state.slug}.codex-images.json`),
    });
    if (!checked.ok) return checked;
    markGenerated(state.slug, checked.manifest.outputs);
    return { ok: true, data: { transport: checked.manifest.transport } };
  }
  if (CHATGPT_OUTPUTS[stepName]) {
    if (STUB && !resultPath) return { ok: true };
    if (!resultPath || !existsSync(resultPath)) return { ok: false, reason: "chatgpt_health_report_required" };
    let report;
    try { report = JSON.parse(readFileSync(resultPath, "utf8")); }
    catch (error) { return { ok: false, reason: `chatgpt_health_report_invalid:${error.message}` }; }
    if (report.step !== stepName) return { ok: false, reason: `chatgpt_health_step_mismatch:${report.step || "missing"}` };
    if (report.healthy !== true) {
      if (Number(report.attempt || 1) >= 2) return { ok: false, fatal: true, reason: `chatgpt_response_unhealthy_after_structured_retry:${(report.reasons || []).join(",")}` };
      return { ok: false, reason: `chatgpt_response_unhealthy_retry_required:${report.retryPromptPath || "retry_prompt_missing"}` };
    }
    const artifact = path.join(ROOT, "drafts", "refinement", state.slug, CHATGPT_OUTPUTS[stepName]);
    if (!existsSync(artifact)) return { ok: false, reason: `chatgpt_output_missing:${CHATGPT_OUTPUTS[stepName]}` };
    return { ok: true, data: { responseHealth: report.metrics || null, extractionSource: report.extraction?.source || null, responseAttempt: Number(report.attempt || 1) } };
  }
  if (stepName === "factcheck_images" && resultPath) {
    const fc = JSON.parse(readFileSync(resultPath, "utf-8"));
    if (!fc.pass) {
      const issueText = JSON.stringify(fc);
      const japaneseMismatch = /文字化け|誤字|脱字|表記|漢字|目.?自|未.?末|微.?徴|\$記号/i.test(issueText);
      const anchorMismatch = hasIdentityAnchorMismatch(issueText);
      const bodyStructureMismatch = /身体構造|四肢|手指|手の(?:左右|向き)|手が\d+本|腕が\d+本|余分な手|余分な腕|謎の手|重複.*(?:手|腕)|(?:手|腕).*重複|融合|触手|ホース状|にょき|S字|(?:腕|脚).*(?:長すぎ|細すぎ|不自然.*(?:長|細))|(?:付け根|関節).*(?:破綻|不自然)|不快.*シルエット|(?:同一キャラ|らぼまる|ひまり).*(?:複製|分身|2体|2人)/i.test(issueText);
      const findings = [...new Map((fc.regenerate || []).map(entry => [entry.which || entry.id, entry.reason])).entries()];
      if (findings.some(([id]) => id)) {
        const verified = verifyGeneratedManifest({
          slug: state.slug,
          planPath: path.join(ROOT, "drafts", "refinement", state.slug, "slide_plan.md"),
          manifestFile: path.join(ROOT, "logs", "article", `${state.slug}.codex-images.json`),
        });
        if (!verified.ok) return verified;
        const outputById = new Map(verified.manifest.outputs.map(output => [output.id, output]));
        const step = state.steps.factcheck_images;
        const previous = step.data || {};
        const requestsByImage = { ...previous.targetedRetryRequestsByImage };
        const targets = [];
        const corrections = [];
        for (const [id, reason] of findings) {
          const output = outputById.get(id);
          if (!output) return { ok: false, reason: `targeted_retry_unknown_image:${id || "missing"}` };
          // A recheck of the same source returns the outstanding request.
          // It does not consume another attempt until the replacement is present.
          const legacyCount = previous.builtinRetryTargets?.length
            ? Number(previous.builtinRetryTargets.includes(id))
            : previous.codexTargetedRetries || 0;
          const requests = requestsByImage[id] || Array(legacyCount).fill(null);
          if (requests.at(-1) !== output.sha256) {
            if (requests.length >= MAX_TARGETED_IMAGE_RETRIES) continue;
            requestsByImage[id] = [...requests, output.sha256];
          }
          const attempt = requestsByImage[id].length;
          targets.push(id);
          corrections.push(`${id}（${attempt}/${MAX_TARGETED_IMAGE_RETRIES}回目）: ${reason || "検品指摘を修正"}`);
        }
        if (!targets.length) {
          const fallbackManifest = recordFallback(state.slug, "targeted_retry_exhausted", { source: resultPath });
          return { ok: false, fallback: true, reason: "workshop_fallback_required:targeted_retry_exhausted", fallbackManifest };
        }
        const correction = corrections.join(" / ");
        const builtin = NIGHT_ENVIRONMENT.codex.imageTransport === "codex_builtin_imagegen" && !STUB;
        step.data = { ...previous, targetedRetryRequestsByImage: requestsByImage, lastRetryAt: new Date().toISOString() };
        if (builtin) step.data.builtinRetryTargets = targets;
        saveState(state);
        if (builtin) {
          return { ok: false, reason: `builtin_targeted_retry_required: 指定図だけ親CodexのImageGenで修正する。node scripts/automation/codex-image-stage.mjs --slug ${state.slug} --prompt-only --only <図ID> --correction "<指摘と直す構図>" で返るpromptとreferenced_image_pathsを組で渡す。実体・SHAを確認し独立再検品する。${correction}` };
        }
        const retry = spawnSync(process.execPath, [
          path.join(ROOT, "scripts", "automation", "codex-image-stage.mjs"),
          "--slug", state.slug,
          "--only", targets.join(","),
          "--correction", correction,
        ], { cwd: ROOT, stdio: "inherit", env: process.env });
        if (retry.status === 0) {
          return { ok: false, reason: "codex_targeted_retry_completed（独立した画像検品を再実行してから advance）" };
        }
        const fallbackManifest = recordFallback(state.slug, "cli_abnormal_exit", { source: resultPath });
        return { ok: false, fallback: true, reason: "workshop_fallback_required:cli_abnormal_exit", fallbackManifest };
      }
      if (japaneseMismatch || anchorMismatch || bodyStructureMismatch) {
        const condition = bodyStructureMismatch ? "targeted_retry_exhausted"
          : (anchorMismatch ? "character_anchor_mismatch" : "japanese_text_mismatch");
        const fallbackManifest = recordFallback(state.slug, condition, { source: resultPath });
        return { ok: false, fallback: true, reason: `workshop_fallback_required:${condition}`, fallbackManifest };
      }
      return { ok: false, reason: "factcheck_not_passed（regenerate を処理してから advance する）" };
    }
    // WebP 変換用マッピングへコピー
    const mapPath = path.join(ROOT, "logs", "article", `${state.slug}.images.json`);
    writeFileSync(mapPath, JSON.stringify({ slides: fc.slides, thumbnail: fc.thumbnail }, null, 2) + "\n", "utf-8");
    try {
      markInspection(state.slug, {
        pass: true,
        source: path.resolve(resultPath),
        regenerated: (fc.regenerated || []).length,
      });
    } catch (error) {
      // 工房fallbackなど外部Codexフォルダが存在しない経路は後片付け対象外。
      console.warn(`[orchestrator] image output inspection marker skipped: ${error.message || error}`);
    }
    return { ok: true, data: { factcheck: { pass: true, regenerated: (fc.regenerated || []).length } } };
  }
  if (stepName === "write_mdx") {
    const mdx = path.join(ROOT, "content", "articles", `${state.slug}.mdx`);
    if (!STUB && !existsSync(mdx)) return { ok: false, reason: "mdx_not_found" };
    let title = null;
    if (existsSync(mdx)) {
      const m = readFileSync(mdx, "utf-8").match(/^title:\s*"([^"]+)"/m);
      title = m ? m[1] : null;
    }
    return { ok: true, data: { title } };
  }
  return { ok: true };
}

// ---------- メインループ ----------
async function halt(state, step, reason) {
  state.halted = true;
  state.haltReason = `${step.name}: ${reason}`;
  saveState(state);
  console.error(`\n[orchestrator] STOP: ${step.name} が ${MAX_ATTEMPTS} 回失敗しました (${reason})。state を保存して停止します。`);
  await notifyAutonomyEvent({ slug: state.slug, status: "orchestrator_blocked", title: `[autonomy] Phase A停止: ${state.slug} @${step.name} (${reason})` }).catch(() => {});
  process.exitCode = 20;
}

async function main() {
  const argv = process.argv.slice(2);
  const args = { theme: null, slug: null, templateVersion: null, advance: null, fail: null, reason: null, result: null, status: false, refinementOnly: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--theme") args.theme = argv[++i];
    else if (a === "--slug") args.slug = argv[++i];
    else if (a === "--template-version") args.templateVersion = argv[++i];
    else if (a === "--advance") args.advance = argv[++i];
    else if (a === "--fail") args.fail = argv[++i];
    else if (a === "--reason") args.reason = argv[++i];
    else if (a === "--result") args.result = argv[++i];
    else if (a === "--status") args.status = true;
    else if (a === "--refinement-only") args.refinementOnly = true;
  }
  if (!args.slug) {
    console.error('usage: --theme "..." --slug <slug> | --slug <slug> [--status|--advance <step>|--fail <step> --reason "..."]');
    process.exitCode = 2;
    return;
  }

  let state = loadState(args.slug);
  if (!state) {
    if (!args.theme) {
      console.error("新規記事には --theme が必要です。");
      process.exitCode = 2;
      return;
    }
    state = newState({ slug: args.slug, theme: args.theme, templateVersion: args.templateVersion });
    saveState(state);
  }

  if (args.status) {
    console.log(JSON.stringify({ slug: state.slug, theme: state.theme, halted: state.halted || false, steps: Object.fromEntries(Object.entries(state.steps).map(([k, v]) => [k, v.status])) }, null, 2));
    return;
  }

  if (args.fail) {
    const st = state.steps[args.fail];
    if (!st) { console.error(`unknown step: ${args.fail}`); process.exitCode = 2; return; }
    st.attempts++;
    st.lastError = args.reason || "unspecified";
    const stepDef = STEPS.find((s) => s.name === args.fail);
    if (st.attempts >= MAX_ATTEMPTS) return halt(state, stepDef, st.lastError);
    saveState(state);
    console.log(`[orchestrator] ${args.fail} failed (attempt ${st.attempts}/${MAX_ATTEMPTS})。再試行してください。`);
    console.log(assistedInstruction(state, stepDef));
    process.exitCode = 10;
    return;
  }

  if (args.advance) {
    const st = state.steps[args.advance];
    if (!st) { console.error(`unknown step: ${args.advance}`); process.exitCode = 2; return; }
    const r = onAdvance(state, args.advance, args.result);
    if (!r.ok) {
      if (r.fatal) {
        st.attempts = MAX_ATTEMPTS;
        st.lastError = r.reason;
        return halt(state, STEPS.find((s) => s.name === args.advance), r.reason);
      }
      if (r.fallback) {
        state.steps[args.advance].data = {
          ...(state.steps[args.advance].data || {}),
          transport: "workshop_chat",
          fallbackManifest: r.fallbackManifest || `logs/article/${state.slug}.image-fallback.json`,
        };
        saveState(state);
        console.error(`[orchestrator] ${r.reason}`);
        console.log(assistedInstruction(state, STEPS.find((s) => s.name === args.advance)));
        process.exitCode = 10;
        return;
      }
      console.error(`[orchestrator] advance 拒否: ${r.reason}`);
      process.exitCode = 1;
      return;
    }
    st.status = "done";
    st.doneAt = new Date().toISOString();
    if (r.data) st.data = { ...(st.data || {}), ...r.data };
    state.halted = false;
    saveState(state);
    console.log(`[orchestrator] ${args.advance} done。続行します...`);
  }

  if (state.halted) {
    console.error(`[orchestrator] halted: ${state.haltReason}。--advance か --fail で状態を更新してください。`);
    process.exitCode = 20;
    return;
  }

  // script ステップを連続実行し、assisted に当たったら指示を出して停止
  for (;;) {
    const step = currentStep(state);
    if (args.refinementOnly && step?.name === "save_drafts") return;
    if (!step) {
      console.log(`\n=== PHASE A COMPLETE: ${state.slug} ===`);
      console.log(isAiV2(state)&&!aiPolicy.firstPublicationApproval ? "AI記事v2の初回プレビューまで完了。公開承認が空のため、外側Phase Bでマージ前に保留します。未公開を夜間runの成功とは記録しません。" : "立ち会い・夜間共通: 機械検品合格後は人の応答を待たず公開へ進みます。画像は公開後に事後確認し、問題時は再生成→差し替え→キャッシュパージで即時修正します。");

      return;
    }
    if (step.type === "assisted") {
      console.log(assistedInstruction(state, step));
      process.exitCode = 10;
      return;
    }
    const impl = scriptSteps[step.name];
    const r = await impl(state);
    if (!r.ok) {
      if (r.fallback) {
        state.steps[step.name].data = { ...(state.steps[step.name].data || {}), ...(r.data || {}) };
        saveState(state);
        console.log(assistedInstruction(state, step));
        process.exitCode = 10;
        return;
      }
      const st = state.steps[step.name];
      st.attempts++;
      st.lastError = r.reason;
      if (st.attempts >= MAX_ATTEMPTS) return halt(state, step, r.reason);
      saveState(state);
      console.error(`[orchestrator] ${step.name} failed (attempt ${st.attempts}/${MAX_ATTEMPTS}): ${r.reason}。同コマンドで再試行できます。`);
      process.exitCode = 1;
      return;
    }
    state.steps[step.name].status = "done";
    state.steps[step.name].doneAt = new Date().toISOString();
    if (r.data) state.steps[step.name].data = r.data;
    saveState(state);
    console.log(`[orchestrator] ${step.name} ✓`);
  }
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isDirectRun) {
  main().catch((err) => {
    console.error("[orchestrator fatal]", err && err.stack ? err.stack : err);
    process.exitCode = 1;
  });
}
