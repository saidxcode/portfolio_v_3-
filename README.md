# Slimane Mahi — Data Analyst Portfolio

Recruiter-focused static portfolio for **Slimane Mahi**, Junior Data Analyst & Forecasting Specialist (Alger, DZ). Built to convert recruiters into resume downloads and case-study reads.

**Live:** `https://saidxcode.github.io/portfolio_v_3` (GitHub Pages) · **Alt:** Vercel

## Features

- Sticky nav with active-section indicator + mobile sheet
- Hero with mini production dashboard visual and animated KPI counters
- About, education & languages
- Tabbed Skill Matrix (evidence tooltips, no fake percentages)
- Filterable Projects showcase (3 case studies, metrics-first cards)
- Experience timeline
- **Interactive Production Analytics Lab** — synthetic 24-month dataset, client-side filtering, rolling mean/SD anomaly detection (z-score), control bands, KPI tiles, CSV export & summary copy. Pure browser, no backend.
- Contact with Web3Forms (honeypot, validation, fallback mailto) + resume download
- Dark/light theme (`next-themes`), Framer Motion, Recharts, Tailwind CSS v4, fully responsive & accessible

## Case Studies

| Project | Slug | Domain |
|---|---|---|
| Production KPI Command Centre & Anomaly Detection | `merinal-production-intelligence` | Pharma & Supply Chain |
| Demand Forecasting & Replenishment Engine | `kimland-demand-forecasting` | Inventory & Demand Planning |
| Customer Segmentation, Purchase Propensity & Promo-Budget Optimizer | `retail-segmentation-propensity` | ML & Operations Research |

All studies include: problem → methodology → challenges & solutions → impact → data disclosure. Metrics are placeholders until verified.

## Tech Stack

Next.js 16 (App Router, `output: export`, Turbopack), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Recharts, next-themes, Lucide, clsx/tailwind-merge.

## Getting Started

Prerequisites: Node.js 20.9+ LTS, npm 10+

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export -> out/
npm run lint
npx tsc --noEmit # typecheck
```

### Environment

Create `.env.local` for the contact form (optional — form falls back to mailto):

```
NEXT_PUBLIC_SITE_URL=https://saidxcode.github.io/portfolio_v_3
NEXT_PUBLIC_WEB3FORMS_KEY=your_key_here
```

### Static Export

`next.config.ts` is set to `output: 'export'` + `images.unoptimized` + `trailingSlash`. After `npm run build`, serve `out/` on any static host. `.nojekyll` is included for GitHub Pages.

## Project Structure

```
src/
  app/            # layout, page, projects/[slug], sitemap, robots, not-found
  components/
    layout/       # Nav, Footer, ThemeToggle, Providers
    sections/     # Hero, About, Skills, Projects, Experience, KpiLab, Contact
    charts/       # Recharts wrappers (lazy-loaded)
    ui/           # Reveal, Counter, CopyButton, BrandIcons
  data/           # profile, projects, skills, experience, languages
  lib/            # motion constants, analytics engine
  hooks/          # useActiveSection, useCopyToClipboard
public/
  resume/Slimane-Mahi-CV.pdf
  .nojekyll
```

Edit content in `src/data/*` — projects are typed records with slugs, metrics, stack groups, methodology, etc.

## Deployment

**Vercel:** Import repo → keep Next.js defaults → set env vars → Deploy.

**GitHub Pages:** Enable Actions as Pages source. Workflow builds with `npm run build` and publishes `out/`. Served from repository subpath — verify `resume` and asset paths load.

**Netlify:** Build `npm run build`, publish `out`.

## SEO & Accessibility

One H1 per page, semantic sections, sitemap/robots, Open Graph/Twitter, Person & CreativeWork JSON-LD, skip-to-content, keyboard nav, 44px targets, `prefers-reduced-motion`, 320px no-scroll, 200% zoom tested.

## Before Publishing

- Verify `src/data/profile.ts`: email spelling (`sliamnemahi100@gmail.com`), GitHub/LinkedIn, `siteUrl`
- Replace `REPLACE-ME` links in `src/data/projects.ts` (and artifact `href`s)
- Confirm metrics or keep as synthetic-data disclaimers
- Add real `NEXT_PUBLIC_WEB3FORMS_KEY`
- Submit `sitemap.xml` to Search Console

## License

Private portfolio — all rights reserved.
