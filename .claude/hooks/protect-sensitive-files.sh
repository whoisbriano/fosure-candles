#!/usr/bin/env bash
# PreToolUse-Hook für Edit|Write: blockiert Zugriff auf sensitive Dateien
set -uo pipefail

input=$(cat)
file=$(echo "$input" | jq -r '.tool_input.file_path // ""')

[ -z "$file" ] && exit 0

# Sensitive Datei-Patterns
if echo "$file" | grep -qE '(^|/)\.env(\.[a-z]+)?$'; then
  echo "Blockiert: .env-Datei darf nicht geschrieben werden ($file)." >&2
  echo "Env-Vars über 'vercel env' oder manuell im Terminal setzen." >&2
  exit 2
fi

if echo "$file" | grep -qE '(^|/)(credentials|secrets)\.(json|yaml|yml)$'; then
  echo "Blockiert: Credentials-Datei ($file)." >&2
  exit 2
fi

if echo "$file" | grep -qE '\.(pem|key|p12|pfx)$'; then
  echo "Blockiert: Private-Key-Datei ($file)." >&2
  exit 2
fi

if echo "$file" | grep -qE '(^|/)id_rsa(\.pub)?$'; then
  echo "Blockiert: SSH-Key ($file)." >&2
  exit 2
fi

exit 0
