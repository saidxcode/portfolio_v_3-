import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { getAdjacentProjects, getProject, projects } from "@/data/projects";
import { profile } from "@/data/profile";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.seoTitle,
    description: project.seoDescription,
    openGraph: {
      title: `${project.seoTitle} — ${profile.name}`,
      description: project.seoDescription,
      type: "article",
    },
    twitter: { card: "summary", title: project.seoTitle, description: project.seoDescription },
  };
}

const ACCENT_TEXT: Record<string, string> = {
  indigo: "text-indigo-600 dark:text-indigo-400",
  cyan: "text-cyan-600 dark:text-cyan-400",
  violet: "text-violet-600 dark:text-violet-400",
};

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();
  const { prev, next } = getAdjacentProjects(slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.seoDescription,
    url: `${profile.siteUrl}/projects/${project.slug}/`,
    author: { "@type": "Person", name: profile.name, url: profile.siteUrl },
    keywords: [...project.tags, ...project.stackGroups.flatMap((s) => s.items)].join(", "),
    genre: project.domain,
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-100 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="flex-1 pt-16">
        <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="hover:text-accent hover:underline">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/#projects" className="hover:text-accent hover:underline">Projects</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="truncate font-medium text-foreground">{project.domain}</li>
            </ol>
          </nav>

          <header className="mt-8">
            <p className={`text-sm font-medium ${ACCENT_TEXT[project.accent]}`}>
              {project.domain} · {project.role} · {project.timeframe}
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-balance md:text-4xl">{project.title}</h1>
            <p className="mt-3 max-w-2xl text-lg text-muted">{project.tagline}</p>
          </header>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-border-base bg-surface p-4">
                <dd className={`font-mono text-2xl font-bold tabular-nums ${m.featured ? ACCENT_TEXT[project.accent] : ""}`}>
                  {m.value}
                </dd>
                <dt className="mt-1 text-xs font-medium">{m.label}</dt>
                {m.note && <p className="mt-0.5 text-[11px] leading-snug text-muted">{m.note}</p>}
              </div>
            ))}
          </dl>

          <section aria-labelledby="problem-h" className="mt-12">
            <h2 id="problem-h" className="text-xl font-semibold">The problem</h2>
            <p className="mt-3 leading-relaxed text-muted max-w-prose">{project.problem}</p>
            <p className="mt-4 rounded-xl border-l-4 border-accent bg-surface p-4 text-sm font-medium max-w-prose">
              Business question: {project.businessQuestion}
            </p>
          </section>

          <section aria-labelledby="context-h" className="mt-10">
            <h2 id="context-h" className="text-xl font-semibold">Context &amp; constraints</h2>
            <ul className="mt-3 space-y-2 max-w-prose text-muted">
              {project.context.map((c) => (
                <li key={c} className="flex gap-2.5 leading-relaxed">
                  <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {c}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="stack-h" className="mt-10">
            <h2 id="stack-h" className="text-xl font-semibold">Technology stack</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.stackGroups.map((g) => (
                <div key={g.group} className="rounded-xl border border-border-base p-4">
                  <h3 className="text-xs font-medium tracking-[0.12em] text-muted uppercase">{g.group}</h3>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {g.items.map((i) => (
                      <li key={i} className="rounded-md bg-surface px-2 py-0.5 font-mono text-xs">{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="method-h" className="mt-10">
            <h2 id="method-h" className="text-xl font-semibold">Methodology</h2>
            <ol className="mt-5 space-y-0">
              {project.methodology.map((step, i) => (
                <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                  <div className="flex flex-col items-center">
                    <span
                      aria-hidden
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                        i === 0 ? "bg-accent text-white" : "border border-border-base bg-surface text-accent"
                      }`}
                    >
                      {i + 1}
                    </span>
                    {i < project.methodology.length - 1 && (
                      <span aria-hidden className="w-px flex-1 bg-border-base" />
                    )}
                  </div>
                  <div className="pb-1">
                    <h3 className="font-medium">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted max-w-prose">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="challenges-h" className="mt-10 overflow-x-auto">
            <h2 id="challenges-h" className="text-xl font-semibold">Challenges &amp; solutions</h2>
            <table className="mt-4 w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-base">
                  <th scope="col" className="w-2/5 px-3 py-2.5 text-xs tracking-wide text-muted uppercase font-medium">Challenge</th>
                  <th scope="col" className="px-3 py-2.5 text-xs tracking-wide text-muted uppercase font-medium">Solution</th>
                </tr>
              </thead>
              <tbody>
                {project.challenges.map((c) => (
                  <tr key={c.challenge} className="border-b border-border-base last:border-0 align-top">
                    <td className="px-3 py-3 font-medium">{c.challenge}</td>
                    <td className="px-3 py-3 text-muted">{c.solution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section aria-labelledby="impact-h" className="mt-10">
            <h2 id="impact-h" className="text-xl font-semibold">Business impact</h2>
            <ul className="mt-3 space-y-2 max-w-prose text-muted">
              {project.impact.map((i) => (
                <li key={i} className="flex gap-2.5 leading-relaxed">
                  <ArrowRight aria-hidden className="mt-1 h-3.5 w-3.5 shrink-0 text-success" />
                  {i}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="artifacts-h" className="mt-10">
            <h2 id="artifacts-h" className="text-xl font-semibold">Artifacts</h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {project.artifacts.map((a) => (
                <li key={a.label}>
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-border-base px-4 text-sm font-medium hover:bg-surface-2"
                  >
                    {a.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <aside className="mt-12 rounded-xl border border-dashed border-warning/50 bg-warning/5 p-4 text-sm leading-relaxed">
            <strong>Data disclosure:</strong> {project.dataNote}
          </aside>

          <nav aria-label="Project navigation" className="mt-14 grid gap-3 border-t border-border-base pt-8 sm:grid-cols-2">
            {prev ? (
              <Link href={`/projects/${prev.slug}/`} className="group rounded-xl border border-border-base p-4 hover:bg-surface-2">
                <span className="flex items-center gap-1.5 text-xs text-muted"><ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Previous</span>
                <span className="mt-1 block text-sm font-semibold group-hover:text-accent">{prev.title}</span>
              </Link>
            ) : (
              <span aria-hidden />
            )}
            {next ? (
              <Link href={`/projects/${next.slug}/`} className="group rounded-xl border border-border-base p-4 text-right hover:bg-surface-2 sm:col-start-2">
                <span className="flex items-center justify-end gap-1.5 text-xs text-muted">Next <ArrowRight className="h-3.5 w-3.5" aria-hidden /></span>
                <span className="mt-1 block text-sm font-semibold group-hover:text-accent">{next.title}</span>
              </Link>
            ) : (
              <span aria-hidden />
            )}
          </nav>
        </article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </main>
      <Footer />
    </>
  );
}
