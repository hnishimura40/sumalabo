import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { focusSlugs, indexPaths, updateIndexCoverage } from './search-index-coverage.mjs';
import { measureGuides, periods } from './search-guide-performance.mjs';

test('28-day windows use Pacific dates, including across daylight saving time', () => {
  assert.deepEqual(periods(new Date('2026-12-14T02:00:00Z')), {
    startDate: '2026-10-16', midpoint: '2026-11-13', endDate: '2026-12-10',
  });
  assert.equal(indexPaths.length, new Set(indexPaths).size);
  for (const slug of focusSlugs) assert.ok(indexPaths.includes('/articles/' + slug + '/'));
});

test('counts days per page, keeps details private and preserves them on failure', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'guide-report-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const path = join(dir, 'report.json');
  const now = new Date('2026-12-14T02:00:00Z');
  const url = 'https://sumalabo.com/articles/' + focusSlugs[0] + '/';
  const response = await measureGuides(async body => {
    assert.equal(body.dataState, 'final');
    assert.ok(new RegExp(body.dimensionFilterGroups[0].filters[0].expression).test(url));
    return { rows: [
      { keys: ['2026-11-12', url], impressions: 3, clicks: 0 },
      { keys: ['2026-11-13', url], impressions: 2, clicks: 1 },
      { keys: ['2026-12-10', url], impressions: 7, clicks: 0 },
      { keys: ['2026-12-10', 'https://example.com/'], impressions: 10, clicks: 1 },
    ] };
  }, { path, now });
  assert.deepEqual(response.current, { visible: 1, impressions: 9, clicks: 1 });
  assert.deepEqual(response.previous, { visible: 1, impressions: 3, clicks: 0 });
  assert.ok(!JSON.stringify(response).includes(url));
  const saved = await readFile(path, 'utf8');
  assert.equal(JSON.parse(saved).articles[url].current.days, 2);
  await assert.rejects(measureGuides(async () => { throw new Error('offline'); }, { path, now }));
  assert.equal(await readFile(path, 'utf8'), saved);
});

test('weekly totals distinguish unknown and excluded focus articles, retry only if needed', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'guide-index-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const options = { now: new Date('2026-12-14T00:00:00Z'), path: join(dir, 'state.json') };
  const partial = await updateIndexCoverage(async url => {
    if (url.endsWith('/' + focusSlugs[0] + '/')) throw new Error('temporary');
    return url.endsWith('/' + focusSlugs[1] + '/') ? 'NEUTRAL' : 'PASS';
  }, options);
  assert.deepEqual(partial.focused, { indexed: focusSlugs.length - 2, unknown: 1, total: focusSlugs.length });
  const full = await updateIndexCoverage(async () => 'PASS', options);
  assert.equal(full.focused.indexed, focusSlugs.length);
  assert.equal(full.unknown, 0);
  assert.deepEqual(await updateIndexCoverage(async () => 'FAIL', options), full);
});
