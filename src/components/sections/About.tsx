import { SectionHeading } from "@/components/ui/Reveal";
import { languages } from "@/data/languages";

const education = [
  {
    degree: "Master's in Stochastic Modeling, Forecasting & Operations Research",
    school: "USTHB",
    period: "2024–2026",
    status: "In progress",
  },
  {
    degree: "BTS in Systems & Network Administration and Security",
    school: "INFESP",
    period: "2024–2026",
    status: "In progress",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-border-base bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          eyebrow="About"
          title="From stochastic theory to operational decisions"
        />
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="max-w-prose space-y-5 text-base leading-relaxed text-muted">
            <p>
              My academic foundation is a Master&apos;s in Stochastic Modeling, Forecasting and
              Operations Research at USTHB — the mathematics of decisions under uncertainty. I am
              drawn to problems where the data is noisy, the stakes are real, and the answer has to
              be actionable rather than merely interesting.
            </p>
            <p>
              In practice, that has meant building production reporting and anomaly detection at a
              pharmaceutical manufacturer (Merinal SPA), and reconciling inventory records with
              demand forecasting at a distribution company (Kimland EURL). Both roles shared the
              same pattern: messy exports in, one trusted model out, decisions made faster.
            </p>
            <p>
              I am now looking for Junior Data Analyst or Junior Data Scientist roles where
              forecasting, decision-support systems and dashboard automation matter — ideally where
              analytics is expected to change what happens on Monday morning.
            </p>
          </div>

          <div className="space-y-8">
            <div className="space-y-3">
              {education.map((e) => (
                <article key={e.school} className="rounded-xl border border-border-base bg-background p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-medium leading-snug">{e.degree}</h3>
                    <span className="shrink-0 rounded-md bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">
                      {e.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    {e.school} · {e.period}
                  </p>
                </article>
              ))}
            </div>

            <div>
              <h3 className="mb-3 text-sm font-medium tracking-[0.12em] text-muted uppercase">
                Languages
              </h3>
              <ul className="space-y-3">
                {languages.map((l) => (
                  <li key={l.name}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="font-medium">{l.name}</span>
                      <span className="font-mono tabular-nums text-muted">
                        {l.level} · {l.note}
                      </span>
                    </div>
                    <div
                      role="img"
                      aria-label={`${l.name} proficiency ${l.level}`}
                      className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-2"
                    >
                      <div className="h-full rounded-full bg-data" style={{ width: `${l.pct}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
