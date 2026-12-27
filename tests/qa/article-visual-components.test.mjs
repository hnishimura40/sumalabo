import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { transform } from '@astrojs/compiler-rs';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import ts from 'typescript';

// Compile only these two templates in memory. No Vite server or site build.
const componentURLs = ['ComparisonBars', 'DecisionFlow'].map(name =>
  new URL(`../../src/components/article/${name}.astro`, import.meta.url).href);
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (componentURLs.includes(context.parentURL) && specifier.includes('?astro&type=style')) {
      return { url: 'data:text/javascript,export default {}', shortCircuit: true };
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (!componentURLs.includes(url)) return next(url, context);
    const filename = fileURLToPath(url);
    const { code } = transform(readFileSync(filename, 'utf8'), {
      filename, internalURL: 'astro/compiler-runtime', scopedStyleStrategy: 'attribute', resolvePath: id => id,
    });
    const { outputText } = ts.transpileModule(code, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    });
    return { format: 'module', source: outputText, shortCircuit: true };
  },
});
const [bars, flow] = await Promise.all(componentURLs.map(url => import(url).then(mod => mod.default)))
  .finally(() => hooks.deregister());
const container = await AstroContainer.create();
const render = (component, props) => container.renderToString(component, { props });

const chart = {
  title: '料金の例', unit: '円', basis: '月5GB、税込、割引なし', source: '架空の料金表', href: '#source',
  items: [{ label: 'A', value: 0 }, { label: 'B', value: 984.75 }, { label: 'C', value: 1969.5 }],
};
const widths = html => [...html.matchAll(/class="bar"[^>]*style="width:([\d.]+)%"/g)].map(m => Number(m[1]));

test('横棒はゼロ始点で共通の尺度を使い、条件・数値・出典も読める', async () => {
  const html = await render(bars, chart);
  assert.deepEqual(widths(html), [0, 50, 100]);
  for (const text of [chart.title, chart.basis, chart.source, 'href="#source"', '0円', '984.75円', '1,969.5円']) {
    assert.ok(html.includes(text), text);
  }
  const items = chart.items.map(({ label }) => ({ label, value: 0 }));
  const zero = await render(bars, { ...chart, items });
  assert.deepEqual(widths(zero), [0, 0, 0]);
  assert.doesNotMatch(zero, /NaN|Infinity/);
});

test('比較条件の欠落、単位の混在、無効な値をグラフにしない', async () => {
  for (const key of ['title', 'unit', 'basis', 'source']) {
    await assert.rejects(render(bars, { ...chart, [key]: ' ' }), /ComparisonBars/);
  }
  for (const patch of [{ value: -1 }, { value: NaN }, { value: Infinity }, { value: '1' },
    { label: ' A ' }, { unit: 'ドル' }, { basis: '別条件' }]) {
    const items = [chart.items[0], { ...chart.items[1], ...patch }];
    await assert.rejects(render(bars, { ...chart, items }), /ComparisonBars/);
  }
  await assert.rejects(render(bars, { ...chart, href: 'javascript:void(0)' }), /ComparisonBars/);
});

const question = '端末はどうする？';
const choices = [
  { condition: '使い続ける', action: '回線を比較', href: '#plans' },
  { condition: '買い替える', action: '端末込みで比較', href: '/articles/example/' },
  { condition: '譲り受ける', action: '対応機種を確認' },
  { condition: '未定', action: '予算を決める' },
];

test('2〜4分岐で問いと各行動を表示し、リンク指定のある行動だけをリンクにする', async () => {
  for (const count of [2, 3, 4]) {
    const branches = choices.slice(0, count);
    const html = await render(flow, { question, branches });
    assert.ok(html.includes(question));
    const rows = html.split('class="route"').slice(1);
    assert.equal(rows.length, count);
    branches.forEach(({ condition, action, href }, i) => {
      assert.ok(rows[i].includes(condition) && rows[i].includes(action));
      if (href) assert.ok(rows[i].includes(`href="${href}"`));
      else assert.doesNotMatch(rows[i], /<a\s/);
    });
  }
});

test('分岐数、条件の重複、行動の欠落、不正なリンクを検出する', async () => {
  for (const branches of [choices.slice(0, 1), [...choices, { condition: '別案', action: '相談する' }],
    [choices[0], choices[0]], [choices[0], { ...choices[1], action: '' }],
    [choices[0], { ...choices[1], href: 'javascript:void(0)' }]]) {
    await assert.rejects(render(flow, { question, branches }), /DecisionFlow/);
  }
});
