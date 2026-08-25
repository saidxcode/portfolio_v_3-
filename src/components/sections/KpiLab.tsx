"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { Copy, Download, RotateCcw } from "lucide-react";
import {
  METRICS,
  SITES,
  detectAnomalies,
  downtimeByCause,
  filterSeries,
  outputShareBySite,
  periodDelta,
  toCsv,
  type Granularity,
  type MetricKey,
  type Point,
  type Site,
} from "@/lib/analytics";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

const MainSeries = dynamic(
  () => import("@/components/charts/KpiLabCharts").then((m) => m.MainSeries),
  {
    ssr: false,
    loading: () => <div className="h-[300px] animate-pulse rounded-xl bg-surface-2" />,
  }
);

const CauseBars = dynamic(
  () => import("@/components/charts/KpiLabCharts").then((m) => m.CauseBars),
  { ssr: false, loading: () => <div className="h-[240px] animate-pulse rounded-xl bg-surface-2" /> }
);

const SiteShare = dynamic(
  () => import("@/components/charts/KpiLabCharts").then((m) => m.SiteShare),
  { ssr: false, loading: () => <div className="h-[240px] animate-pulse rounded-xl bg-surface-2" /> }
);

const GRANULARITIES: Granularity[] = ["weekly", "monthly", "quarterly"];
const WEEKS_TOTAL = 104;

function Sparkline({ data, positive }: { data: Point[]; positive: boolean }) {
  if (data.length < 2) return null;
  const vals = data.map((p) => p.value);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const pts = vals
    .map((v, i) => `${(i / (vals.length - 1)) * 100},${22 - ((v - min) / span) * 18}`)
    .join(" ");
  return (
    <svg viewBox="0 0 100 24" preserveAspectRatio="none" className="mt-2 h-6 w-full" aria-hidden>
      <polyline
        points={pts}
        fill="none"
        stroke={positive ? "var(--success)" : "var(--danger)"}
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function KpiLab() {
  const [site, setSite] = useState<Site>("All");
  const [metric, setMetric] = useState<MetricKey>("yield");
  const [granularity, setGranularity] = useState<Granularity>("monthly");
  const [sensitivity, setSensitivity] = useState(2);
  const [range, setRange] = useState<[number, number]>([0, WEEKS_TOTAL]);
  const [nonce, setNonce] = useState(0);
  const { copied, copy } = useCopyToClipboard();

  const reset = () => {
    setSite("All");
    setMetric("yield");
    setGranularity("monthly");
    setSensitivity(2);
    setRange([0, WEEKS_TOTAL]);
    setNonce((n) => n + 1);
  };

  const model = useMemo(() => {
    const clamp = (v: number) => Math.max(0, Math.min(WEEKS_TOTAL, v));
    const [fromW, toW] = [clamp(range[0]), Math.max(range[0] + 4, clamp(range[1]))];

    const series = filterSeries(site, metric, granularity).filter(
      (p) => p.weekIndex >= Math.floor(fromW / (granularity === "weekly" ? 1 : granularity === "monthly" ? 4 : 13))
    );

    const seriesBySite = new Map<string, Point[]>(
      SITES.filter((s) => s !== "All").map((s) => [s, filterSeries(s, metric, "weekly")])
    );
    const anomalies = detectAnomalies(seriesBySite, sensitivity).filter((a) =>
      site === "All" ? true : a.site === site
    );

    const win = 4;
    const chartData = series.map((p, i) => {
      const windowVals = series.slice(Math.max(0, i - win + 1), i + 1).map((q) => q.value);
      const mean = windowVals.reduce((a, b) => a + b, 0) / windowVals.length;
      const sd = Math.sqrt(windowVals.reduce((a, b) => a + (b - mean) ** 2, 0) / windowVals.length);
      return {
        ...p,
        rolling: +mean.toFixed(2),
        bandHigh: +(mean + sensitivity * sd).toFixed(2),
        bandLow: +(mean - sensitivity * sd).toFixed(2),
      };
    });

    const meta = METRICS[metric];
    const tiles = (Object.keys(METRICS) as MetricKey[]).map((k) => {
      const s = filterSeries(site, k, granularity).filter((p) => p.weekIndex >= fromW && p.weekIndex <= toW);
      return { key: k, points: s.slice(-12), delta: periodDelta(s, granularity), current: s.at(-1)?.value ?? 0 };
    });

    const fromIdx = fromW;
    return {
      series,
      chartData,
      anomalies,
      tiles,
      meta,
      causes: downtimeByCause(site, fromIdx),
      shares: outputShareBySite(fromIdx),
    };
  }, [site, metric, granularity, sensitivity, range]);

  const exportCsv = () => {
    const rows = model.series.map((p) => ({ date: p.date, site, metric: model.meta.label, value: p.value }));
    const blob = new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kpi-lab-${metric}-${site.toLowerCase().replace(" ", "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const summary = () => {
    const t = model.tiles.find((x) => x.key === metric)!;
    copy(
      `KPI Lab summary — ${model.meta.label} (${site}, ${granularity}). Current: ${t.current}${model.meta.unit}. Change vs previous period: ${t.delta >= 0 ? "+" : ""}${t.delta.toFixed(1)}%. Anomalies flagged at ${sensitivity}σ: ${model.anomalies.length}. Synthetic demo data.`,
      "summary"
    );
  };

  const controlCls =
    "h-11 rounded-lg border border-border-base bg-background px-3 text-sm text-foreground";

  return (
    <section id="lab" aria-labelledby="lab-heading" className="border-t border-border-base bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-accent uppercase">Interactive</p>
            <h2 id="lab-heading" className="mt-2 text-3xl font-semibold md:text-4xl">
              Production Analytics Lab
            </h2>
            <p className="mt-3 text-muted">
              Filter synthetic production data, compute KPIs and flag statistical anomalies — the same
              reasoning used in the Merinal case study, running entirely in your browser.
            </p>
          </div>
          <p className="rounded-lg border border-warning/40 bg-warning/10 px-3 py-2 text-xs font-medium text-warning">
            Interactive demo — synthetic data, no real client information.
          </p>
        </div>

        <details className="mt-8 rounded-xl border border-border-base bg-background open:pb-5 md:hidden">
          <summary className="flex h-14 cursor-pointer items-center px-5 font-medium">Controls</summary>
          <Controls
            site={site} setSite={setSite}
            metric={metric} setMetric={setMetric}
            granularity={granularity} setGranularity={setGranularity}
            sensitivity={sensitivity} setSensitivity={setSensitivity}
            range={range} setRange={setRange}
            reset={reset} controlCls={controlCls}
          />
        </details>

        <div key={nonce} className="mt-8 grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="hidden md:block">
            <div className="sticky top-24 space-y-5 rounded-xl border border-border-base bg-background p-5">
              <Controls
                site={site} setSite={setSite}
                metric={metric} setMetric={setMetric}
                granularity={granularity} setGranularity={setGranularity}
                sensitivity={sensitivity} setSensitivity={setSensitivity}
                range={range} setRange={setRange}
                reset={reset} controlCls={controlCls}
              />
            </div>
          </aside>

          <div className="min-w-0 space-y-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {model.tiles.map((t) => {
                const good = METRICS[t.key].lowerIsBetter ? t.delta <= 0 : t.delta >= 0;
                const selected = t.key === metric;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setMetric(t.key)}
                    aria-label={`Show ${METRICS[t.key].label}`}
                    className={`rounded-xl border bg-background p-4 text-left transition-colors ${
                      selected ? "border-accent ring-1 ring-accent" : "border-border-base hover:bg-surface"
                    }`}
                  >
                    <p className="text-[11px] font-medium tracking-wide text-muted uppercase">
                      {METRICS[t.key].label}
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold tabular-nums">
                      {t.current}
                      <span className="text-sm">{METRICS[t.key].unit}</span>
                    </p>
                    <p className={`text-xs tabular-nums ${good ? "text-success" : "text-danger"}`}>
                      {t.delta >= 0 ? "▲ +" : "▼ "}
                      {t.delta.toFixed(1)}%
                    </p>
                    <Sparkline data={t.points} positive={good} />
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-border-base bg-background p-4 sm:p-5">
              <h3 className="mb-3 text-sm font-semibold">
                {model.meta.label} · {site} · {granularity}
              </h3>
              <MainSeries data={model.chartData} unit={model.meta.unit} />
              <p className="mt-2 text-xs text-muted">
                Shaded band = rolling mean ± {sensitivity.toFixed(1)}σ over a trailing window. Points
                outside the band are flagged in the anomaly table below.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-border-base bg-background p-4 sm:p-5">
                <h3 className="mb-3 text-sm font-semibold">Downtime by cause</h3>
                <CauseBars data={model.causes} />
              </div>
              <div className="rounded-xl border border-border-base bg-background p-4 sm:p-5">
                <h3 className="mb-3 text-sm font-semibold">Output share by site</h3>
                <SiteShare data={model.shares} />
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-border-base bg-background">
              <table className="w-full min-w-[720px] text-left text-sm">
                <caption className="border-b border-border-base px-5 py-3 text-left text-sm font-semibold">
                  Recent anomalies ({model.anomalies.length})
                </caption>
                <thead>
                  <tr className="border-b border-border-base text-xs tracking-wide text-muted uppercase">
                    <th scope="col" className="px-5 py-2.5 font-medium">Date</th>
                    <th scope="col" className="px-5 py-2.5 font-medium">Site</th>
                    <th scope="col" className="px-5 py-2.5 font-medium">Value</th>
                    <th scope="col" className="px-5 py-2.5 font-medium">Expected range</th>
                    <th scope="col" className="px-5 py-2.5 font-medium">Z-score</th>
                    <th scope="col" className="px-5 py-2.5 font-medium">Type</th>
                    <th scope="col" className="px-5 py-2.5 font-medium">Likely cause</th>
                  </tr>
                </thead>
                <tbody>
                  {model.anomalies.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-5 py-6 text-center text-muted">
                        No anomalies above {sensitivity.toFixed(1)}σ in this window.
                      </td>
                    </tr>
                  )}
                  {model.anomalies.map((a) => (
                    <tr key={`${a.date}-${a.site}`} className="border-b border-border-base last:border-0">
                      <td className="px-5 py-2.5 font-mono text-xs">{a.date}</td>
                      <td className="px-5 py-2.5">{a.site}</td>
                      <td className="px-5 py-2.5 font-mono tabular-nums">{a.value}</td>
                      <td className="px-5 py-2.5 font-mono text-xs tabular-nums text-muted">
                        [{a.expectedLow}, {a.expectedHigh}]
                      </td>
                      <td className={`px-5 py-2.5 font-mono tabular-nums ${Math.abs(a.z) > 3 ? "text-danger font-semibold" : ""}`}>
                        {a.z}
                      </td>
                      <td className="px-5 py-2.5">
                        <span className={`rounded-md px-1.5 py-0.5 text-xs font-medium ${a.type === "Spike down" ? "bg-danger/10 text-danger" : "bg-success/10 text-success"}`}>
                          {a.type}
                        </span>
                      </td>
                      <td className="px-5 py-2.5 text-muted">{a.likelyCause}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-white hover:bg-accent-strong"
              >
                <Download className="h-4 w-4" aria-hidden /> Export filtered data (CSV)
              </button>
              <button
                type="button"
                onClick={summary}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border-base bg-background px-4 text-sm font-medium hover:bg-surface-2"
              >
                <Copy className="h-4 w-4" aria-hidden /> {copied === "summary" ? "Copied!" : "Copy summary"}
              </button>
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border-base bg-background px-4 text-sm font-medium hover:bg-surface-2"
              >
                <RotateCcw className="h-4 w-4" aria-hidden /> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Controls({
  site, setSite,
  metric, setMetric,
  granularity, setGranularity,
  sensitivity, setSensitivity,
  range, setRange,
  reset, controlCls,
}: {
  site: Site; setSite: (v: Site) => void;
  metric: MetricKey; setMetric: (v: MetricKey) => void;
  granularity: Granularity; setGranularity: (v: Granularity) => void;
  sensitivity: number; setSensitivity: (v: number) => void;
  range: [number, number]; setRange: (v: [number, number]) => void;
  reset: () => void;
  controlCls: string;
}) {
  return (
    <div className="space-y-4">
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-muted">Site</span>
        <select value={site} onChange={(e) => setSite(e.target.value as Site)} className={`${controlCls} w-full`}>
          {SITES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>

      <fieldset>
        <legend className="mb-1 text-xs font-medium text-muted">Metric</legend>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(METRICS) as MetricKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setMetric(k)}
              aria-pressed={metric === k}
              className={`h-9 rounded-md px-2.5 text-xs font-medium ${
                metric === k ? "bg-accent text-white" : "border border-border-base text-muted hover:text-foreground"
              }`}
            >
              {METRICS[k].label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-1 text-xs font-medium text-muted">Granularity</legend>
        <div className="flex gap-1.5">
          {GRANULARITIES.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGranularity(g)}
              aria-pressed={granularity === g}
              className={`h-9 flex-1 rounded-md px-2 text-xs font-medium capitalize ${
                granularity === g ? "bg-accent text-white" : "border border-border-base text-muted hover:text-foreground"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="sensitivity" className="mb-1 flex justify-between text-xs font-medium text-muted">
          Anomaly sensitivity
          <output className="font-mono text-foreground">{sensitivity.toFixed(1)}σ</output>
        </label>
        <input
          id="sensitivity"
          type="range"
          min={1.5}
          max={3.5}
          step={0.25}
          value={sensitivity}
          onChange={(e) => setSensitivity(Number(e.target.value))}
          className="w-full accent-[var(--accent)]"
        />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-medium text-muted">Week range ({range[0]}–{range[1]} of 104)</span>
        <input
          aria-label="Range start week"
          type="range" min={0} max={100} step={4} value={range[0]}
          onChange={(e) => setRange([Number(e.target.value), range[1]])}
          className="w-full accent-[var(--accent)]"
        />
        <input
          aria-label="Range end week"
          type="range" min={4} max={104} step={4} value={range[1]}
          onChange={(e) => setRange([range[0], Number(e.target.value)])}
          className="w-full accent-[var(--accent)]"
        />
      </div>

      <button
        type="button"
        onClick={reset}
        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-border-base text-sm font-medium hover:bg-surface-2"
      >
        <RotateCcw className="h-4 w-4" aria-hidden /> Reset defaults
      </button>
    </div>
  );
}
