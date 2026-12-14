import { useEffect, useState } from 'react';
import type { DashboardSnapshot } from './types/dashboard';
import { loadDashboard } from './lib/dataLoader';
import { formatDateTime } from './lib/format';
import { SummaryCards } from './components/SummaryCards';
import { GrowthStatus } from './components/GrowthStatus';
import { SiteCard } from './components/SiteCard';
import { ViewsChart } from './components/ViewsChart';
import { ArticleMomentum } from './components/ArticleMomentum';
import { SearchInsights } from './components/SearchInsights';
import { ImprovementCards } from './components/ImprovementCards';
import { Simulator } from './components/Simulator';

export default function App() {
  const [snapshot, setSnapshot] = useState<DashboardSnapshot | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboard()
      .then(setSnapshot)
      .catch((e) => setError(e instanceof Error ? e.message : String(e)));
  }, []);

  if (error) {
    return (
      <div className="mx-auto max-w-2xl p-6">
        <h1 className="text-xl font-bold text-rose-300">読み込みエラー</h1>
        <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-rose-950/40 p-3 text-sm text-rose-100 ring-1 ring-rose-500/30">
          {error}
        </pre>
      </div>
    );
  }

  if (!snapshot) {
    return (
      <div className="grid min-h-screen place-items-center bg-ink-900 text-slate-400">
        読み込み中…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink-900 text-ink-50">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-ink-900/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-2 px-4 py-3 sm:px-6">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-ink-50 sm:text-xl">
              📡 メディア司令室
            </h1>
            <p className="text-[0.7rem] text-slate-400">
              生成: {formatDateTime(snapshot.generatedAt)} · データソース:{' '}
              {snapshot.sites.every((s) => s.source === 'sample') ? 'sample-dashboard.json' : 'mixed'}
            </p>
          </div>
          <div className="flex items-center gap-2 text-[0.7rem] text-slate-400">
            {snapshot.sites.every((s) => s.source === 'sample') ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 font-medium text-amber-300 ring-1 ring-amber-500/30">
                サンプル表示
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-medium text-emerald-300 ring-1 ring-emerald-500/30">
                ライブデータ
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-5 sm:px-6 sm:py-7">
        <SummaryCards sites={snapshot.sites} />

        <GrowthStatus sites={snapshot.sites} />

        <section
          aria-label="サイト別カード"
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {snapshot.sites.map((s) => (
            <SiteCard key={s.site.id} site={s} />
          ))}
        </section>

        <ViewsChart sites={snapshot.sites} />

        <ArticleMomentum sites={snapshot.sites} />

        <ImprovementCards sites={snapshot.sites} />

        <SearchInsights sites={snapshot.sites} />

        <section className="rounded-xl border border-white/10 p-4" aria-labelledby="sumalabo-google-index">
          <h2 id="sumalabo-google-index" className="text-base font-bold">すまラボのGoogle登録状況</h2>
          {snapshot.indexCoverage ? (
            <>
              <p className="mt-2 text-lg font-semibold">
                登録済み {snapshot.indexCoverage.indexed}件／対象{snapshot.indexCoverage.total}件
              </p>
              <p className="mt-1 text-sm text-slate-400">
                {snapshot.indexCoverage.previousDelta === null
                  ? '前週比は未集計'
                  : new Intl.NumberFormat('ja-JP', { signDisplay: 'exceptZero' })
                      .format(snapshot.indexCoverage.previousDelta) + '件（前週比）'}
                {snapshot.indexCoverage.unknown > 0 && ` · 判定未取得 ${snapshot.indexCoverage.unknown}件`}
                {' · 確認 '}{formatDateTime(snapshot.indexCoverage.checkedAt)}
              </p>
            </>
          ) : (
            <p className="mt-2 text-sm text-slate-400">登録状況の取得結果はまだありません。</p>
          )}
          {snapshot.guidePerformance && (
            <div className="mt-4 border-t border-white/10 pt-3 text-sm">
              <h3 className="font-bold">改善対象{snapshot.guidePerformance.total}記事の検索実績</h3>
              {snapshot.indexCoverage?.focused && (
                <p className="mt-1">
                  週次登録確認　{snapshot.indexCoverage.focused.indexed}／{snapshot.indexCoverage.focused.total}記事
                  {snapshot.indexCoverage.focused.unknown > 0 && '（判定未取得 ' + snapshot.indexCoverage.focused.unknown + '件）'}
                </p>
              )}

              <p className="mt-1 text-slate-300">
                {snapshot.guidePerformance.midpoint} ～ {snapshot.guidePerformance.endDate}（太平洋時間）
              </p>
              <p className="mt-1">直近28日　表示あり {snapshot.guidePerformance.current.visible}記事 ／
                表示 {snapshot.guidePerformance.current.impressions}回 ／ クリック {snapshot.guidePerformance.current.clicks}回</p>
              <p className="mt-1 text-slate-300">前の28日　表示あり {snapshot.guidePerformance.previous.visible}記事 ／
                表示 {snapshot.guidePerformance.previous.impressions}回 ／ クリック {snapshot.guidePerformance.previous.clicks}回</p>
              <p className="mt-1 text-xs text-slate-400">ページ別の合計です。サイト全体の表示回数とは集計方法が異なります。</p>
            </div>
          )}
        </section>

        <section className="rounded-xl border border-white/10 p-4" aria-labelledby="sumalabo-price-maintenance">
          <h2 id="sumalabo-price-maintenance" className="text-base font-bold">すまラボの価格更新</h2>
          {snapshot.priceMaintenance ? (
            <>
              <p className="mt-1 text-sm text-slate-400">
                {formatDateTime(snapshot.priceMaintenance.reviewedAt)} · {{
                  published: '公開確認済み', 'no-change': '公開差分なし', blocked: '公開保留',
                }[snapshot.priceMaintenance.status]}
                {snapshot.priceMaintenance.scope === 'partial' && ' · 一部の行を確認'}
              </p>
              <ul className="mt-2 space-y-1 text-sm">
                {([['mnp', '端末まとめ'], ['iphone', 'iPhone 18 Pro']] as const).map(([id, label]) => {
                  const count = snapshot.priceMaintenance!.stats[id];
                  return <li key={id}>{label} · 更新 {count.updated}件 · 確認不能 {count.failed}件 · 保留 {count.held}件 · 終了 {count.ended}件</li>;
                })}
              </ul>
            </>
          ) : <p className="mt-2 text-sm text-slate-400">価格更新の実行記録はまだありません。</p>}
        </section>

        <Simulator simulator={snapshot.simulator} />

        <footer className="pb-4 pt-2 text-center text-[0.7rem] text-slate-500">
          個人用ダッシュボード / 外部公開しない設定で運用
        </footer>
      </main>
    </div>
  );
}
