import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';

const origin = 'https://sumalabo.com';
const articleSlugs = [
  'mnp-smartphone-price-comparison',
  'iphone-18-pro-return-price-watch',
  'mobile-plan-cost-comparison',
  'ai-work-productivity-experience-2026',
  'ai-youtube-video-creation-guide-2026',
  'power-bank-comparison',
  'usb-c-charger-comparison',
  'power-bank-recall-check',
  'ai-agent-guide',
  'iphone-vs-android',
  '202611-wifi-router-comparison',
  // 速報記事のうち、Google インデックスを許可している記事。
  '202607-chatgpt-outage-july-recurring',
  '202607-claude-opus-5-everyday-value',
  '202607-gemini-spark-pro-us-japan-ultra',
  '202607-google-july-30-terms-media-settings',
  '202607-school-ai-class-proposal-explained',
  '202607-vivant-ai-hayato-reality-check',
  '202611-automattic-spacefast-chatgpt-claude',
  'ai-model-benchmark-cost-guide-2026',
  'company-ai-copilot-gemini-work-tips',
  'foldable-smartphone-iphone-guide',
  'moonix-ai-smart-glasses',
  'what-is-ai-smartphone',
];
export const indexPaths = [
  '/', '/articles/', '/about/',
  '/ai/', '/ai/benchmarks/', '/ai/tests/', '/ai/chat/', '/ai/research/',
  '/ai/agents/', '/ai/companions/', '/ai/coding/', '/ai/images/', '/ai/video/',
  '/ai/music/', '/ai/voice/', '/ai/local/', '/ai/workflow/', '/ai/models/',
  ...articleSlugs.map((slug) => '/articles/' + slug + '/'),
];
const targetKey = [...indexPaths].sort().join('\n');
const dayMs = 86_400_000;
const statePath = process.env.SUMALABO_INDEX_STATE_PATH ||
  join(homedir(), '.sumalabo', 'state', 'google-index-coverage.json');

function weekStartJst(at) {
  const jst = new Date(at.getTime() + 9 * 3600_000);
  const monday = Date.UTC(jst.getUTCFullYear(), jst.getUTCMonth(),
    jst.getUTCDate() - (jst.getUTCDay() + 6) % 7);
  return new Date(monday).toISOString().slice(0, 10);
}

async function readState(path) {
  try {
    return JSON.parse(await readFile(path, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return {};
    throw error;
  }
}

export async function updateIndexCoverage(inspect, { now = new Date(), path = statePath } = {}) {
  const week = weekStartJst(now);
  const state = await readState(path);
  const cached = state.current;
  if (cached?.week === week && cached.targetKey === targetKey && cached.summary.unknown === 0) {
    return cached.summary;
  }
  if (!inspect) return cached?.summary ?? null;

  const previous = cached?.week === week ? state.previous : cached;
  if (!Number.isFinite(Date.parse(week))) throw new Error('Invalid inspection date');
  const counts = { indexed: 0, unknown: 0 };
  let firstError;
  for (const target of indexPaths) {
    try {
      const status = await inspect(origin + target);
      if (status === 'PASS') counts.indexed++;
      else if (!['NEUTRAL', 'FAIL', 'SOFT_FAIL'].includes(status)) counts.unknown++;
    } catch (error) {
      firstError ??= error;
      counts.unknown++;
    }
  }
  if (counts.unknown === indexPaths.length && firstError) throw firstError;

  const comparable = previous?.targetKey === targetKey &&
    Date.parse(week) - Date.parse(previous.week) === 7 * dayMs &&
    previous.summary.unknown === 0 && counts.unknown === 0;
  const summary = {
    ...counts,
    total: indexPaths.length,
    checkedAt: now.toISOString(),
    previousDelta: comparable ? counts.indexed - previous.summary.indexed : null,
  };
  await mkdir(dirname(path), { recursive: true });
  const temporary = path + '.' + process.pid + '.tmp';
  await writeFile(temporary, JSON.stringify({ current: { week, targetKey, summary }, previous }) + '\n');
  await rename(temporary, path);
  return summary;
}
