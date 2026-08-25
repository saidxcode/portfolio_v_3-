import Link from "next/link";
import { ArrowUp, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-border-base bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <p className="font-semibold">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">
              Junior Data Analyst · Data Scientist — {profile.location}
            </p>
            <p className="mt-3 text-xs text-muted">
              Built with Next.js, Tailwind CSS and Framer Motion.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm sm:grid-cols-1">
            {[
              ["About", "#about"],
              ["Skills", "#skills"],
              ["Projects", "#projects"],
              ["Experience", "#experience"],
              ["Lab", "#lab"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="text-muted transition-colors hover:text-foreground">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-3 text-sm">
            <a
              href={profile.resumePath}
              download
              className="inline-flex items-center gap-2 font-medium text-accent hover:underline"
            >
              <Download className="h-4 w-4" aria-hidden /> Download resume (PDF)
            </a>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-muted hover:text-foreground">
              <Mail className="h-4 w-4" aria-hidden /> {profile.email}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-muted hover:text-foreground"
            >
              <GithubIcon className="h-4 w-4" /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-muted hover:text-foreground"
            >
              <LinkedinIcon className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border-base pt-6 text-xs text-muted">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <Link
            href="/"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-base px-3 transition-colors hover:bg-surface-2 hover:text-foreground"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden /> Back to top
          </Link>
        </div>
      </div>
    </footer>
  );
}
