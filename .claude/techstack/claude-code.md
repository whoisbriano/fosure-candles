---
name: Claude Code
category: AI-Entwicklungs-Tool
docs: https://docs.claude.com/en/docs/claude-code/overview
---

# Claude Code

## Zweck
Anthropics offizielles CLI/IDE-Integration für Claude. Agent-basiertes Coden mit Zugriff auf Dateisystem, Shell, MCP-Server.

## Wann einsetzen
Default-Tool für AI-gestützte Entwicklung in diesem Projekt.

## Projekt-Struktur (`.claude/`)
```
.claude/
  agents/       # Sub-Agents (brainstormer, plan-writer, …)
  commands/     # Slash-Commands (/plan, /ship, …)
  skills/       # Skills
  hooks/        # Event-Hooks (PreToolUse, PostToolUse, …)
  rules/        # Projekt-Regeln / Standards
  techstack/    # Tech-Stack-Referenz (diese Datei)
  start/        # Onboarding/Setup-Docs
  settings.json # Permissions, Hooks, Env
```

## Konventionen
- `CLAUDE.md` im Repo-Root — Projekt-Kontext
- `.claude/settings.json` committen, `.claude/settings.local.json` ignorieren
- Sensible Permissions explizit whitelisten
- MCP-Server pro Projekt sinnvoll: Supabase, GitHub, Linear, Vercel, …

## Modelle (im Projekt verwendet)
- **Opus**: strategisch/tief (challenger, plan-writer, debugger, …)
- **Sonnet**: Workhorse (writer, reviewer, tests, docs)
- **Haiku**: mechanisch (plan-executor)

## Nützliche Commands
```bash
claude                  # Session starten
/agents                 # Agents auflisten
/hooks                  # Hooks anzeigen
/help                   # Hilfe
```

## Links
- Docs: https://docs.claude.com/en/docs/claude-code/overview
- Sub-Agents: https://docs.anthropic.com/en/docs/claude-code/sub-agents
- Hooks: https://docs.anthropic.com/en/docs/claude-code/hooks
