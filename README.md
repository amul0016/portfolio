# Amul Dhote — Portfolio

A premium, ATS-friendly, responsive developer portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Tech stack

- Next.js 15 + React 18 + TypeScript
- Tailwind CSS (custom dark glassmorphism theme, blue/purple gradient tokens)
- Framer Motion for scroll reveals, hover, and page-load animations
- lucide-react for icons
- Zero external UI libraries — fully self-contained components

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before you deploy — checklist

1. **Resume**: add your real PDF at `public/resume.pdf` (replace `public/RESUME_PLACEHOLDER.txt`).
2. **Open Graph image**: add a 1200×630 image at `public/og-image.png` for social share previews.
3. **Site URL**: update `siteUrl` in `lib/data.ts` to your real deployed domain (used for metadata, sitemap, robots.txt, and JSON-LD).
4. **Content**: all copy (name, projects, skills, education, contact info) lives in `lib/data.ts` — edit once, it updates everywhere.
5. **Contact form**: `app/api/contact/route.ts` currently validates and logs submissions only. Wire it to a real email provider (e.g. [Resend](https://resend.com), SendGrid, or SMTP via Nodemailer) using environment variables for API keys — see the comment in that file for an example.

## Project structure

```
app/
  layout.tsx        Root layout: fonts, metadata, JSON-LD, theme init
  page.tsx           Assembles all sections
  globals.css        Design tokens, glassmorphism utilities, a11y
  sitemap.ts         Auto-generated sitemap.xml
  robots.ts          Auto-generated robots.txt
  manifest.ts         Web app manifest
  api/contact/route.ts  Contact form handler
components/
  Navbar.tsx, Footer.tsx, ThemeProvider.tsx, ThemeToggle.tsx
  ParticleBackground.tsx   Signature animated node/graph background
  BackToTop.tsx
  sections/           Hero, About, Skills, Projects, Education, Certifications, Contact
  ui/                 GlassCard, SectionHeading, AnimatedSection, SkillBar, TypingText, ProjectCard
lib/
  data.ts             All site content (single source of truth)
  utils.ts            Small helpers
```

## Design notes

- **Palette**: near-black base (`#05050b`–`#161629`) with a blue → purple → cyan gradient (`#3b82f6` / `#8b5cf6` / `#22d3ee`) used sparingly for accents, gradient text, and glow shadows.
- **Type**: Space Grotesk (display/headings), Inter (body copy), JetBrains Mono (labels, tags, stats) — the mono face nods to the developer/technical subject matter.
- **Signature element**: a quiet animated node-and-connection canvas in the hero, echoing full-stack "systems" and AI "graphs" rather than a generic particle blob.
- Respects `prefers-reduced-motion` throughout (animations shorten/disable automatically).

## Accessibility & SEO

- Semantic landmarks, skip-to-content link, visible focus rings, aria-labels on icon-only buttons.
- Full `Metadata` API usage: titles, description, Open Graph, Twitter card, canonical URL, robots directives.
- JSON-LD `Person` structured data for richer search results.
- Auto-generated `sitemap.xml`, `robots.txt`, and `manifest.json`.
- Semantic, keyword-rich, plain-text content structure (headings + lists) so ATS parsers and screen readers read the same clean text a recruiter would.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Import the repo at https://vercel.com/new.
3. Framework preset: **Next.js** (auto-detected). No environment variables are required unless you wire up the contact form to an email provider.
4. Deploy — Vercel builds and hosts it automatically on every push.

## Scripts

- `npm run dev` — start local dev server
- `npm run build` — production build
- `npm run start` — run the production build locally
- `npm run lint` — run ESLint
