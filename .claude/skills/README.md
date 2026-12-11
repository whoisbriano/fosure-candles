# .claude/skills/

Wiederverwendbare Playbooks für Claude. Jeder Skill ist ein Ordner mit `SKILL.md` + optionalen Hilfsdateien.

## Was ist ein Skill?
Ein Skill ist ein **strukturierter Workflow** für wiederkehrende Aufgaben — anders als Agents (Persönlichkeiten) oder Commands (Trigger). Ein Skill beschreibt „wenn X zu tun ist, geh so vor":

- **Agent** = wer handelt (z.B. `debugger`)
- **Command** = wann der User triggert (z.B. `/debug`)
- **Skill** = wie vorzugehen ist (z.B. `systematic-debugging`)

## Aufbau
```
<skill-name>/
  SKILL.md           ← Pflicht: Frontmatter + Playbook
  <optional-files>   ← Referenzen, Scripts, Templates
```

Das `SKILL.md`-Frontmatter:
```yaml
---
name: skill-name
description: "Use when X — präzise Trigger-Bedingung"
---
```

Claude entscheidet **automatisch** anhand der `description`, ob ein Skill relevant ist, und ruft ihn über das `Skill`-Tool auf — der User muss nicht explizit triggern.

## Inventar (20 Skills)

### Projekt-eigen (6)
Maßgeschneidert für diesen Stack.

| Skill | Wann triggern |
|-------|---------------|
| `supabase-schema-change` | DB-Änderung mit Migration + RLS + Type-Gen |
| `add-env-var` | Neue Env-Variable (t3-env + Vercel + lokal) |
| `pre-ship-checklist` | Vor Release: Tests, Secrets, a11y, SEO, Perf, Rollback |
| `add-llm-feature` | Neues LLM-Feature mit Prompt + Schema + Evals |
| `ui-system-enforcement` | Design-System-Drift verhindern (Tokens, Skala, Varianten) |
| `working-in-existing-codebase` | Patterns finden, bevor neu gebaut wird |

### Superpowers Plugin (14)
Von Anthropic's Superpowers-Plugin kopiert. Allgemeine Software-Engineering-Workflows.

| Skill | Fokus |
|-------|-------|
| `brainstorming` | Ideen explorieren vor Bau |
| `writing-plans` | Implementierungspläne schreiben |
| `executing-plans` | Plan Schritt-für-Schritt abarbeiten |
| `subagent-driven-development` | Subagents für parallele Unabhängigkeit |
| `dispatching-parallel-agents` | Parallele Subagent-Ausführung |
| `systematic-debugging` | Hypothesengeleitetes Debuggen |
| `test-driven-development` | TDD-Disziplin |
| `verification-before-completion` | Verifikation vor „fertig"-Behauptung |
| `requesting-code-review` | Code-Review anfordern |
| `receiving-code-review` | Code-Review-Feedback verarbeiten |
| `finishing-a-development-branch` | Branch sauber abschließen |
| `using-git-worktrees` | Git Worktrees für isolierte Arbeit |
| `using-superpowers` | Meta-Skill: Einstieg ins Plugin |
| `writing-skills` | Neue Skills selbst schreiben |

## Zusammenspiel mit Agents & Commands

**Skills ergänzen Agents**:
- Agent `debugger` nutzt `systematic-debugging` als Playbook
- Agent `plan-writer` nutzt `writing-plans`
- Agent `code-writer` nutzt `test-driven-development` + `verification-before-completion`

**Commands verlinken auf Skills**:
- `/debug` referenziert `systematic-debugging`
- `/build` referenziert `verification-before-completion`
- `/ship` referenziert `pre-ship-checklist`
- `/plan` referenziert `writing-plans`

Claude lädt Skills **on demand** über das `Skill`-Tool — nicht automatisch bei Session-Start. Deshalb bleiben sie günstig auch wenn viele existieren.

## Skill-Duplikate (wichtig)

Du hast die 14 Superpowers-Skills **zusätzlich** zum installierten Plugin hier kopiert. Das heißt:
- Die Projekt-Version (dieser Ordner) hat Vorrang und ist versionierbar im Repo
- Plugin-Updates kommen **nicht** automatisch an — du musst bei Bedarf manuell mergen
- Bei Namenskollisionen: Projekt-Skill gewinnt

**Konsequenz**: wenn Superpowers-Plugin ein Skill-Update bringt, prüfe es manuell und übernimm sinnvolle Änderungen.

## Konventionen

- **Frontmatter Pflicht**: `name` + `description` — die Description ist der **Trigger**, nicht Schmuck
- **Trigger präzise**: „Use when X" statt „does X". Beispiel: „Use when adding a new Supabase table with RLS" statt „Adds Supabase tables".
- **SKILL.md als Playbook**: nummerierte Schritte, Checklisten, konkrete Commands
- **Hilfsdateien optional**: Beispiel-Scripts, Prompts, Templates neben `SKILL.md` im Ordner
- **Rigid vs. Flexible**: Skill selbst sagt, ob strikt (TDD, Debugging) oder adaptierbar (Patterns)

## Wann eigenen Skill schreiben?

Anlegen, wenn:
1. Ein Workflow **mehrfach** im Projekt wiederkehrt
2. Es mehr als 3 Schritte braucht, die leicht vergessen werden
3. Der Workflow **stack-spezifisch** ist (z.B. Supabase-RLS-Schritte)
4. Der Agent alleine ihn ohne Checkliste nicht konsistent fährt

Nicht anlegen, wenn:
- Es nur eine Erklärung ist (→ `explainer`-Agent oder Rule)
- Es ein einmaliger Task ist
- Ein bestehender Skill das abdeckt

## Skill vs. Command vs. Rule

| Aspekt | Skill | Command | Rule |
|--------|-------|---------|------|
| Triggert | Claude automatisch (per Description) | User explizit (`/...`) | Passiv, Claude referenziert |
| Rolle | Playbook / How-to | Entry-Point | Norm / Standard |
| Beispiel | „Use when adding env var" | `/debug <bug>` | „RLS ist Pflicht" |

## Neuen Skill erstellen

1. Ordner `.claude/skills/<skill-name>/` anlegen
2. `SKILL.md` mit Frontmatter schreiben — **Description ist Trigger**
3. Playbook als nummerierte Schritte strukturieren
4. Referenzen auf `.claude/rules/`, `.claude/techstack/`, `.claude/agents/`
5. Optional: Hilfs-Scripts/Templates im Skill-Ordner
6. Siehe `writing-skills/SKILL.md` für Details (Superpowers-Skill)
