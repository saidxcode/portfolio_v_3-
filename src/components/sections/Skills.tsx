"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { learning, skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/Reveal";

function Level({ level }: { level: number }) {
  return (
    <span className="flex items-center gap-1" role="img" aria-label={`Proficiency ${level} of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          aria-hidden
          className={`h-1.5 w-4 rounded-full ${i <= level ? "bg-accent" : "bg-surface-2"}`}
        />
      ))}
    </span>
  );
}

export function Skills() {
  const [active, setActive] = useState(skillCategories[0].id);
  const current = skillCategories.find((c) => c.id === active)!;

  return (
    <section id="skills" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          eyebrow="Skill matrix"
          title="Tools with evidence, not percentages"
          description="Every skill below is backed by work you can read about in the case studies — no invented proficiency scores."
        />

        <div role="tablist" aria-label="Skill categories" className="flex flex-wrap gap-2">
          {skillCategories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={active === c.id}
              aria-controls={`skill-panel-${c.id}`}
              id={`skill-tab-${c.id}`}
              onClick={() => setActive(c.id)}
              className={`h-10 rounded-lg px-4 text-sm font-medium transition-colors ${
                active === c.id
                  ? "bg-accent text-white"
                  : "border border-border-base text-muted hover:bg-surface-2 hover:text-foreground"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            id={`skill-panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`skill-tab-${current.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {current.skills.map((s) => (
              <div
                key={s.name}
                title={s.evidence}
                className="group rounded-xl border border-border-base bg-surface p-4 transition-colors hover:bg-surface-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold">{s.name}</h3>
                  <Level level={s.level} />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">{s.evidence}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-border-base p-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-muted uppercase">
            <Sparkles className="h-3.5 w-3.5 text-warning" aria-hidden /> Currently learning
          </span>
          {learning.map((t) => (
            <span key={t} className="rounded-md border border-border-base bg-background px-2.5 py-1 text-xs font-mono">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
