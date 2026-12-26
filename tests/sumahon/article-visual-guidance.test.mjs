import test from "node:test";
import assert from "node:assert/strict";
import { assistedInstruction, newState } from "../../scripts/automation/phase-a-orchestrator.mjs";
import { aiPolicy, aiV2Prompt } from "../../scripts/automation/ai-article-v2.mjs";
import { generateArticlePrompt } from "../../scripts/sumahon/generate-article-prompt.mjs";

const steps = ["chatgpt_turn3_draft", "chatgpt_turn4_review", "chatgpt_turn5_final", "chatgpt_turn6_slideplan", "write_mdx"];
const state = newState({ slug: "202612-plan", theme: "携帯の新料金" });
const instruction = (name, nightRefinement = false) => assistedInstruction(state, { name }, { nightRefinement });

function checkPolicy(text) {
  assert.match(text, /新規・改訂/);
  assert.match(text, /同じ条件・単位.*ゼロ起点の棒グラフ.*イラスト付き手順.*分岐図.*年表/);
  assert.match(text, /未確認をゼロ扱いしない/);
  assert.match(text, /既存の図.*優先.*繰り返さない.*結論.*出典.*例外/);
  assert.match(text, /短いニュース.*追加の図を強制しない/);
  assert.match(text, /編集指示.*公開文に出さない/);
}

test("手動と夜間で初稿から組版まで同じ図解方針を使い、組版だけが部品の手引きを参照する", () => {
  for (const night of [false, true]) {
    for (const step of steps) {
      const text = instruction(step, night);
      checkPolicy(text);
      assert.equal(text.includes("docs/article-visuals.md"), step === "write_mdx");
    }
    assert.match(instruction("chatgpt_turn4_review", night), /Pass 2 .*図との重複/);
    assert.match(instruction("chatgpt_turn6_slideplan", night), /本文スライド8枚 4:5 1280×1600/);
    assert.match(instruction("write_mdx", night), /ComparisonBars.*IllustratedSteps.*DecisionFlow.*Timeline/);
    assert.match(instruction("write_mdx", night), /article-slide-section.*slide-reading-note/);
    for (const step of ["chatgpt_turn1_research", "generate_images", "factcheck_images"]) {
      assert.doesNotMatch(instruction(step, night), /ゼロ起点の棒グラフ/);
    }
  }
});

test("旧キューのニュース、比較、基礎解説では理解メモの有無にかかわらず図解方針を伝える", () => {
  for (const variant of ["news", "comparison", "foundation"]) {
    const text = generateArticlePrompt({
      articleBrief: { slug: "sample-" + variant, articleType: variant === "news" ? "news" : "foundation" },
      thumbnailBrief: { headlineIdeas: [], sublineIdeas: [] },
      config: { chatgptTargets: {}, paths: {} },
      understanding: variant === "news" ? {} : undefined,
    });
    assert.ok(text.includes("記事タイプ **" + variant));
    checkPolicy(text);
    assert.match(text, /図案はブログ化用資料に/);
    assert.doesNotMatch(text, /docs\/article-visuals\.md|ここに fig が入る前提/);
  }
});

test("AI専用テンプレートの入力と図0〜1枚の契約を保つ", () => {
  // このテストプロセス内だけで専用経路を検証。設定ファイルには書き込まない。
  const enabled = aiPolicy.enabled;
  try {
    aiPolicy.enabled = true;
    const articleBrief = { slug: "sample-model", templateVersion: "ai-v2", theme: "生成AI" };
    const dedicated = newState(articleBrief);
    for (const step of steps) {
      const text = assistedInstruction(dedicated, { name: step }, { nightRefinement: true });
      assert.doesNotMatch(text, /ゼロ起点の棒グラフ|docs\/article-visuals\.md/);
      if (step === "chatgpt_turn6_slideplan") assert.match(text, /本文図は0〜1枚/);
    }
    assert.equal(generateArticlePrompt({ articleBrief }), aiV2Prompt(articleBrief));
  } finally {
    aiPolicy.enabled = enabled;
  }
});
