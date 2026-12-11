---
name: Codex
category: AI-Entwicklungs-Tool
docs: https://github.com/openai/codex
---

# Codex

## Zweck
OpenAI's Agent-CLI für Entwicklung. Alternative/Ergänzung zu Claude Code.

## Wann einsetzen
- Zweite Meinung neben Claude Code
- OpenAI-spezifische Stärken (je nach Modell-Update)
- Parallel-Workflows (z.B. Claude Code für Planning, Codex für Execution)

## Konventionen
- Config: `~/.codex/config.toml` (global) oder projekt-lokal
- Projekt-Kontext: `AGENTS.md` im Repo-Root (Äquivalent zu `CLAUDE.md`)
- Permissions/Sandbox via CLI-Flags oder Config
- MCP-Server ebenfalls unterstützt

## Integration mit Claude-Code-Setup
- Viele unserer `.claude/*`-Dateien (agents, rules, techstack) sind auch für Codex nützlich — ggf. über symlink oder `AGENTS.md` referenzieren
- Unterschiedliche Tool-Namen: Mapping siehe Skill `superpowers:using-superpowers` → `references/codex-tools.md`

## Nützliche Commands
```bash
codex                    # Session starten
codex --help
```

## Links
- Repo: https://github.com/openai/codex
- AGENTS.md-Konvention: https://agents.md
