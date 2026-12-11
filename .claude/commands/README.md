# .claude/commands/

Slash-Commands für Claude Code. Jede MD-Datei wird zu einem `/name`-Command im Chat.

## Was ist ein Command?
Ein Command ist ein **Prompt-Template mit User-Input-Injection**. Tippt der User `/build add login`, wird der Body der Datei als Instruktion an Claude geschickt, wobei `$ARGUMENTS` durch `"add login"` ersetzt wird.

Unterschied zu Agents:
- **Agent** = Persönlichkeit, läuft isoliert via Task-Tool
- **Command** = Trigger im Haupt-Chat, delegiert typischerweise an einen oder mehrere Agents

## Aufbau einer Command-Datei
```markdown
---
description: Kurzbeschreibung (zeigt sich im /-Menü)
argument-hint: "[hinweis was erwartet wird]"
---

$ARGUMENTS

<Instruktion an Claude: was tun, welchen Agent via Task-Tool triggern>

**Constraint**: <was nicht passieren soll — bei Scope-Drift-Risiko>

**Kontext**: <Pfade zu relevanten Agents/Skills/Rules>
```

## Inventar (17 Commands)

### Strategie & Planung
| Command | Delegiert an | Zweck |
|---------|--------------|-------|
| `/brainstorm` | `brainstormer` | Ideenraum öffnen, Optionen + Tradeoffs |
| `/challenge` | `challenger` | Strategisches Sparring — „das Richtige?" |
| `/research` | `researcher` | Fakten mit Quellen beschaffen |
| `/spec` | `spec-writer` | Produkt-Spec mit Akzeptanzkriterien |
| `/plan` | `spec-writer` → `plan-writer` → `plan-reviewer` | Spec + Implementierungsplan |

### Umsetzung
| Command | Delegiert an | Zweck |
|---------|--------------|-------|
| `/build` | `code-writer`, `test-writer`, `design-writer` | Plan/Spec/Task in Code umsetzen |
| `/test` | `test-writer` | Tests schreiben oder ergänzen |
| `/refactor` | `refactorer` | Verhaltensneutraler Umbau |
| `/debug` | `debugger`, `test-writer` | Bug systematisch lösen + Regression-Test |
| `/prompt` | `prompt-writer` | LLM-Prompt mit Schema + Evals |

### UI/UX
| Command | Delegiert an | Zweck |
|---------|--------------|-------|
| `/design` | `design-planner` \| `design-writer` \| `design-reviewer` \| `design-auditor` | Router: Plan / Build / Review / Audit |

### Review & Audit
| Command | Delegiert an | Zweck |
|---------|--------------|-------|
| `/review` | `code-reviewer` (+ `design-reviewer`, `security-auditor` bei Bedarf) | Diff-Review |
| `/audit` | `system-auditor` \| `security-auditor` \| `design-auditor` | Bereich-Audit nach Scope |
| `/qa` | `qa-tester` | Manuelle QA-Planung + Abnahme |

### Release & Kommunikation
| Command | Delegiert an | Zweck |
|---------|--------------|-------|
| `/ship` | `release-manager` + Skill `pre-ship-checklist` | Release vorbereiten |
| `/explain` | `explainer`, `researcher` | Code/Konzept erklären |
| `/document` | `docs-writer` | Doku schreiben/aktualisieren |

## Command-Typen

**Composite Commands** (haben strukturierte Schritte + Constraints-Block):
`/plan`, `/build`, `/review`, `/design`, `/audit`, `/ship`
→ Scope-Drift-Risiko ist real, Guardrails explizit.

**Delegator Commands** (lean, 8–15 Zeilen):
Alle übrigen 11.
→ Agent trägt die Constraints. Command ist nur Trigger + kurzer Kontext.

## Typische Command-Ketten

**Neues Feature**
```
/challenge  → sollen wir das bauen?
/spec       → Akzeptanzkriterien
/plan       → Umsetzungsplan
/build      → Code + Tests
/review     → Diff-Review
/qa         → Abnahme
/ship       → Release vorbereiten
```

**Bug gemeldet**
```
/debug      → Root Cause + Fix + Regression-Test
/review     → Review vor Merge
```

**UI-Arbeit**
```
/design plan <feature>   → design-planner
/design build <feature>  → design-writer
/design review <diff>    → design-reviewer
```

## Konventionen

- **Frontmatter Pflicht**: `description` + `argument-hint`
- **`$ARGUMENTS` oben** — nicht ignorieren, User-Input ist First-Class
- **Delegation explizit**: immer „Task-Tool → Agent X" statt „du machst jetzt X"
- **Scope eng halten**: ein Command = ein klarer Zweck. Nicht 5 Dinge in einen packen.
- **Constraints nur wo nötig**: Agent trägt die Hauptlast der Regeln; Command fügt nur hinzu, wo Scope-Drift-Risiko real ist
- **Kontext-Pfade vollständig**: `.claude/agents/...`, `.claude/rules/...`, `.claude/skills/...`
- **Keine Command-zu-Command-Referenzen in der Vorgehen-Logik**: Commands können einander nicht aufrufen. Hinweise wie „erst `/plan`" sind für den User, nicht für Claude.

## Warum Commands lean sind

Der Body jedes Commands wird als Prompt in den laufenden Claude-Kontext injiziert. Anders als Agents (die in einen leeren Subagent-Kontext geladen werden) kennt Haupt-Claude bereits Projekt, Agents, Rules. Jede Zeile kostet Tokens bei jedem Aufruf. Deshalb:

- Lean > ausführlich
- Instruktion > Selbstbeschreibung
- Delegation > eigene Logik

## Weiterentwicklung

Neue Commands: nur wenn ein Agent keinen direkten Hebel hat **und** der User-Flow das nutzt. Nicht jeder Agent braucht einen Command.
