import Link from "next/link";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <FileQuestion aria-hidden className="h-12 w-12 text-muted" />
      <p className="mt-6 font-mono text-sm text-accent">404</p>
      <h1 className="mt-2 text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 max-w-md text-muted">
        The page you are looking for does not exist or has moved. The case studies and resume are one
        click away.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-lg bg-accent px-5 text-sm font-medium text-white hover:bg-accent-strong"
        >
          Back to homepage
        </Link>
        <a
          href="/resume/Slimane-Mahi-CV.pdf"
          download
          className="inline-flex h-11 items-center rounded-lg border border-border-base px-5 text-sm font-medium hover:bg-surface-2"
        >
          Download resume
        </a>
      </div>
    </main>
  );
}
