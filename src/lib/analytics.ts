export type Site = "All" | "Plant A" | "Plant B" | "Plant C";
export type MetricKey = "yield" | "oee" | "downtime" | "scrap" | "output";
export type Granularity = "weekly" | "monthly" | "quarterly";

export const METRICS: Record<
  MetricKey,
  { label: string; unit: string; base: number; noise: number; lowerIsBetter: boolean }
> = {
  yield: { label: "Yield", unit: "%", base: 92, noise: 1.6, lowerIsBetter: false },
  oee: { label: "OEE", unit: "%", base: 78, noise: 2.4, lowerIsBetter: false },
  downtime: { label: "Downtime", unit: "h/wk", base: 14, noise: 3.2, lowerIsBetter: true },
  scrap: { label: "Scrap Rate", unit: "%", base: 2.8, noise: 0.5, lowerIsBetter: true },
  output: { label: "Output", unit: "k units", base: 120, noise: 6, lowerIsBetter: false },
};

export const SITES: Site[] = ["All", "Plant A", "Plant B", "Plant C"];

const SITE_OFFSET: Record<Exclude<Site, "All">, number> = {
  "Plant A": 1.02,
  "Plant B": 0.97,
  "Plant C": 1.05,
};

const CAUSES = [
  "Changeover",
  "Equipment failure",
  "Material shortage",
  "Planned maintenance",
  "Quality hold",
];

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(rand: () => number): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = rand();
  while (v === 0) v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

export type Point = {
  date: string;
  weekIndex: number;
  value: number;
};

export type DowntimeCause = {
  cause: string;
  hours: number;
};

type RawRow = {
  weekIndex: number;
  date: string;
  site: Exclude<Site, "All">;
  yieldV: number;
  oee: number;
  downtime: number;
  scrap: number;
  output: number;
  cause: string;
};

const WEEKS = 104;
const START = new Date(Date.UTC(2024, 7, 5));

function buildRaw(): RawRow[] {
  const rand = mulberry32(42);
  const rows: RawRow[] = [];
  for (let w = 0; w < WEEKS; w++) {
    for (const site of ["Plant A", "Plant B", "Plant C"] as const) {
      const d = new Date(START.getTime() + w * 7 * 24 * 3600 * 1000);
      const seasonal = Math.sin((w / WEEKS) * Math.PI * 4) * 0.5;
      const driftA = site === "Plant A" && w > 70 ? -(w - 70) * 0.06 : 0;
      const spike = rand() > 0.985 ? -gauss(rand) * 4 : 0;
      const off = SITE_OFFSET[site];
      rows.push({
        weekIndex: w,
        date: d.toISOString().slice(0, 10),
        site,
        yieldV: +(92 * off + seasonal + driftA + gauss(rand) * 1.6 + spike).toFixed(2),
        oee: +(78 * off + seasonal + driftA * 0.9 + gauss(rand) * 2.4 + spike * 0.7).toFixed(2),
        downtime: +Math.max(
          2,
          14 / off + seasonal * -1.2 + driftA * -1.5 + gauss(rand) * 3.2 + Math.abs(spike)
        ).toFixed(2),
        scrap: +Math.max(0.4, 2.8 - (off - 1) * 2 + driftA * -0.02 + gauss(rand) * 0.5).toFixed(2),
        output: +Math.max(60, 120 * off + seasonal * 4 + driftA * 2 + gauss(rand) * 6).toFixed(1),
        cause: CAUSES[Math.floor(rand() * CAUSES.length)],
      });
    }
  }
  return rows;
}

let rawCache: RawRow[] | null = null;

export function getRawData(): RawRow[] {
  if (!rawCache) rawCache = buildRaw();
  return rawCache;
}

export function filterSeries(site: Site, metric: MetricKey, granularity: Granularity): Point[] {
  const raw = getRawData().filter((r) => site === "All" || r.site === site);
  const key =
    metric === "yield"
      ? "yieldV"
      : metric === "oee"
        ? "oee"
        : metric === "downtime"
          ? "downtime"
          : metric === "scrap"
            ? "scrap"
            : "output";
  const bucketSize = granularity === "weekly" ? 1 : granularity === "monthly" ? 4 : 13;
  const buckets = new Map<number, { sum: number; n: number; lastDate: string }>();
  for (const r of raw) {
    const b = Math.floor(r.weekIndex / bucketSize);
    const cur = buckets.get(b) ?? { sum: 0, n: 0, lastDate: r.date };
    cur.sum += r[key] as number;
    cur.n += 1;
    cur.lastDate = r.date;
    buckets.set(b, cur);
  }
  return Array.from(buckets.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([b, v]) => ({
      weekIndex: b,
      date: v.lastDate,
      value: +(v.sum / v.n).toFixed(2),
    }));
}

export type Anomaly = {
  date: string;
  site: string;
  value: number;
  expectedLow: number;
  expectedHigh: number;
  z: number;
  type: "Spike down" | "Spike up";
  likelyCause: string;
};

export function detectAnomalies(
  seriesBySite: Map<string, Point[]>,
  sensitivity: number
): Anomaly[] {
  const out: Anomaly[] = [];
  for (const [site, pts] of seriesBySite) {
    const win = 8;
    for (let i = win; i < pts.length; i++) {
      const windowVals = pts.slice(i - win, i).map((p) => p.value);
      const mean = windowVals.reduce((a, b) => a + b, 0) / win;
      const sd = Math.sqrt(
        windowVals.reduce((a, b) => a + (b - mean) ** 2, 0) / win
      );
      if (sd === 0) continue;
      const z = (pts[i].value - mean) / sd;
      if (Math.abs(z) >= sensitivity) {
        const raw = getRawData().find((r) => r.site === site && r.date === pts[i].date);
        out.push({
          date: pts[i].date,
          site,
          value: pts[i].value,
          expectedLow: +(mean - sensitivity * sd).toFixed(2),
          expectedHigh: +(mean + sensitivity * sd).toFixed(2),
          z: +z.toFixed(2),
          type: z < 0 ? "Spike down" : "Spike up",
          likelyCause: raw?.cause ?? "Unknown",
        });
      }
    }
  }
  return out.sort((a, b) => a.date.localeCompare(b.date)).slice(-12).reverse();
}

export function periodDelta(pts: Point[], granularity: Granularity): number {
  if (pts.length < 2) return 0;
  const size = granularity === "weekly" ? 4 : granularity === "monthly" ? 3 : 2;
  const current = pts.slice(-size);
  const previous = pts.slice(-size * 2, -size);
  if (previous.length === 0) return 0;
  const avg = (arr: Point[]) => arr.reduce((a, p) => a + p.value, 0) / arr.length;
  const c = avg(current);
  const p = avg(previous);
  return p === 0 ? 0 : ((c - p) / p) * 100;
}

export function downtimeByCause(site: Site, fromIdx: number): DowntimeCause[] {
  const raw = getRawData().filter(
    (r) => r.weekIndex >= fromIdx && (site === "All" || r.site === site)
  );
  const map = new Map<string, number>();
  for (const r of raw) map.set(r.cause, (map.get(r.cause) ?? 0) + r.downtime);
  return Array.from(map.entries())
    .map(([cause, hours]) => ({ cause, hours: +hours.toFixed(1) }))
    .sort((a, b) => b.hours - a.hours);
}

export function outputShareBySite(fromIdx: number): { site: string; share: number }[] {
  const raw = getRawData().filter((r) => r.weekIndex >= fromIdx);
  const totals = new Map<string, number>();
  let grand = 0;
  for (const r of raw) {
    totals.set(r.site, (totals.get(r.site) ?? 0) + r.output);
    grand += r.output;
  }
  return Array.from(totals.entries())
    .map(([site, v]) => ({ site, share: +((v / grand) * 100).toFixed(1) }))
    .sort((a, b) => b.share - a.share);
}

export function toCsv(rows: Record<string, unknown>[]): string {
  if (rows.length === 0) return "";
  const headers = Object.keys(rows[0]);
  const esc = (v: unknown) => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers.join(","), ...rows.map((r) => headers.map((h) => esc(r[h])).join(","))].join("\n");
}
