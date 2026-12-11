# Template Architecture

> Dies beschreibt die **Architektur des `.claude/`-Verzeichnisses**.
> Für die **Applikations-Architektur** (Layer, Datenfluss im Code) siehe `.claude/rules/architecture.md`.

## Die 7 Bausteine (CLAUDE.md + 6 Ordner)

```
┌─────────────────────────────────────────────────────────────┐
│                      CLAUDE.md (Root)                       │
│  Haupt-Entry-Point: Index auf alles darunter                │
└─────────────────────────────────────────────────────────────┘
                            │
     ┌──────────────────────┼──────────────────────┐
     ▼                      ▼                      ▼
┌─────────┐            ┌─────────┐            ┌──────────┐
│ agents/ │            │commands/│            │  rules/  │
└─────────┘            └─────────┘            └──────────┘
     │                      │                      │
     │                      │                      │
     ▼                      ▼                      ▼
┌─────────┐            ┌─────────┐            ┌──────────┐
│ skills/ │            │techstack│            │  hooks/  │
└─────────┘            └─────────┘            └──────────┘
```

## Rollen der Bausteine

### 1. `CLAUDE.md` (Repo-Root)
**Rolle**: Einstiegspunkt für Claude Code bei jeder Session.
**Inhalt**: Kurze Projekt-Identität + Index-Links in `.claude/`.
**Nicht hier**: Konkrete Regeln, Prompts, Playbooks — nur Navigation.

### 2. `agents/` — Persönlichkeiten
**Rolle**: Sub-Agent-Definitionen mit eigenem Kontext, Tools und Modell.
**Invocation**: Haupt-Claude oder Command ruft via `Task`-Tool auf.
**Isolation**: Jeder Agent läuft in eigenem Context — sieht nur, was er bekommt.
**Siehe**: `.claude/agents/README.md`

### 3. `commands/` — Trigger (Slash-Commands)
**Rolle**: Prompt-Templates, die User via `/command` auslöst.
**Injection**: Body wird in den Haupt-Claude-Kontext eingefügt.
**Delegation**: Typischerweise Task-Tool auf einen oder mehrere Agents.
**Siehe**: `.claude/commands/README.md`

### 4. `rules/` — Normen
**Rolle**: Projektweite Standards, auf die alle Agents/Commands referenzieren.
**Passiv**: Keine Aktion, sondern Referenz. Claude liest sie bei Entscheidungen.
**Domänen**: Coding, Git, Testing, Security, a11y, SEO, Performance, AI, Design, Architecture, Data-Access, Observability.
**Siehe**: `.claude/rules/README.md`

### 5. `skills/` — Playbooks
**Rolle**: Schritt-für-Schritt-Anleitungen für wiederkehrende Workflows.
**Trigger**: Claude lädt sie on-demand via `Skill`-Tool (automatisch per Description matching).
**Bundle**: 4 projekt-eigen + 14 Superpowers-Plugin + 2 weitere.
**Siehe**: `.claude/skills/README.md`

### 6. `techstack/` — Tool-Referenzen
**Rolle**: Pro Tool eine MD-Datei mit Zweck, Konventionen, Integration, Commands.
**Inhalt**: Wie ein Tool **funktioniert** (nicht was **verbindlich** ist — das sind Rules).
**Beispiel**: `.claude/techstack/supabase.md` zeigt RLS-Syntax, `.claude/rules/security.md` macht RLS Pflicht.

### 7. `hooks/` — Event-Reaktionen
**Rolle**: Shell-Scripts + Docs für Claude-Code-Events (PreToolUse, SessionStart, ...).
**Konfiguration**: Aktive Hooks in `.claude/settings.json` verdrahtet.
**Aktuell aktiv**: destruktive Commands blocken, sensitive Dateien schützen, Session-Context.

## Informationsfluss

```
User-Nachricht
    ↓
[SessionStart/UserPromptSubmit Hooks feuern]
    ↓
Claude liest CLAUDE.md + relevante Rules/Techstack
    ↓
User tippt /command oder beschreibt Task
    ↓
Command aus commands/ wird geladen
    ↓
Command delegiert an Agent (Task-Tool)
    ↓
Agent aus agents/ läuft isoliert
    ↓
Agent referenziert Rules, lädt Skills, nutzt Techstack-Infos
    ↓
Tool-Calls werden von Hooks geprüft (PreToolUse)
    ↓
Tool-Ausführung
    ↓
PostToolUse-Hooks (falls aktiv)
    ↓
Ergebnis → User
```

## Abhängigkeiten zwischen den Bausteinen

```
CLAUDE.md ─── indexiert ─→ alle anderen
commands/ ─── delegiert ──→ agents/
commands/ ─── referenziert ──→ skills/, rules/, techstack/
agents/ ───── referenziert ──→ rules/, techstack/, skills/
skills/ ───── referenziert ──→ rules/, techstack/, agents/
rules/ ────── referenziert ──→ techstack/ (Tools, die enforcen)
hooks/ ────── unabhängig (system-level)
techstack/ ── Blätter (referenzieren sich gegenseitig, aber nichts „drunter")
```

**Keine Zirkel**: Rules referenzieren nie Commands oder Agents als Wissensquelle — sie sind die **Quelle**, nicht das Abgeleitete.

## Designprinzipien

### Klare Rollen, scharfe Abgrenzung
- Agent ≠ Command ≠ Skill — Rollen nicht vermischen
- Rule ≠ Techstack — Rules sind **verbindlich**, Techstack ist **erklärend**

### Cross-Referenzierung statt Duplikation
- Wo Überlappung unvermeidbar ist: beide Seiten verweisen aufeinander
- Beispiel: `security.md` + `observability.md` teilen PII-Regeln

### Explizit > implizit
- Jede Rule nennt Tools + Agents, die sie enforcen
- Jeder Agent nennt Rules, auf die er sich beruft
- Jeder Command nennt den Agent, an den er delegiert

### Laien-Erklärung Pflicht
- Jede Rule hat „Erklärung für Laien"-Abschnitt
- Zielgruppe sind nicht nur Senior-Devs
- Hilft Claude, Begründungen im Output zu geben

### Scope-Ehrlichkeit
- Agents benennen, was sie **nicht** beobachten können (statische Analyse vs. Runtime)
- Commands benennen, was sie **nicht** tun (keine Deploys, keine Spec-Diskussion)
- Keine Scheinsicherheit

## Wachstumspfad
- **Neue Agents**: nur wenn Rolle unbesetzt ist (kein `code-writer-2`)
- **Neue Commands**: nur mit direktem Agent-Hebel + User-Bedarf
- **Neue Rules**: nur wenn Thema nicht in bestehender Rule aufgeht
- **Neue Skills**: nur wenn Workflow mehrfach wiederkehrt
- **Neue Techstack-Einträge**: pro neuem Tool im Stack

Vor jedem Hinzufügen: prüfen, ob bestehende Datei erweitert werden kann. Weniger Dateien = leichter zu pflegen.
