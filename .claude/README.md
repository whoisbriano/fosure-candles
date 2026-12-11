# .claude/

Konfiguration und Wissensbasis für **Claude Code** in diesem Projekt. Enthält Agents, Commands, Rules, Skills, Techstack-Referenzen, Hooks und Onboarding-Dokumente.

Dieser Ordner ist das Herz des Templates — alles hier hilft Claude (und deinem Team), konsistent zu arbeiten.

## Struktur

```
.claude/
├── agents/         → Sub-Agent-Definitionen (Persönlichkeiten)
├── commands/       → Slash-Commands (/plan, /build, ...)
├── hooks/          → Event-Reaktionen + aktive Scripts
├── rules/          → Projektweite Normen
├── skills/         → Wiederverwendbare Playbooks
├── start/          → Onboarding (Hier anfangen!)
├── techstack/      → Tool-Referenzen
├── settings.json   → Aktive Konfiguration (Hooks, Permissions)
└── settings.local.json  → Lokale User-Overrides (nicht committen)
```

## Wo anfangen?

Wenn du neu im Projekt bist: **`start/`** ist dein Einstieg.

| Ziel | Datei |
|------|-------|
| Was ist dieses Projekt/Template? | `start/project-overview.md` |
| Wie setze ich es auf? | `start/getting-started.md` |
| Wie arbeite ich tagtäglich damit? | `start/workflow.md` |
| Wie ist die `.claude/`-Struktur aufgebaut? | `start/architecture.md` |
| Wann ist ein Change „fertig"? | `start/definition-of-done.md` |

Jeder Unterordner hat außerdem seine eigene **README** mit Inventar und Konventionen.

## Die 6 Bausteine im Überblick

### 1. Agents (24)
Sub-Agent-Definitionen mit eigener Rolle, Tools, Modell.
**Einstieg**: `agents/README.md`
**Beispiele**: `code-writer`, `debugger`, `security-auditor`

### 2. Commands (17)
Slash-Commands, die User triggern. Delegieren an Agents.
**Einstieg**: `commands/README.md`
**Beispiele**: `/plan`, `/build`, `/review`, `/ship`

### 3. Rules (12)
Projektweite Normen. Passive Referenzen für Agents.
**Einstieg**: `rules/README.md`
**Beispiele**: `coding-standards`, `security`, `accessibility`, `ai-usage`

### 4. Skills (20)
Wiederverwendbare Playbooks. Claude lädt sie automatisch per Description-Match.
**Einstieg**: `skills/README.md`
**Beispiele**: `supabase-schema-change`, `pre-ship-checklist`, `systematic-debugging`

### 5. Techstack (33)
Tool-Referenzen aus Projekt-Perspektive.
**Einstieg**: `techstack/README.md`
**Beispiele**: `nextjs.md`, `supabase.md`, `vercel-ai-sdk.md`

### 6. Hooks (3 aktiv + Docs)
Shell-Scripts, die bei Claude-Events feuern (PreToolUse, SessionStart, ...).
**Einstieg**: `hooks/README.md`
**Aktuell aktiv**: destruktive Commands blocken, sensitive Dateien schützen, Session-Context.

## Abgrenzung auf einen Blick

| Baustein | Rolle | Aktiv/Passiv |
|----------|-------|--------------|
| **Agent** | Wer handelt (Persönlichkeit) | Aktiv, via Task-Tool |
| **Command** | Wann User triggert | Aktiv, via `/...` |
| **Skill** | Wie vorgehen (Playbook) | Aktiv, Auto-Trigger per Description |
| **Rule** | Was gilt (Norm) | Passiv, Referenz |
| **Techstack** | Wie Tool funktioniert | Passiv, Referenz |
| **Hook** | Was automatisch läuft | Aktiv, bei Events |

## Konfiguration

### `settings.json` (committed, für das Team)
Enthält aktive Hooks und shared Permissions. Sollte im Repo sein.

### `settings.local.json` (User-spezifisch, NICHT committen)
Lokale Overrides — eigene Permissions, Env-Overrides, experimentelle Hooks. Steht in `.gitignore`.

## Konventionen

### Pfad-Referenzen
Überall `.claude/...`-Präfix nutzen:
```
✅ `.claude/rules/security.md`
❌ `rules/security.md`  (relativ, inkonsistent)
❌ `.claude/rules/*.md` (Wildcard, keine echte Datei-Referenz)
```

### Cross-References
Jede Datei verweist auf:
- **Rules**, auf die sie sich beruft
- **Techstack-Tools**, die sie einsetzt
- **Agents/Skills**, mit denen sie zusammenarbeitet

### Frontmatter
Agents und Commands haben YAML-Frontmatter mit mindestens `name`/`description`. Rules haben `name` + `scope`. Techstack-Dateien haben `name` + `category` + `docs`.

### Sprache
- Regel-Inhalt: Deutsch (Projekt-Sprache des Users)
- Code-Beispiele und technische Begriffe: unverändert (TypeScript-Idiome bleiben englisch)
- `description`-Felder in Agent-Frontmatter: Deutsch, aber **Trigger-präzise**

## Wachstum & Pflege

### Vor Erweiterung
1. Prüfen: Kann bestehende Datei erweitert werden?
2. Wenn neu: welche Rolle (Agent/Command/Skill/Rule/Techstack)?
3. Scharfe Abgrenzung zu Bestehendem in `description` / Zweck

### Regelmäßig
- **Bei Tool-Updates**: `techstack/<tool>.md` aktualisieren
- **Bei Regelwerk-Drift**: `rules/*.md` anpassen, damit Agents konsistent bleiben
- **Nach größeren Reviews**: `start/definition-of-done.md` ergänzen

### Nie
- Agent in Rule konvertieren (andere Rolle)
- Rules in Agent-Prompts duplizieren (fragil)
- Pfad-Aliasse ändern ohne Grep-Check

## Verwandt

- **`CLAUDE.md`** im Repo-Root — Haupt-Entry-Point, verlinkt auf diesen Ordner
- **`AGENTS.md`** im Repo-Root (optional) — Äquivalent für Codex, darf auf `.claude/`-Inhalte verweisen
- **`settings.local.json`** — persönliche Overrides

## Philosophie

**Klar definierte Bausteine.** Agents sind Rollen, Commands sind Trigger, Rules sind Normen — Vermischung erzeugt Chaos.

**Cross-Referenzierung > Duplikation.** Wo zwei Dateien denselben Aspekt berühren, verweist die eine auf die andere.

**Laien-freundlich.** Nicht jedes Team-Mitglied ist Senior-Dev — Rules haben „Erklärung für Laien"-Abschnitte.

**Scope-Ehrlichkeit.** Agents benennen, was sie **nicht** beobachten können. Commands, was sie **nicht** tun.

**Production-Ready by Default.** Security, a11y, Monitoring, Rollback-Pfade sind eingebaut — nicht Add-On.
