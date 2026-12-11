#!/usr/bin/env bash
# PreToolUse-Hook für Bash: blockiert destruktive Commands
# Exit 2 = Tool blockiert, stderr = Begründung an Claude
set -uo pipefail

input=$(cat)
cmd=$(echo "$input" | jq -r '.tool_input.command // ""')

# Leer? → durchlassen
[ -z "$cmd" ] && exit 0

# Patterns, die immer blockiert werden
block_patterns=(
  'rm -rf /($| )'                          # rm -rf / (root)
  'rm -rf ~($| )'                          # rm -rf home
  'rm -rf \*'                              # wildcard rm
  'git push[^|;]*--force[^|;]*main'        # force-push auf main
  'git push[^|;]*-f[^|;]*main'             # kurzform
  'git reset --hard[^|;]*origin/main'      # reset von remote main
  'git branch -D main'                     # main branch löschen
  'supabase db reset'                      # lokaler DB-Reset ok, gegen prod gefährlich → blocken
  'DROP TABLE[^|;]*users'                  # classic
  '> /dev/sda'                             # device wipe
  'mkfs\.'                                 # filesystem formatieren
)

for pat in "${block_patterns[@]}"; do
  if echo "$cmd" | grep -qE "$pat"; then
    echo "Blockiert: potentiell destruktiver Command erkannt." >&2
    echo "Muster: $pat" >&2
    echo "Command: $cmd" >&2
    echo "Falls das wirklich gewollt ist: manuell im Terminal ausführen." >&2
    exit 2
  fi
done

# Commits direkt auf main verhindern
if echo "$cmd" | grep -qE '^git commit(\b|$)'; then
  branch=$(git branch --show-current 2>/dev/null || echo "")
  if [ "$branch" = "main" ]; then
    echo "Blockiert: direkter Commit auf 'main'." >&2
    echo "Erst Feature-Branch anlegen (feat/, fix/, chore/ prefix)." >&2
    echo "Siehe .claude/rules/git-workflow.md" >&2
    exit 2
  fi
fi

exit 0
