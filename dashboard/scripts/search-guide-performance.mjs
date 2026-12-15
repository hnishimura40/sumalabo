import { mkdir, rename, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { focusSlugs } from './search-index-coverage.mjs';

const urls = focusSlugs.map(slug => 'https://sumalabo.com/articles/' + slug + '/');
const localReport = join(homedir(), '.sumalabo', 'state', 'search-guide-performance.json');
const day = 86400000;

export function periods(now) {
  // Search Console dates use Pacific time. Skip the three most recent dates.
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Los_Angeles' }).format(now);
  const ago = n => new Date(Date.parse(today) - n * day).toISOString().slice(0, 10);
  return { startDate: ago(58), midpoint: ago(30), endDate: ago(3) };
}

export async function measureGuides(query, { now = new Date(), path = localReport } = {}) {
  const range = periods(now);
  const { startDate, midpoint, endDate } = range;
  const limit = 25000;
  const { rows = [] } = await query({
    type: 'web', dataState: 'final', startDate, endDate,
    dimensions: ['date', 'page'], rowLimit: limit,
    dimensionFilterGroups: [{ filters: [{
      dimension: 'page', operator: 'includingRegex',
      expression: '^https://sumalabo[.]com/articles/(' + focusSlugs.join('|') + ')/$',
    }] }],
  });
  if (rows.length >= limit) throw new Error('incomplete article metrics');
  const blank = () => ({ impressions: 0, clicks: 0, days: 0 });
  const articles = new Map(urls.map(url => [url, { previous: blank(), current: blank() }]));
  for (const { keys: [date, url], impressions, clicks } of rows) {
    if (!articles.has(url) || date < startDate || date > endDate) continue;
    const period = articles.get(url)[date < midpoint ? 'previous' : 'current'];
    period.impressions += impressions;
    period.clicks += clicks;
    if (impressions > 0) period.days++;
  }
  const summary = { ...range, total: articles.size };
  for (const key of ['previous', 'current']) {
    const counts = { visible: 0, impressions: 0, clicks: 0 };
    for (const item of articles.values()) {
      const period = item[key];
      if (period.days) counts.visible++;
      counts.clicks += period.clicks;
      counts.impressions += period.impressions;
    }
    summary[key] = counts;
  }
  // URL単位の結果はローカルだけに置く。
  await mkdir(dirname(path), { recursive: true });
  const temp = path + '.' + process.pid + '.tmp';
  await writeFile(temp, JSON.stringify({ summary, articles: Object.fromEntries(articles) }, null, 2) + '\n');
  await rename(temp, path);
  return summary;
}
