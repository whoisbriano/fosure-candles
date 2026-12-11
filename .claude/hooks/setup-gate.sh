#!/usr/bin/env bash
# SessionStart-Hook: prüft, ob das Projekt bereits konfiguriert wurde.
# Wenn nicht, weist Claude an, beim ersten User-Input den /setup-Wizard zu starten.
set -uo pipefail

project_file="${CLAUDE_PROJECT_DIR:-$(pwd)}/config/project.md"

# Trigger, wenn Datei fehlt oder den "unconfigured"-Marker trägt
if [ ! -f "$project_file" ] || grep -qE "^status: unconfigured" "$project_file" 2>/dev/null; then
  cat <<'EOF'

[SETUP ERFORDERLICH]
Dieses Projekt ist noch nicht konfiguriert. Marker "status: unconfigured" in config/project.md erkannt (oder Datei fehlt).

ANWEISUNG — DIREKT bei der ERSTEN User-Nachricht dieser Session:
- Starte den /setup-Wizard, BEVOR du die User-Nachricht beantwortest.
- Folge strikt den Anweisungen in .claude/commands/setup.md.
- Blockiere andere Aufgaben, bis das Setup abgeschlossen ist oder der User explizit "setup überspringen" sagt.
- Bei "überspringen": setze status: skipped in config/project.md, damit der Gate nicht erneut triggert.

Der Wizard ist non-dev-freundlich und stellt 8 Fragen (Name, Domain, Fonts, Farben, Theme, Scope).
Nach Abschluss setzt er status: configured, und dieser Hook schweigt in zukünftigen Sessions.
EOF
fi

exit 0
