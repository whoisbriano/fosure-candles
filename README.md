# Adicts Tech Template 2026

Claude-Code-First Repo-Template für moderne Web-Apps und Landingpages auf dem Vercel-Ökosystem. Kommt mit einer vollständigen `.claude/`-Wissensbasis (Agents, Commands, Rules, Skills, Techstack-Referenzen, Hooks) und einer minimalen Next.js-Basis, die `pnpm install && pnpm dev` sofort starten lässt.

> Internes Adicts-Template. Siehe `LICENSE` für Nutzungsbedingungen.

## Stack auf einen Blick

| Ebene         | Tool                                                                       |
| ------------- | -------------------------------------------------------------------------- |
| Runtime       | Node.js 24, pnpm 12 (via Corepack)                                         |
| Framework     | Next.js (App Router, Server Components, Server Actions), TypeScript strict |
| UI            | Tailwind CSS, shadcn/ui, lucide-react, Motion                              |
| Forms         | react-hook-form + Zod                                                      |
| DB & Auth     | Supabase (Postgres + Auth + Storage + Realtime) mit RLS als Default        |
| CMS           | Sanity v4 (eingebettetes Studio unter `/studio`)                           |
| AI            | Vercel AI SDK v7 + Vercel AI Gateway                                       |
| Hosting       | Vercel (Preview + Production, Fluid Compute)                               |
| Testing       | Vitest + React Testing Library, Playwright für E2E                         |
| Quality       | ESLint, Prettier (+ Tailwind-Plugin), Husky, lint-staged, commitlint       |
| Observability | Sentry, Vercel Analytics + Speed Insights                                  |
| Env           | t3-env (typsichere Vars, Build-Time-Validierung)                           |

Vollständig dokumentiert in `.claude/techstack/README.md`.

## Setup

```bash
# 1. Repo aus Template erstellen
gh repo create mein-projekt --template adicts/Adicts-Tech-Template-2026 --private --clone
cd mein-projekt

# 2. Dependencies installieren (pnpm-Version kommt via Corepack aus package.json)
corepack enable
pnpm install

# 3. Env lokal anlegen
cp .env.example .env.local
# Werte eintragen (siehe env.ts für Schema)

# 4. Supabase lokal starten (optional)
supabase start

# 5. Dev-Server
pnpm dev
```

Details in `.claude/start/getting-started.md`.

## Arbeiten mit Claude Code

```bash
claude
```

Claude liest automatisch `CLAUDE.md` und hat damit die volle `.claude/`-Struktur im Kontext. Slash-Commands:

| Command           | Zweck                              |
| ----------------- | ---------------------------------- |
| `/plan <feature>` | Spec + Implementierungsplan        |
| `/build`          | Plan umsetzen (Code + Tests)       |
| `/review`         | Diff-Review                        |
| `/debug <bug>`    | Root-Cause + Fix + Regression-Test |
| `/ship`           | Release-Readiness-Checkliste       |

Alle Commands: `.claude/commands/README.md` · Alle Agents: `.claude/agents/README.md`

## Arbeiten mit Codex

Codex-CLI nutzt `CODEX.md` + `.codex/` als Pendant. Die `.claude/`-Inhalte sind referenziert — Regeln gelten für beide Agents.

## Projekt-Struktur

```
.
├── CLAUDE.md              Einstieg für Claude Code
├── CODEX.md               Einstieg für OpenAI Codex
├── .claude/               Claude-Konfiguration (Agents, Commands, Rules, Skills)
├── .codex/                Codex-Konfiguration
├── app/                   Next.js App Router (Server Components)
├── components/            UI-Komponenten (shadcn + Feature-Gruppen)
├── lib/                   Utils, Clients (Supabase, Sanity), Env
├── sanity/                Sanity-Schemas + Desk-Config
├── supabase/              Migrations + Config
├── public/                Statische Assets (Bilder, Fonts, Videos)
├── e2e/                   Playwright-Tests
└── .github/workflows/     CI (Lint + Typecheck + Test + Build)
```

## Scripts

| Script           | Zweck                             |
| ---------------- | --------------------------------- |
| `pnpm dev`       | Next.js Dev-Server mit Turbopack  |
| `pnpm build`     | Production-Build                  |
| `pnpm start`     | Production-Server lokal           |
| `pnpm lint`      | ESLint über alle relevanten Files |
| `pnpm typecheck` | TypeScript ohne Emit              |
| `pnpm test`      | Vitest (Unit + Integration)       |
| `pnpm test:e2e`  | Playwright-E2E                    |
| `pnpm format`    | Prettier --write                  |

## Pflicht nach Template-Fork

- [ ] `package.json` → `name` anpassen
- [ ] `CLAUDE.md` → Projekt-Identität-Block ausfüllen (Z. 14–20)
- [ ] `CODEX.md` → ebenso
- [ ] `.env.local` befüllen (siehe `env.ts` für Schema)
- [ ] Supabase-Projekt anlegen und linken
- [ ] Sanity-Projekt anlegen (Studio unter `/studio` öffnet nach Konfig)
- [ ] Vercel-Projekt linken + Env `ENABLE_EXPERIMENTAL_COREPACK=1` setzen (sonst wählt Vercel pnpm 9/10 statt der gepinnten Version)
- [ ] Branch-Protection auf `main` aktivieren

Siehe `.claude/start/getting-started.md` für den vollen Onboarding-Walkthrough.

## Lizenz

Copyright © 2026 Adicts. All rights reserved. Siehe `LICENSE`.
