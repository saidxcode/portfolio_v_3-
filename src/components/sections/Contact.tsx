"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Download, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { CopyButton } from "@/components/ui/CopyButton";

type Status = "idle" | "submitting" | "success" | "error";

const ROLES = ["Full-time", "Internship", "Contract", "Freelance", "Other"];

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [count, setCount] = useState(0);
  const [roleType, setRoleType] = useState(ROLES[0]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("role_type", roleType);

    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!key) {
      setStatus("error");
      setMessage("Form provider is not configured. Please use the email or phone buttons instead.");
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = (await res.json()) as { success?: boolean };
      if (json.success) {
        setStatus("success");
        form.reset();
        setCount(0);
      } else {
        throw new Error("Submission failed");
      }
    } catch {
      setStatus("error");
      setMessage(
        "The form could not be submitted. Please email me directly — I reply within 24 hours."
      );
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-border-base">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <p className="text-xs font-medium tracking-[0.12em] text-accent uppercase">Contact</p>
        <h2 id="contact-heading" className="mt-2 text-3xl font-semibold md:text-4xl">
          Let&apos;s talk about your data problems
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 rounded-xl border border-border-base bg-surface p-4">
                <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted">Email</p>
                  <a href={`mailto:${profile.email}`} className="truncate text-sm font-medium hover:text-accent hover:underline">
                    {profile.email}
                  </a>
                </div>
                <CopyButton text={profile.email} label="email address" />
              </li>
              <li className="flex items-center gap-3 rounded-xl border border-border-base bg-surface p-4">
                <Phone className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted">Phone</p>
                  <a href={`tel:${profile.phoneLink}`} className="text-sm font-medium hover:text-accent hover:underline">
                    {profile.phoneDisplay}
                  </a>
                </div>
                <CopyButton text={profile.phoneLink} label="phone number" />
              </li>
              <li className="flex items-center gap-3 rounded-xl border border-border-base bg-surface p-4">
                <MapPin className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                <div>
                  <p className="text-xs text-muted">Location</p>
                  <p className="text-sm font-medium">
                    {profile.location} · {profile.timezone}
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={profile.resumePath}
                download
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-white hover:bg-accent-strong"
              >
                <Download className="h-4 w-4" aria-hidden /> Download resume
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-base text-muted hover:bg-surface-2 hover:text-foreground"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-base text-muted hover:bg-surface-2 hover:text-foreground"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">{profile.responseNote}</p>
          </div>

          <form onSubmit={onSubmit} noValidate={false} className="rounded-xl border border-border-base bg-surface p-6">
            <input type="hidden" name="access_key" value={process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? ""} />
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Name *</span>
                <input name="name" required minLength={2} className="h-11 w-full rounded-lg border border-border-base bg-background px-3 text-sm" />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Email *</span>
                <input name="email" type="email" required className="h-11 w-full rounded-lg border border-border-base bg-background px-3 text-sm" />
              </label>
            </div>

            <label className="mt-4 block">
              <span className="mb-1 block text-sm font-medium">Company</span>
              <input name="company" className="h-11 w-full rounded-lg border border-border-base bg-background px-3 text-sm" />
            </label>

            <fieldset className="mt-4">
              <legend className="mb-1.5 text-sm font-medium">Role type</legend>
              <div className="flex flex-wrap gap-1.5">
                {ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRoleType(r)}
                    aria-pressed={roleType === r}
                    className={`h-9 rounded-md px-3 text-xs font-medium ${
                      roleType === r ? "bg-accent text-white" : "border border-border-base bg-background text-muted hover:text-foreground"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="mt-4 block">
              <span className="mb-1 flex justify-between text-sm font-medium">
                Message *
                <span className="font-mono text-xs text-muted">{count}/1000</span>
              </span>
              <textarea
                name="message"
                required
                minLength={10}
                maxLength={1000}
                rows={5}
                onChange={(e) => setCount(e.target.value.length)}
                className="w-full rounded-lg border border-border-base bg-background px-3 py-2 text-sm"
              />
            </label>

            <div aria-live="polite" role="status">
              {status === "success" && (
                <p className="mt-4 flex items-center gap-2 rounded-lg bg-success/10 p-3 text-sm text-success">
                  <CheckCircle2 className="h-4 w-4" aria-hidden /> Message sent. I will get back to you within 24 hours.
                </p>
              )}
              {status === "error" && (
                <p className="mt-4 flex items-start gap-2 rounded-lg bg-danger/10 p-3 text-sm text-danger">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {message}{" "}
                  <a href={`mailto:${profile.email}`} className="font-semibold underline">Email me directly</a>.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-accent text-sm font-semibold text-white transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden /> Send message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
