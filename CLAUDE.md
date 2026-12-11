# CLAUDE.md

Dies ist ein **Claude-Code-First Repo-Template** für Next.js-/Vercel-/Supabase-Projekte. Die gesamte Projekt-Konfiguration, Regeln, Agents und Workflows liegen in `.claude/`.

## Erste Schritte (für Claude)

Beim Start einer neuen Session:

1. Diese Datei ist dein Einstieg — sie indexiert auf `.claude/`.
2. `.claude/README.md` enthält den Gesamtüberblick.
3. `.claude/start/` enthält Onboarding-Dokumente für das Projekt.
4. Hooks aus `.claude/settings.json` feuern automatisch (Git-Status via SessionStart, destruktive-Command-Blocker via PreToolUse).

## Projekt-Identität

- **Projekt**: Fosure Candles
- **Domain**: lp.fosurecandles.com
- **Scope**: landingpage
- **Beschreibung**: Landingpages für Fosure Candles, ein junges Dufthaus aus Deutschland mit handgefertigten Duftkerzen in minimalistischem Design. Sie leiten Traffic in den Shopify-Shop (fosurecandles.com). Außerdem entstehen hier Produktbilder und die Marketing-Strategie. Zielgruppe: noch offen.
- **Status**: Prototyp

## Die `.claude/`-Struktur (Kurzindex)

| Ordner       | Zweck                                          | Einstieg                            |
| ------------ | ---------------------------------------------- | ----------------------------------- |
| `agents/`    | 24 Sub-Agents (Persönlichkeiten)               | `.claude/agents/README.md`          |
| `commands/`  | 17 Slash-Commands                              | `.claude/commands/README.md`        |
| `rules/`     | 12 Projektweite Normen                         | `.claude/rules/README.md`           |
| `skills/`    | 20 Playbooks (6 eigen + 14 Superpowers-Plugin) | `.claude/skills/README.md`          |
| `techstack/` | 33 Tool-Referenzen                             | `.claude/techstack/README.md`       |
| `hooks/`     | Event-Reaktionen + Scripts                     | `.claude/hooks/README.md`           |
| `start/`     | Onboarding & Workflow                          | `.claude/start/project-overview.md` |

## Standard-Stack

- **Runtime**: Node 24 LTS, pnpm 12 (via Corepack)
- **Framework**: Next.js (App Router, Server Components)
- **Sprache**: TypeScript strict
- **UI**: Tailwind + shadcn/ui + lucide-react + Motion
- **Forms**: react-hook-form + Zod
- **DB**: Supabase (mit RLS als Default)
- **AI**: Vercel AI SDK (v7) + AI Gateway
- **Hosting**: Vercel
- **Testing**: Vitest + React Testing Library + Playwright
- **Observability**: Sentry + Vercel Analytics

Vollständig in `.claude/start/project-overview.md` und `.claude/techstack/README.md`.

## Arbeitsweise

### Kern-Commands

- `/plan <feature>` — Spec + Implementierungsplan
- `/build` — Plan umsetzen (Code + Tests)
- `/review` — Diff-Review
- `/debug <bug>` — Root-Cause + Fix + Regression
- `/ship` — Release-Readiness-Checkliste

### Bei Zweifel

- Falls Task unklar: **eine** Rückfrage, dann vorgehen
- Falls Plan fehlt für nicht-trivialen Task: User auf `/plan` hinweisen
- Falls Regel-Verstoß droht: Rule zitieren und Alternative vorschlagen

### Regel-Kompass (Kurzfassung)

- **TDD als Default** (`.claude/rules/testing.md`)
- **RLS ist Pflicht** bei neuen Supabase-Tabellen (`.claude/rules/security.md`)
- **Zod an Boundaries** — Server Actions, API-Routes, Webhooks (`.claude/rules/security.md`)
- **Conventional Commits** + Squash-Merge + keine Commits auf `main` (`.claude/rules/git-workflow.md`)
- **Kebab-case** Dateien, Named Exports, keine `any` (`.claude/rules/coding-standards.md`)
- **Server Components** by default, `"use client"` nur wenn nötig (`.claude/rules/architecture.md`)
- **BFSG/WCAG AA** — a11y ist nicht optional (`.claude/rules/accessibility.md`)
- **Keine PII in Logs** (`.claude/rules/security.md`, `.claude/rules/observability.md`)

## Aktive Hooks

Siehe `.claude/settings.json`:

- Destruktive Bash-Commands werden geblockt (`rm -rf /`, `git push --force main`, etc.)
- `.env*`, `*.pem`, `credentials.*` können nicht von dir geschrieben werden
- Bei Session-Start bekommst du Git-Branch, Changes und letzte Commits als Kontext

## Agents im Überblick

**Strategie & Exploration**: `brainstormer`, `challenger`, `researcher`
**Planung**: `spec-writer`, `plan-writer`, `plan-reviewer`, `code-planner`, `design-planner`
**Umsetzung**: `plan-executor`, `code-writer`, `design-writer`, `test-writer`, `refactorer`, `prompt-writer`, `debugger`
**Review & Audit**: `code-reviewer`, `design-reviewer`, `design-auditor`, `system-auditor`, `security-auditor`, `qa-tester`
**Release & Kommunikation**: `release-manager`, `docs-writer`, `explainer`

Details und Abgrenzungen: `.claude/agents/README.md`.

## Wichtig

- **Antworte auf Deutsch** — das ist die Projekt-Sprache. Code-Identifier bleiben englisch.
- **Nie direkt auf `main`** — Feature-Branch via `feat/`, `fix/`, `chore/` prefix.
- **Keine Commits ohne Freigabe** — Claude committet nur, wenn User explizit darum bittet.
- **Scope halten** — keine „während-ich-dran-bin"-Refactorings.
- **Verifikation vor „fertig"** — `pnpm typecheck`, `pnpm lint`, `pnpm test`.

## Siehe auch

- `.claude/start/workflow.md` — Tagesgeschäft
- `.claude/start/definition-of-done.md` — wann ist ein Change „fertig"
- `.claude/README.md` — Gesamtüberblick
