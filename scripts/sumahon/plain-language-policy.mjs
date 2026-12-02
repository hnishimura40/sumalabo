import {validateAiV2Mdx} from '../automation/ai-v2-checks.mjs';
import {validateComparisonRenewal} from '../automation/comparison-renewal-checks.mjs';
const SUMMARY_LABELS = ["これは何？", "何があった？", "誰に関係ある？", "結局どうなの？"];
const SUMMARY_POINTS = ["subject", "context", "audience", "answer"];
// 記事キットの SummaryPoints（src/components/article/kit/）は4つの問いを属性で受け取る（2026-12-02）
const KIT_SUMMARY_PROPS = ["what", "happened", "who", "verdict"];

function issue(code, severity, message) {
  return { code, severity, message };
}

function stripNonPublicMaterial(source = "") {
  if(/export const aiV2 =/.test(source)){const result=validateAiV2Mdx(source);if(result.rendered)source=result.rendered;}
  return String(source)
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/^import\s+.+;\s*$/gm, "")
    .replace(/^##\s*参考情報\s*$[\s\S]*$/m, "");
}

export function visibleArticleText(source = "") {
  return stripNonPublicMaterial(source)
    .replace(/<[^>]+>/g, " ")
    .replace(/\[[^\]]+\]\([^\)]+\)/g, (match) => match.replace(/\]\([\s\S]*/, ""))
    .replace(/[*_`#>|{}[\]]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function markedText(source, tag, attribute) {
  const elements = new RegExp(`<${tag}\\b([^>]*)>([\\s\\S]*?)<\\/${tag}>`, "gi");
  const marker = new RegExp(`(?:^|\\s)${attribute}=(?:"([^"]+)"|'([^']+)')`, "i");
  const values = new Map();
  for (const [, attributes, body] of source.matchAll(elements)) {
    const match = attributes.match(marker);
    const text = visibleArticleText(body.replace(/^\s*<strong>[^<]*<\/strong>/i, ""));
    if (match && /[\p{L}\p{N}]/u.test(text)) values.set(match[1] ?? match[2], text);
  }
  return values;
}

// 単語単体ではなく、編集工程でしか成立しない複合表現を検出する。
// 「プロンプトの記事」「拒否権(veto)のニュース」など正当な題材は通す。
const INTERNAL_RESIDUE_RULES = [
  { code: "internal_copy_label", re: /図のポイント\s*[（(]コピー可能[）)]|コピー可能な図のポイント/u, label: "図解制作向けのコピー指示" },
  { code: "internal_scout_source", re: /スカウト元(?:の記事|の見出し|の情報|は|から)/u, label: "内部のスカウト元表現" },
  { code: "internal_autopublish_control", re: /自動公開(?:を|の)(?:止める|停止|再開|許可|禁止)/u, label: "自動公開の操作指示" },
  { code: "internal_veto_control", re: /(?:公開|記事|編集|承認).{0,16}(?:veto|VETO)|(?:veto|VETO).{0,16}(?:ボタン|停止|公開)/u, label: "編集用veto操作" },
  { code: "internal_only_label", re: /内部用(?:メモ|指示|データ|文章|プロンプト|prompt)?/iu, label: "内部用ラベル" },
  { code: "internal_prompt_instruction", re: /(?:system\s*prompt|システムプロンプト|プロンプト|prompt).{0,28}(?:貼り付け|保存|出力|実行|編集者|システム用)|(?:以下|この文章).{0,20}(?:プロンプト|prompt).{0,20}(?:貼り付け|入力)/iu, label: "生成工程のプロンプト指示" },
];

export function scanInternalResidue(source = "") {
  const publicMaterial = stripNonPublicMaterial(source);
  const findings = [];
  for (const rule of INTERNAL_RESIDUE_RULES) {
    const match = publicMaterial.match(rule.re);
    if (match) findings.push({ code: rule.code, label: rule.label, match: match[0].slice(0, 100) });
  }
  return findings;
}

export function parseReaderTranslationPlan(source = "") {
  const section = String(source).match(/^##\s*読者翻訳設計\s*$([\s\S]*?)(?=^##\s+|(?![\s\S]))/m)?.[1] || "";
  const terms = [];
  for (const line of section.split(/\r?\n/)) {
    const match = line.match(/^\s*-\s*(?:専門用語\s*:\s*)?[`「『]?([^`「『」』:：→]{1,48})[`」』]?\s*(?:→|=>|：|:)\s*(.{4,160})$/u);
    if (!match) continue;
    const term = match[1].trim();
    if (/^(?:主題の一言説明|関係がある人|あまり関係がない人|ほぼ関係ない人|事実から言えること|事実から言えないこと)$/u.test(term)) continue;
    terms.push({ term, explanation: match[2].trim() });
  }
  return { hasSection: Boolean(section), terms };
}

function findFirstUse(publicMaterial, term) {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const termPattern = /^[A-Za-z0-9 _+.-]+$/u.test(term)
    ? `(?<![A-Za-z0-9])${escaped}(?![A-Za-z0-9])`
    : escaped;
  const match = new RegExp(termPattern, "iu").exec(publicMaterial);
  return match && { match, termPattern };
}

function firstUseExplained(publicMaterial, firstUse) {
  if (!firstUse) return false;
  const { match, termPattern } = firstUse;
  const around = publicMaterial.slice(Math.max(0, match.index - 30), match.index + match[0].length + 130);
  const plainNouns = "仕組み|ソフト|道具|機能|サービス|制度|技術|作業場|呼び名|こと|無料版|種類|設計方式|設定画面|作り方|考え方";
  const explainedAfter = new RegExp(`[（(][^）)\\n]{3,90}[）)]|(?:とは|というのは|は、|は「|ここでいう|つまり|ざっくり言えば|普通の言葉でいうと).{2,100}(?:${plainNouns})`, "u").test(around);
  const explanationBefore = new RegExp(`(?:${plainNouns})[^。！？\\n]{0,45}[（(]?(?:\\*\\*)?${termPattern}(?:\\*\\*)?[）)]?`, "iu").test(around);
  // Also recognize definitions attached to the term in ordinary prose.
  // Bound these checks to the first use and its own sentence.
  const before = publicMaterial.slice(Math.max(0, match.index - 120), match.index)
    .split(/[。！？\n<>]/u).at(-1).replace(/\*\*/g, "").trimEnd();
  const after = publicMaterial.slice(match.index + match[0].length, match.index + match[0].length + 120)
    .split(/[。！？\n<>]/u, 1)[0].replace(/\*\*/g, "").trimStart();
  const descriptionAfter = /^(?:とは|は)[、,]?.{4,90}(?:部分|場所|範囲|契約|割合|手順|段階|役割|方法)(?:の一つ)?(?:です(?:[、,]|$)|[、,]|$)/u.test(after);
  const namedDescription = /^(?:[」』])?と(?:呼(?:ぶ|び)|して|定義する|い(?:う|います))/u.test(after)
    && /(?:割合|範囲|契約|(?:する|進める)(?:部分|AI|仕組み))を[、,]?\s*[「『]?$/u.test(before);
  const actionBefore = /(?:[^、,「『]{2,45}を[^、,「『]{0,32}(?:突き合わせる|数え上げる|読み取る|置いておく)|数えて合計を出す)\s*$/u.test(before);
  const accessExplanationBefore = /(?:プレビュー|ベータ(?:版)?|先行提供)$/u.test(match[0])
    && /(?:正式(?:な)?(?:提供|公開|リリース)|審査|招待|承認|選ばれた).{0,65}(?:試せる|使える|利用できる|参加できる)\s*$/u.test(before);
  return explainedAfter || explanationBefore || descriptionAfter || namedDescription || actionBefore || accessExplanationBefore;
}

export function validatePlannedTermExplanations(article, planSource) {
  const plan = parseReaderTranslationPlan(planSource);
  const issues = [];
  if (!plan.hasSection) {
    issues.push(issue("reader_translation_plan_missing", "major", "Editorial Selectionに『読者翻訳設計』がありません。主題・関係者・専門語の言い換えを先に設計してください。"));
    return { plan, issues };
  }
  if (plan.terms.length === 0) {
    issues.push(issue("reader_translation_terms_missing", "major", "読者翻訳設計に専門用語→普通の日本語の対応がありません。専門語が無い場合も『専門用語なし』と明記してください。"));
    return { plan, issues };
  }
  if (plan.terms.length === 1 && /^(?:なし|専門用語なし)$/u.test(plan.terms[0].term)) return { plan, issues };
  const publicMaterial = stripNonPublicMaterial(article);
  for (const { term } of plan.terms) {
    const firstUse = findFirstUse(publicMaterial, term);
    if (firstUseExplained(publicMaterial, firstUse)) continue;
    const index = firstUse?.match.index;
    const lineStart = index > 0 ? publicMaterial.lastIndexOf("\n", index - 1) + 1 : 0;
    const line = index === undefined ? null : publicMaterial.slice(lineStart).split(/\r?\n/, 1)[0];
    issues.push({
      ...issue("jargon_first_use_unexplained", "major", `専門用語「${term}」が、本文の初出付近で普通の日本語に説明されていません。`),
      term, line,
    });
  }
  return { plan, issues };
}

export function validatePlainLanguageArticle(source = "", { requireNewsStructure = true } = {}) {
  const issues = [];
  const aiV2=/export const aiV2 =|<AiArticleV2\b/.test(source);
  if(aiV2){const check=validateAiV2Mdx(source);issues.push(...check.issues);if(check.rendered)source=check.rendered;}
  const publicMaterial = stripNonPublicMaterial(source);
  const visible = visibleArticleText(publicMaterial);
  const summary = publicMaterial.match(/<Summary30\b[^>]*>([\s\S]*?)<\/Summary30>/i)?.[1]
    || publicMaterial.match(/^##\s*30秒[^\n]*\n([\s\S]*?)(?=^##\s+|(?![\s\S]))/m)?.[1]
    || "";
  const usesMarkedSummary = /\bdata-summary-point\s*=/u.test(summary);
  const early = visible.slice(0, 1500);
  const audience = markedText(publicMaterial, "p", "data-reader-scope");
  const hasScope = (key) => audience.has(key) && early.includes(audience.get(key));
  const hasMarkedAudience = hasScope("relevant") && hasScope("unaffected");

  for (const finding of scanInternalResidue(source)) {
    issues.push(issue(finding.code, "major", `公開本文に${finding.label}が残っています: ${finding.match}`));
  }

  const comparisonV2=/data-renewal-kind="comparison:[^"]+"/.test(publicMaterial);
  if(comparisonV2)issues.push(...validateComparisonRenewal(publicMaterial).issues);
  if (requireNewsStructure && !comparisonV2 && !aiV2 && !/data-renewal-kind="ai"/.test(publicMaterial)) {
    if (!summary) {
      issues.push(issue("summary30_missing", "major", "30秒サマリー（Summary30）がありません。"));
    } else {
      const points = usesMarkedSummary ? markedText(summary, "li", "data-summary-point") : null;
      const kitPoints = summary.match(/<SummaryPoints\b[\s\S]*?\/>/u)?.[0] || null;
      const missing = SUMMARY_LABELS.filter((label, index) =>
        kitPoints ? !new RegExp(`(?:^|\\s)${KIT_SUMMARY_PROPS[index]}="[^"]{2,}"`, "u").test(kitPoints)
          : points ? !points.has(SUMMARY_POINTS[index]) : !summary.includes(label));
      if (missing.length) issues.push(issue("summary30_fields_missing", "major", `30秒サマリーの項目が不足しています: ${missing.join(" / ")}`));
    }

    const hasWhatIs = /(?:そもそも.{0,40}(?:とは|って何)|これは何[？?]?|^|。)(?:[^。]{0,90})(?:とは|というのは|は、)(?:[^。]{2,100})(?:サービス|制度|技術|ソフト|道具|製品|機能|仕組み|開発環境|こと)/u.test(early)
      || /^##\s*(?:そもそも|これは何)/m.test(publicMaterial);
    // Also accept an introductory description before the quoted name. A
    // category or adjective alone (e.g. 新機能「X」) explains no purpose.
    const lead = visibleArticleText(publicMaterial.split(/<Summary30\b|^##\s/m, 1)[0].replace(/^#\s+.+$/gm, "")).slice(0, 1500);
    const describesNamedSubject = /[^。！？「」『』]{2,70}を[^。！？「」『』]{0,32}(?:する|できる|探す|調べる|読み取る|見つける|守る|作る|減らす|まとめる)(?:ための)?(?:サービス|制度|技術|ソフト|道具|製品|機能|仕組み|開発環境)\s*[「『][^」』。]{2,60}[」』]/u.test(lead);
    if (!hasWhatIs && !describesNamedSubject) {
      issues.push(issue("subject_definition_missing", "major", "冒頭で主題が何をするものか説明してください。「Xとは、…を調べる仕組みです」「…を調べる仕組み『X』」のように書けます。"));
    }

    if (!hasScope("relevant") && !/(?:関係がある人|こんな人に関係)/u.test(publicMaterial)) {
      issues.push(issue("relevant_people_missing", "major", "記事前半に『関係がある人』がありません。"));
    }
    if (!hasScope("unaffected") && !/(?:あまり関係がない人|ほぼ関係ない人|急いで気にしなくてよい人|今は関係が薄い人)/u.test(publicMaterial)) {
      issues.push(issue("non_relevant_people_missing", "major", "記事前半に『あまり関係がない人』がありません。"));
    }
  }

  const sentenceMaterial = publicMaterial
    .replace(/<[^>]+>/g, " ")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^[-*+]\s+/gm, "")
    .replace(/\[[^\]]+\]\([^\)]+\)/g, (match) => match.replace(/\]\([\s\S]*/, ""));
  const sentences = sentenceMaterial.split(/[。！？!?\r\n]+/u).map((value) => value.replace(/[*_`>|{}[\]]/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean);
  const longest = sentences.reduce((max, sentence) => Math.max(max, sentence.length), 0);
  const average = sentences.length ? Math.round(sentences.reduce((sum, sentence) => sum + sentence.length, 0) / sentences.length) : 0;
  if (longest > 150 || average > 78) {
    issues.push(issue("plain_language_sentence_density", "warning", `一文が長く、噛み砕きが説明の長文化になっている可能性があります（最長${longest}字・平均${average}字）。`));
  }

  const bubbles = [...publicMaterial.matchAll(/<CharacterBubble\b[^>]*>([\s\S]*?)<\/CharacterBubble>/gi)].map((match) => visibleArticleText(match[1]));
  if (bubbles.length && !bubbles.some((text) => /[？?]|つまり|ということ|のこと|自分|私|便利|関係/u.test(text))) {
    issues.push(issue("character_reader_role_missing", "warning", "キャラクター会話が読者の疑問・専門語の意味・利便性・自分との関係を代弁していません。"));
  }

  return {
    ok: !issues.some((item) => item.severity === "major"),
    issues,
    summaryLabels: SUMMARY_LABELS,
    usesMarkedSummary,
    hasMarkedAudience,
    metrics: { visibleCharacters: visible.length, sentenceCount: sentences.length, longestSentence: longest, averageSentence: average },
  };
}
