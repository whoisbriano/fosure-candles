# Project Overview

## Was ist dieses Template?
Ein **Claude-Code-First Repo-Template** für moderne Web-Apps und Landingpages auf dem Vercel-Ökosystem. Es bringt eine strukturierte `.claude/`-Umgebung mit, in der Agents, Commands, Rules, Skills und Techstack-Referenzen zusammenarbeiten, damit Claude konsistent und produktiv Code baut.

## Für wen?
- Solo-Developer oder kleine Teams, die **AI-gestützt** entwickeln (Claude Code, Codex)
- Projekte mit **Next.js + Vercel + Supabase**-Basis-Stack
- Produkte mit **Landingpage + Web-App**-Charakter, optional mit AI-Features
- Fokus DE/EU (GDPR, BFSG-Relevanz eingebaut)

## Standard-Stack

### Runtime & Framework
- **Next.js** (App Router, Server Components, Server Actions)
- **TypeScript** (strict)
- **pnpm 12** als Paketmanager (via Corepack, Einstellungen in `pnpm-workspace.yaml`)
- **Node 24 LTS**

### UI
- **Tailwind CSS** + **shadcn/ui**
- **lucide-react** (Icons)
- **Motion** (Animation, ehemals Framer Motion — Paket `motion`)
- **react-hook-form** + **Zod** (Forms & Validation)

### Datenbank & Auth
- **Supabase** (Postgres + Auth + Storage + Realtime)
- **Row Level Security** als Default (Berechtigungen in DB, nicht nur Code)

### Content (optional)
- **Sanity** für redaktionellen Content

### AI
- **Vercel AI SDK** (v7)
- **Vercel AI Gateway** (Provider-Routing, Observability)

### Hosting & Deployment
- **Vercel** (Auto-Preview, Fluid Compute)
- **GitHub** + **GitHub Actions** (CI-Gate)

### Qualität & Betrieb
- **Vitest** (Unit/Integration) + **Playwright** (E2E)
- **ESLint** + **Prettier** (+ `prettier-plugin-tailwindcss`)
- **Husky** + **lint-staged** + **commitlint** (Conventional Commits)
- **Sentry** (Errors) + **Vercel Analytics + Speed Insights** (CWV)
- **t3-env** (typsichere Env-Vars)
- **next-sitemap** (SEO)
- **vanilla-cookieconsent** (GDPR)
- **date-fns** (Datum)

### Automation (optional)
- **n8n** für Workflow-Automation

## Was dieses Template **nicht** ist
- Kein reines Starter-Repo mit fertigem App-Code — der Fokus liegt auf der `.claude/`-Struktur
- Kein Best-of-All-Worlds — bewusste Entscheidungen (z.B. Supabase statt Firebase, Next.js App Router statt Pages)
- Kein Enterprise-Framework — passt für kleine bis mittlere Projekte, nicht für 100-Personen-Teams

## Verzeichnisstruktur (`.claude/`)
```
.claude/
├── agents/         24 Sub-Agent-Definitionen (Brainstormer, Plan-Writer, Code-Reviewer, ...)
├── commands/       17 Slash-Commands (/plan, /build, /review, /ship, ...)
├── rules/          12 projektweite Regeln (Coding, Git, Testing, Security, a11y, SEO, Perf, ...)
├── skills/         20 Skills (4 projekt-eigen + 14 Superpowers + 2 weitere)
├── techstack/      33 Tool-Referenzen (je ein Tool = eine MD-Datei)
├── hooks/          Hook-Docs + aktive Scripts für Claude-Events
├── start/          Onboarding (du bist hier)
└── settings.json   Claude-Code-Konfiguration (Hooks aktiv)
```

## Philosophie
- **Klarheit über Cleverness** — Laien-Erklärungen in Rules, scharfe Agent-Abgrenzungen
- **Konventionen > Konfiguration** — wo möglich entscheiden, was Standard ist
- **Tests fangen Fehler, nicht Reviews** — TDD-Default, aber pragmatisch
- **Security im Code, nicht als Add-On** — RLS, Zod-Boundaries, t3-env als Default
- **Production-Ready by Default** — Monitoring, Analytics, Cookie-Consent, Rollback-Plan

## Nächste Schritte
- `getting-started.md` — wie du mit diesem Template ein Projekt startest
- `workflow.md` — wie du mit Claude, Agents, Commands tagtäglich arbeitest
- `architecture.md` — wie die `.claude/`-Struktur selbst aufgebaut ist
- `definition-of-done.md` — wann ein Change „fertig" ist
