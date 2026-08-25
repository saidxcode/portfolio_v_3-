import Link from "next/link";
import { timeline } from "@/data/experience";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          eyebrow="Experience"
          title="Where the analytical habits come from"
        />
        <ol className="relative ml-3 space-y-10 border-l border-border-base pl-8">
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-[-3px] w-[5px] rounded-full bg-gradient-to-b from-accent via-data to-transparent opacity-30"
          />
          {timeline.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.05}>
              <li className="relative">
                <span
                  aria-hidden
                  className={`absolute top-1.5 left-[-41px] h-4 w-4 rounded-full border-[3px] border-background ${
                    t.kind === "work" ? "bg-accent" : "bg-data"
                  }`}
                />
                <span
                  className={`inline-block rounded-md px-2 py-0.5 text-xs font-medium ${
                    t.kind === "work"
                      ? "bg-accent/10 text-accent"
                      : "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
                  }`}
                >
                  {t.kind === "work" ? "Work" : "Education"}
                </span>
                <h3 className="mt-2 text-lg font-semibold">{t.role}</h3>
                <p className="mt-1 text-sm text-muted">
                  <span className="font-medium text-foreground">{t.org}</span> · {t.sector} ·{" "}
                  {t.location}
                  {t.status ? ` · ${t.status}` : ""}
                </p>
                <p className="mt-0.5 font-mono text-xs text-muted">{t.period}</p>

                <ul className="mt-4 max-w-prose space-y-1.5 text-sm leading-relaxed text-muted">
                  {t.responsibilities.map((r) => (
                    <li key={r} className="flex gap-2">
                      <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-muted" />
                      {r}
                    </li>
                  ))}
                </ul>

                <p className="mt-4 max-w-prose rounded-lg border border-border-base bg-surface p-3 text-sm">
                  <span className="font-medium">Impact: </span>
                  <span className="text-muted">{t.impact}</span>
                </p>

                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technology stack">
                  {t.stack.map((s) => (
                    <li key={s} className="rounded-md border border-border-base px-2 py-0.5 font-mono text-[11px] text-muted">
                      {s}
                    </li>
                  ))}
                </ul>

                {t.projectSlug && (
                  <Link
                    href={`/projects/${t.projectSlug}/`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
                  >
                    Read the case study →
                  </Link>
                )}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
