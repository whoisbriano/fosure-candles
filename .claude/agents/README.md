# .claude/agents/

Sub-Agent-Definitionen für Claude Code. Jede MD-Datei ist eine **Persönlichkeit** mit klarer Rolle, Werkzeugen, Modell und Abgrenzung zu anderen Agents.

## Was ist ein Agent?
Ein Agent ist kein Command, sondern ein Sub-Claude, der via `Task`-Tool mit eigenem Kontext gestartet wird. Beispiel: Haupt-Claude ruft `debugger` auf → startet isolierter Sub-Claude mit `debugger.md` als System-Prompt.

## Aufbau einer Agent-Datei
```markdown
---
name: agent-name
description: Wann dieser Agent einzusetzen ist (+ Abgrenzung zu ähnlichen)
tools: Read, Grep, Glob, ...
model: sonnet | opus
---

## Mission
## Arbeitsweise
## Output
## Constraints — Was du NICHT tust
## Kontext & Referenzen
```

## Inventar (24 Agents)

### Strategie & Exploration
| Agent | Modell | Zweck |
|-------|--------|-------|
| `brainstormer` | sonnet | Ideenraum öffnen, Optionen mit Tradeoffs |
| `challenger` | opus | Strategisches Sparring — „bauen wir das Richtige?" |
| `researcher` | sonnet | Fakten beschaffen mit Quellen, kein Erinnerungswissen |

### Planung
| Agent | Modell | Zweck |
|-------|--------|-------|
| `spec-writer` | opus | Produkt-Spec: Was & Warum, Akzeptanzkriterien |
| `plan-writer` | opus | Implementierungsplan: Schritte + Verifikation + Rollback |
| `plan-reviewer` | sonnet | Plan-Check auf Lücken, Risiken, Redundanz |
| `code-planner` | opus | Technische Code-Struktur vor Implementierung |
| `design-planner` | sonnet | UI-Flows, Screens, States, Komponenten-Zerlegung |

### Umsetzung
| Agent | Modell | Zweck |
|-------|--------|-------|
| `plan-executor` | sonnet | Führt freigegebenen Plan mechanisch ab |
| `code-writer` | sonnet | Implementiert Code entlang Plan/Spec |
| `design-writer` | sonnet | Setzt Design-Pläne in UI-Code um |
| `test-writer` | sonnet | Schreibt Tests (TDD-Default) |
| `refactorer` | sonnet | Verhaltensneutraler Refactor mit Safety-Net |
| `prompt-writer` | opus | LLM-Prompts mit Schema, Guardrails, Eval-Sets |
| `debugger` | opus | Hypothesengeleitetes Debugging bis Root Cause |

### Review & Audit
| Agent | Modell | Zweck |
|-------|--------|-------|
| `code-reviewer` | sonnet | Review eines konkreten Diffs/PRs |
| `design-reviewer` | sonnet | Review konkreter UI-Änderung (statisch) |
| `design-auditor` | sonnet | UI-Bereich periodisch auditieren |
| `system-auditor` | opus | Gesamtsystem: Architektur, Deps, Config, Tech-Debt |
| `security-auditor` | opus | Threat-Modeling, OWASP, Secrets, AuthZ |
| `qa-tester` | sonnet | QA-Planung + Abnahme gegen Akzeptanzkriterien |

### Release & Kommunikation
| Agent | Modell | Zweck |
|-------|--------|-------|
| `release-manager` | sonnet | Release-Readiness, Changelog, Rollback-Plan |
| `docs-writer` | sonnet | Doku (README, ADR, API-Doku) |
| `explainer` | sonnet | Code/Konzept/Entscheidung erklären |

## Abgrenzungs-Prinzipien

**Plan-Reviewer vs. Challenger**
- `challenger` = strategisch (bauen wir das Richtige?)
- `plan-reviewer` = taktisch (ist der Plan vollständig?)

**Code-Reviewer vs. System-Auditor vs. Security-Auditor**
- `code-reviewer` = Diff-Scope, allgemein
- `system-auditor` = Gesamtsystem, keine Security-Tiefe
- `security-auditor` = ausschließlich Security

**Design-Reviewer vs. Design-Auditor**
- `design-reviewer` = konkreter Diff
- `design-auditor` = Bereich/Breite, periodisch

**Test-Writer vs. QA-Tester**
- `test-writer` = automatisierte Tests
- `qa-tester` = manuelle Abnahme + Bug-Repros (koordiniert, führt nicht selbst aus)

**Refactorer vs. Code-Writer**
- `refactorer` = kein Verhalten ändern
- `code-writer` = Feature/Fix umsetzen

## Modell-Verteilung

- **Opus** (tiefes Reasoning): `challenger`, `plan-writer`, `code-planner`, `spec-writer`, `prompt-writer`, `system-auditor`, `security-auditor`, `debugger`
- **Sonnet** (Workhorse): Rest. Minimum-Modell im Projekt.
- **Haiku**: nicht verwendet.

## Typischer Workflow (Feature)

```
/challenge (challenger) → sollen wir das bauen?
/spec     (spec-writer) → Akzeptanzkriterien
/plan     (plan-writer + plan-reviewer) → Umsetzungsplan
/build    (code-writer + test-writer) → Implementation
/review   (code-reviewer, ggf. security-auditor) → Review
/qa       (qa-tester) → Abnahme gegen Akzeptanzkriterien
/ship     (release-manager) → Release vorbereiten
```

## Invocation

Agents werden aus **Commands** (siehe `../commands/README.md`) oder direkt vom Haupt-Claude via `Task`-Tool aufgerufen. Einzelne Agents können auch per `@agent-name` in einer Nachricht getriggert werden (je nach Claude-Code-Version).

## Weiterentwicklung

- Neue Agents: dieselbe Struktur, scharfe Abgrenzung in `description`, Abgrenzung zu bestehenden Agents explizit benennen
- Model-Wahl: Opus nur wo Reasoning wirklich zählt — Token-Kosten beachten
- Tools: so restriktiv wie möglich, so permissiv wie nötig
