"use client";

import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Point } from "@/lib/analytics";

type ChartPoint = Point & {
  rolling: number;
  bandLow: number;
  bandHigh: number;
};

function shortDate(d: string) {
  return new Date(d).toLocaleDateString("en-GB", { month: "short", year: "2-digit" });
}

const axisStyle = { fontSize: 11, fill: "var(--muted)" } as const;

export function MainSeries({
  data,
  unit,
}: {
  data: ChartPoint[];
  unit: string;
}) {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer>
        <ComposedChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="band" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--data)" stopOpacity={0.14} />
              <stop offset="100%" stopColor="var(--data)" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-base)" vertical={false} />
          <XAxis dataKey="date" tickFormatter={shortDate} tick={axisStyle} tickLine={false} />
          <YAxis tick={axisStyle} tickLine={false} domain={["auto", "auto"]} unit={unit === "%" ? "%" : ""} width={52} />
          <Tooltip
            contentStyle={{
              background: "var(--surface)",
              border: "1px solid var(--border-base)",
              borderRadius: 8,
              fontSize: 12,
            }}
            labelFormatter={(l) => shortDate(String(l))}
            formatter={(value, name) => [`${String(value)}${unit}`, String(name)]}
          />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Area
            type="monotone"
            dataKey="bandHigh"
            name="Control limit"
            stroke="none"
            fill="url(#band)"
            legendType="none"
            isAnimationActive={false}
          />
          <Area
            type="monotone"
            dataKey="bandLow"
            name="Control limit"
            stroke="none"
            fill="var(--background)"
            legendType="none"
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="value"
            name="Value"
            stroke="var(--accent)"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="rolling"
            name="Rolling avg"
            stroke="var(--data)"
            strokeWidth={1.5}
            strokeDasharray="4 3"
            dot={false}
            isAnimationActive={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CauseBars({ data }: { data: { cause: string; hours: number }[] }) {
  return (
    <div className="h-[240px] w-full">
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 30, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-base)" horizontal={false} />
          <XAxis type="number" tick={axisStyle} tickLine={false} unit="h" />
          <YAxis type="category" dataKey="cause" tick={{ ...axisStyle, fontSize: 10 }} tickLine={false} width={104} />
          <Tooltip
            contentStyle={{
              background: "var(--surface)",
              border: "1px solid var(--border-base)",
              borderRadius: 8,
              fontSize: 12,
            }}
            formatter={(v) => [`${String(v)} h`, "Downtime"]}
          />
          <Bar dataKey="hours" name="Downtime" fill="var(--warning)" radius={[0, 4, 4, 0]} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SiteShare({ data }: { data: { site: string; share: number }[] }) {
  return (
    <div className="h-[240px] w-full">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-base)" vertical={false} />
          <XAxis dataKey="site" tick={axisStyle} tickLine={false} />
          <YAxis tick={axisStyle} tickLine={false} unit="%" width={48} domain={[0, 100]} />
          <Tooltip
            contentStyle={{
              background: "var(--surface)",
              border: "1px solid var(--border-base)",
              borderRadius: 8,
              fontSize: 12,
            }}
            formatter={(v) => [`${String(v)}%`, "Output share"]}
          />
          <Bar dataKey="share" name="Share" fill="var(--success)" radius={[6, 6, 0, 0]} maxBarSize={56} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
