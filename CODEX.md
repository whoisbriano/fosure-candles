# CODEX.md

Dies ist ein **Codex-fähiges Repo-Template** für Next.js-/Vercel-/Supabase-Projekte. Der Codex-spezifische Arbeitskontext liegt in `.codex/`, die projektweiten Standards und der tiefe Projektkontext liegen in `.claude/`.

## Erste Schritte (für Codex)

Beim Start einer neuen Session:

1. Diese Datei ist dein Einstieg.
2. `.codex/README.md` enthält den Codex-spezifischen Überblick.
3. `.codex/start/` enthält Einstieg, Workflow und Definition of Done.
4. `.claude/rules/` ist die Primärquelle für verbindliche Standards.
5. `.claude/start/` enthält den detaillierten Projekt- und Prozesskontext.

## Projekt-Identität

- **Projekt**: Fosure Candles
- **Domain**: lp.fosurecandles.com
- **Scope**: landingpage
- **Beschreibung**: Landingpages für Fosure Candles, ein junges Dufthaus aus Deutschland mit handgefertigten Duftkerzen in minimalistischem Design. Sie leiten Traffic in den Shopify-Shop (fosurecandles.com). Außerdem entstehen hier Produktbilder und die Marketing-Strategie. Zielgruppe: noch offen.
- **Status**: Prototyp

## Die `.codex/`-Struktur (Kurzindex)

| Ordner       | Zweck                                  | Einstieg                          |
| ------------ | -------------------------------------- | --------------------------------- |
| `start/`     | Einstieg, Workflow, Done-Kriterien     | `.codex/start/getting-started.md` |
| `rules/`     | Index auf bindende Projektregeln       | `.codex/rules/README.md`          |
| `playbooks/` | Wiederkehrende Arbeitsmuster für Codex | `.codex/playbooks/README.md`      |

## Verhältnis zu `.claude/`

- `.codex/` enthält die **Codex-taugliche Arbeitsoberfläche**.
- `.claude/rules/` enthält die **verbindlichen Standards**.
- `.claude/start/` enthält den **detaillierten Projektkontext**.
- `.claude/agents/` und `.claude/commands/` sind nützlich als Referenz für gute Zerlegung, aber nicht das Laufzeitmodell für Codex.

## Standard-Workflow

- Nicht-trivialer Task: erst planen, dann bauen.
- Bug: reproduzieren, Root Cause isolieren, fixen, Regression absichern.
- Refactor: nur mit Safety-Net.
- Review: Findings priorisiert nach Severity.
- Release: nie ohne Readiness-Check und Rollback-Pfad.

Details in:

- `.codex/start/workflow.md`
- `.codex/playbooks/planning.md`
- `.codex/playbooks/build.md`
- `.codex/playbooks/review.md`
- `.codex/playbooks/debugging.md`
- `.codex/playbooks/testing.md`
- `.codex/playbooks/release.md`

## Regel-Kompass (Kurzfassung)

- **TDD als Default** (`.claude/rules/testing.md`)
- **RLS ist Pflicht** bei neuen Supabase-Tabellen (`.claude/rules/security.md`)
- **Zod an Boundaries** — Server Actions, API-Routes, Webhooks (`.claude/rules/security.md`)
- **Conventional Commits** + keine Commits auf `main` (`.claude/rules/git-workflow.md`)
- **Kebab-case** Dateien, Named Exports, keine `any` ohne Grund (`.claude/rules/coding-standards.md`)
- **Server Components** by default, `"use client"` nur wenn nötig (`.claude/rules/architecture.md`)
- **WCAG AA / BFSG** sind nicht optional (`.claude/rules/accessibility.md`)
- **Keine PII in Logs** (`.claude/rules/security.md`, `.claude/rules/observability.md`)

## Wichtig

- **Antworte auf Deutsch** — das ist die Projekt-Sprache. Code-Identifier bleiben englisch.
- **Scope halten** — keine „während-ich-dran-bin"-Refactorings.
- **Keine Commits ohne Freigabe**.
- **Verifikation vor „fertig"** — mindestens `pnpm typecheck`, `pnpm lint`, `pnpm test` je nach Scope.
- **Rules schlagen Gewohnheit** — bei Konflikten gelten die dokumentierten Projektregeln.

## Siehe auch

- `.codex/README.md` — Codex-Überblick
- `.codex/start/workflow.md` — Arbeitsfluss
- `.codex/start/definition-of-done.md` — wann ein Change fertig ist
- `.claude/start/project-overview.md` — Projekt- und Stack-Kontext
- `.claude/rules/README.md` — vollständiger Regelindex
