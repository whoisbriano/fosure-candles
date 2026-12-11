# Workflow

Tagesgeschäft mit Claude: welcher Command, welcher Agent, welche Kette — je nach Situation.

## Commands-Map

| Situation | Command | Delegiert an |
|-----------|---------|--------------|
| Idee explorieren | `/brainstorm` | `brainstormer` |
| Strategie hinterfragen | `/challenge` | `challenger` |
| Fakten recherchieren | `/research` | `researcher` |
| Feature spezifizieren | `/spec` | `spec-writer` |
| Plan schreiben | `/plan` | `spec-writer` → `plan-writer` → `plan-reviewer` |
| Code bauen | `/build` | `code-writer` + `test-writer` (+ `design-writer`) |
| Tests schreiben | `/test` | `test-writer` |
| Bug lösen | `/debug` | `debugger` |
| Code refactoren | `/refactor` | `refactorer` |
| UI bearbeiten | `/design <phase>` | `design-*` (plan/build/review/audit) |
| Code reviewen | `/review` | `code-reviewer` (+ design/security bei Bedarf) |
| System auditieren | `/audit <scope>` | `system/security/design-auditor` |
| Manuelle QA | `/qa` | `qa-tester` |
| LLM-Prompt schreiben | `/prompt` | `prompt-writer` |
| Release vorbereiten | `/ship` | `release-manager` + `pre-ship-checklist`-Skill |
| Etwas erklären | `/explain` | `explainer` |
| Doku schreiben | `/document` | `docs-writer` |

## Typische Ketten

### Neues Feature (Full-Flow)
```
/brainstorm  → Ideen sammeln (wenn noch unscharf)
/challenge   → „sollen wir das bauen?" (wenn groß/teuer)
/spec        → Akzeptanzkriterien fixieren
/plan        → technischer Plan
/build       → Code + Tests umsetzen
/review      → Diff-Review
/qa          → Abnahme gegen Spec
/ship        → Release vorbereiten
```

### Bug-Fix
```
/debug       → Repro + Root Cause + Fix + Regression-Test
/review      → Review vor Merge (optional, bei größeren Fixes)
```

### Refactor
```
/test        → Safety-Net schaffen (falls Tests fehlen)
/refactor    → verhaltensneutraler Umbau
/review      → verifizieren, dass Verhalten gleich blieb
```

### UI-Arbeit
```
/design plan <feature>   → Flows, Screens, States
/design build <feature>  → Umsetzung mit Tokens/Responsive/a11y
/design review <diff>    → Konsistenz-Check
```

### Periodischer Audit
```
/audit system    → Architektur, Deps, Tech-Debt
/audit security  → Threat-Modeling, OWASP
/audit design    → UI-Drift, a11y-Altlasten
```

### Quick Tasks (ohne Command)
Oft reicht direkter Prompt ohne Command — Claude wählt Agent/Skill automatisch wenn Description passt:
- „Erklär mir wie `cva` funktioniert" → `explainer`
- „Lege eine `posts`-Tabelle mit RLS an" → Skill `supabase-schema-change`
- „Wie ist der aktuelle Branch-Status?" → `session-context`-Hook hat's schon geliefert

## Wann welcher Agent (schnelle Abgrenzung)

### Erkunden vs. planen vs. bauen
- `brainstormer` → offene Ideen, viele Richtungen
- `challenger` → strategische Kritik auf Produktebene
- `researcher` → Fakten mit Quellen
- `spec-writer` → „Was & Warum"
- `plan-writer` → „Wie" (Schritte, Verifikation)
- `code-writer` → Implementation

### Review vs. Audit
- `code-reviewer` → konkreter Diff, PR-Scope
- `system-auditor` → Gesamtsystem periodisch
- `security-auditor` → nur Security, Threat-Modeling
- `design-reviewer` → konkreter UI-Change
- `design-auditor` → UI-Bereich periodisch

### Tests
- `test-writer` → automatisierte Tests (Unit/Integration/E2E)
- `qa-tester` → manuelle QA, Akzeptanz gegen Spec

### Andere
- `debugger` → Bug systematisch lösen
- `refactorer` → verhaltensneutraler Umbau
- `prompt-writer` → LLM-Prompts mit Evals
- `docs-writer` → Doku (README, ADR)
- `explainer` → etwas erklären
- `release-manager` → Release-Readiness, Changelog

## Arbeitsrhythmus-Empfehlung

### Pro Session
1. `git status` ansehen (macht `session-context`-Hook automatisch)
2. Eine klare Intention formulieren
3. Passenden Command wählen
4. Feedback geben, wenn Claude abweicht

### Pro Change (Feature/Bugfix)
1. Branch anlegen: `feat/<slug>` oder `fix/<slug>`
2. Ein Command pro Phase (nicht mischen)
3. Verifikation nach jedem Schritt (`pnpm typecheck`, `pnpm test`)
4. Conventional Commit pro logischer Einheit

### Wöchentlich (optional)
- `/audit system` oder `/audit security` zum Gesundheitscheck
- `pnpm outdated` → Dependencies prüfen
- Sentry-Dashboard durchgehen → Open Issues adressieren

### Vor Release
- `/ship` läuft die volle Pre-Ship-Checkliste
- Nie direkt auf `main` pushen (Hook blockt)

## Modell-Nutzung (Kosten-Bewusstsein)

Die Agents sind modell-zugeordnet:

**Opus** (teuer, tiefes Reasoning):
- `challenger`, `spec-writer`, `plan-writer`, `code-planner`
- `debugger`, `prompt-writer`
- `system-auditor`, `security-auditor`

**Sonnet** (Workhorse, Standard):
- Alle anderen 16 Agents

Wenn du Kosten niedrig halten willst:
- Nutze direkte Prompts statt Agent-Delegation bei trivialen Tasks
- Challenge einen Agent nur wenn seine Rolle wirklich passt (kein `challenger` für Refactor-Entscheidung)

## Anti-Patterns (vermeide diese)

- **Command-Chain ohne Scope**: `/plan` → direkt `/build` ohne Spec
- **Agent-Spamming**: alle Auditoren auf jeden Change (teuer, wenig Signal)
- **Auto-Commits ohne Review**: lass Claude nur committen, wenn explizit gewünscht
- **Direkt auf `main`**: wird vom Hook geblockt, aber falls doch — umgeh das nicht ohne Grund
- **Rules ignorieren**: wenn ein Agent gegen eine Rule verstößt, weise darauf hin statt „nochmal ohne X" zu sagen

## Siehe auch
- `getting-started.md` — Initial-Setup eines Projekts
- `.claude/commands/README.md` — volle Command-Referenz
- `.claude/agents/README.md` — volle Agent-Referenz
- `definition-of-done.md` — wann ist ein Change „fertig"
