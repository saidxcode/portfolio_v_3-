import { Download, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

function MiniDashboard() {
  const spark = [92, 93, 91, 94, 92, 90, 93, 88, 91, 84, 89, 92];
  const min = Math.min(...spark);
  const max = Math.max(...spark);
  const pts = spark
    .map((v, i) => `${(i / (spark.length - 1)) * 100},${28 - ((v - min) / (max - min)) * 24}`)
    .join(" ");

  return (
    <div className="w-full max-w-md rounded-2xl border border-border-base bg-surface p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium tracking-[0.12em] text-muted uppercase">
          Production · Weekly
        </p>
        <span className="rounded-md bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning">
          Synthetic demo data
        </span>
      </div>

      <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="mt-4 h-20 w-full" aria-hidden>
        <polyline points={pts} fill="none" stroke="var(--data)" strokeWidth="1.6" />
        <circle cx={(10 / 11) * 100} cy={28 - ((84 - min) / (max - min)) * 24} r="2.2" fill="var(--danger)" />
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="rounded-lg border border-border-base bg-background p-3">
          <p className="text-[11px] text-muted">Yield</p>
          <p className="font-mono text-lg font-semibold tabular-nums">92.4%</p>
          <p className="text-[11px] text-success">+1.2 pp</p>
        </div>
        <div className="rounded-lg border border-border-base bg-background p-3">
          <p className="text-[11px] text-muted">OEE</p>
          <p className="font-mono text-lg font-semibold tabular-nums">78.1%</p>
          <p className="text-[11px] text-success">+0.8 pp</p>
        </div>
        <div className="rounded-lg border border-danger/40 bg-danger/5 p-3">
          <p className="text-[11px] text-muted">Downtime</p>
          <p className="font-mono text-lg font-semibold tabular-nums">21.6h</p>
          <p className="text-[11px] font-medium text-danger">Anomaly flagged</p>
        </div>
      </div>

      <p className="mt-3 text-[11px] leading-snug text-muted">
        Week 41: downtime exceeded the rolling control band (z = −2.9). Likely cause: changeover overrun.
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-accent-soft/60 to-transparent"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pt-16 pb-20 sm:px-6 md:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pb-28">
        <Reveal>
          <p className="inline-flex items-center rounded-full border border-border-base bg-surface px-3 py-1 text-xs font-medium text-muted">
            {profile.eyebrow}
          </p>
          <h1 className="mt-5 text-4xl font-semibold text-balance sm:text-5xl lg:text-6xl">
            {profile.name}
            <span className="mt-2 block text-2xl font-medium text-accent sm:text-3xl lg:text-4xl">
              Data Analyst &amp; Forecasting Specialist
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={profile.resumePath}
              download
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
            >
              <Download className="h-4 w-4" aria-hidden /> Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex h-12 items-center rounded-lg border border-border-base bg-surface px-5 text-sm font-medium transition-colors hover:bg-surface-2"
            >
              View Case Studies
            </a>
            <div className="ml-1 flex items-center gap-1">
              {[
                { href: profile.github, label: "GitHub", Icon: GithubIcon },
                { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
                { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            {profile.heroMetrics.map((m) => (
              <div key={m.label}>
                <dt className="order-2 mt-1 text-xs leading-snug text-muted">{m.label}</dt>
                <dd className="text-2xl font-semibold">
                  <Counter value={m.value} suffix={m.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.15} className="flex justify-center lg:justify-end">
          <MiniDashboard />
        </Reveal>
      </div>
    </section>
  );
}
