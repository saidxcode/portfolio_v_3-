"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { projectFilters, projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/Reveal";

const ACCENT: Record<string, { chip: string; metric: string }> = {
  indigo: {
    chip: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    metric: "text-indigo-600 dark:text-indigo-400",
  },
  cyan: {
    chip: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    metric: "text-cyan-600 dark:text-cyan-400",
  },
  violet: {
    chip: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    metric: "text-violet-600 dark:text-violet-400",
  },
};

export function Projects() {
  const [filter, setFilter] = useState("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.filters.includes(filter))),
    [filter]
  );

  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          eyebrow="Case studies"
          title="Projects that changed an operational decision"
          description="Each case study covers the problem, the pipeline, the method and the measurable result — written to survive a technical interview."
        />

        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Project filters" className="flex flex-wrap gap-2">
            {projectFilters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`h-9 rounded-lg px-3.5 text-sm font-medium transition-colors ${
                  filter === f
                    ? "bg-accent text-white"
                    : "border border-border-base bg-background text-muted hover:bg-surface-2 hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="ml-auto text-sm text-muted">
            Showing {visible.length} of {projects.length} case studies
          </p>
        </div>

        <motion.ul layout className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => {
              const accent = ACCENT[p.accent];
              const featured = p.metrics.filter((m) => m.featured);
              return (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                >
                  <article className="group flex h-full flex-col rounded-xl border border-border-base bg-background p-6 transition-shadow hover:shadow-md">
                    <span
                      className={`inline-flex w-fit rounded-md px-2 py-1 text-xs font-medium ${accent.chip}`}
                    >
                      {p.domain}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold leading-snug">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.tagline}</p>

                    <dl className="mt-5 grid grid-cols-2 gap-3 rounded-lg bg-surface p-3.5">
                      {featured.map((m) => (
                        <div key={m.label}>
                          <dd className={`font-mono text-xl font-bold tabular-nums ${accent.metric}`}>
                            {m.value}
                          </dd>
                          <dt className="mt-0.5 text-[11px] leading-tight text-muted">{m.label}</dt>
                        </div>
                      ))}
                    </dl>

                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                      {p.tags.map((t) => (
                        <li key={t} className="rounded-md border border-border-base px-2 py-0.5 text-[11px] text-muted">
                          {t}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex items-center justify-between border-t border-border-base pt-4">
                      <Link
                        href={`/projects/${p.slug}/`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                      >
                        Read case study
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </Link>
                      {p.artifacts[0] && (
                        <a
                          href={p.artifacts[0].href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-surface-2 hover:text-foreground"
                          aria-label={`${p.title} external artifact`}
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden />
                        </a>
                      )}
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
