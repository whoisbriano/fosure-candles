# Optionale Hooks — zum Aktivieren in `settings.json`

Diese Hooks sind **nicht** standardmäßig aktiv, weil sie nervig sein können oder sehr projektspezifisch sind. Cherry-pick in `.claude/settings.json` wenn du sie willst.

---

## 1. Auto-Format nach Edit/Write
Formatiert TS/TSX/JSON/MD mit Prettier, sobald Claude eine Datei ändert.

**Warum optional**: Wenn Prettier nicht installiert ist oder deine Config weicht ab → Fehler. Besser via `lint-staged` + `husky` im Commit.

**Script** (`.claude/hooks/auto-format.sh`):
```bash
#!/usr/bin/env bash
input=$(cat)
file=$(echo "$input" | jq -r '.tool_input.file_path // ""')
[ -z "$file" ] && exit 0
case "$file" in
  *.ts|*.tsx|*.js|*.jsx|*.json|*.md|*.css)
    pnpm exec prettier --write "$file" 2>/dev/null || true
    ;;
esac
exit 0
```

**settings.json**:
```json
{
  "PostToolUse": [
    {
      "matcher": "Edit|Write",
      "hooks": [{ "type": "command", "command": "$CLAUDE_PROJECT_DIR/.claude/hooks/auto-format.sh" }]
    }
  ]
}
```

---

## 2. Desktop-Notification bei Turn-Ende
macOS-Notification wenn Claude fertig ist.

**Warum optional**: Subjektiv — manche wollen Pings, manche finden sie störend.

**Script** (`.claude/hooks/notify-on-stop.sh`):
```bash
#!/usr/bin/env bash
if command -v osascript >/dev/null; then
  osascript -e 'display notification "Claude ist fertig" with title "Claude Code"'
fi
exit 0
```

**settings.json**:
```json
{
  "Stop": [
    { "hooks": [{ "type": "command", "command": "$CLAUDE_PROJECT_DIR/.claude/hooks/notify-on-stop.sh" }] }
  ]
}
```

---

## 3. Secret-Scanner PostToolUse
Nach Edit/Write grep nach typischen Secret-Patterns.

**Warum optional**: Falsch-positive nerven; Husky + `gitleaks` im Commit-Hook ist robuster.

**Script** (`.claude/hooks/secret-scan.sh`):
```bash
#!/usr/bin/env bash
input=$(cat)
file=$(echo "$input" | jq -r '.tool_input.file_path // ""')
[ -z "$file" ] || [ ! -f "$file" ] && exit 0

if grep -qE '(sk_live_|AKIA[0-9A-Z]{16}|ghp_[a-zA-Z0-9]{36}|-----BEGIN (RSA |EC )?PRIVATE KEY-----)' "$file"; then
  echo "WARNUNG: möglicher Secret in $file" >&2
  exit 2
fi
exit 0
```

**settings.json**:
```json
{
  "PostToolUse": [
    {
      "matcher": "Edit|Write",
      "hooks": [{ "type": "command", "command": "$CLAUDE_PROJECT_DIR/.claude/hooks/secret-scan.sh" }]
    }
  ]
}
```

---

## 4. Env-Var-Check beim Session-Start
Liest `env.ts` und warnt, wenn `.env.local` Vars fehlen.

**Warum optional**: Nur sinnvoll, wenn `env.ts` / t3-env genutzt wird und schon existiert.

**Script** (`.claude/hooks/env-check.sh`):
```bash
#!/usr/bin/env bash
[ ! -f env.ts ] || [ ! -f .env.local ] && exit 0

# Simpel: ziehe alle z.string()-Vars aus env.ts
required=$(grep -oE '^\s*([A-Z_]+):\s*z\.' env.ts | sed -E 's/[[:space:]]*//;s/:.*//')
missing=""
for var in $required; do
  if ! grep -q "^$var=" .env.local; then
    missing+="$var "
  fi
done
if [ -n "$missing" ]; then
  echo "[Env-Check] Fehlende Vars in .env.local: $missing"
fi
exit 0
```

**settings.json**:
```json
{
  "SessionStart": [
    { "hooks": [{ "type": "command", "command": "$CLAUDE_PROJECT_DIR/.claude/hooks/env-check.sh" }] }
  ]
}
```

---

## 5. Supabase-Prod-Schutz
Blockiert `supabase db push` gegen Production-Env.

**Warum optional**: Nur wenn du Supabase mit Prod-Link nutzt; sonst False-Positives.

**Script** (`.claude/hooks/block-supabase-prod.sh`):
```bash
#!/usr/bin/env bash
input=$(cat)
cmd=$(echo "$input" | jq -r '.tool_input.command // ""')

if echo "$cmd" | grep -qE 'supabase db push'; then
  # linked project ID
  linked=$(grep -oE 'project_id\s*=\s*"[^"]+"' supabase/config.toml 2>/dev/null || echo "")
  if echo "$linked" | grep -qiE '(prod|production)'; then
    echo "Blockiert: supabase db push gegen Production-Projekt." >&2
    echo "Zuerst gegen Preview testen. Für Prod: Deploy via CI." >&2
    exit 2
  fi
fi
exit 0
```

**settings.json**: unter `PreToolUse > Bash` matcher, als zusätzlicher Hook.

---

## 6. TODO-Warner Stop-Hook
Warnt wenn Claude `TODO`/`FIXME` im Turn geschrieben hat.

**Warum optional**: Manchmal sind TODOs gewollt. Regelmäßig nervig.

**Script** (`.claude/hooks/warn-todos.sh`):
```bash
#!/usr/bin/env bash
input=$(cat)
active=$(echo "$input" | jq -r '.stop_hook_active // false')
[ "$active" = "true" ] && exit 0

new_todos=$(git diff --cached --diff-filter=A --unified=0 2>/dev/null | grep -cE '^\+.*(TODO|FIXME)')
if [ "$new_todos" -gt 0 ]; then
  echo "Hinweis: $new_todos neue TODO/FIXME im Diff." >&2
  exit 2
fi
exit 0
```

---

## 7. Subagent-Log
Loggt jeden Subagent-Call als JSONL für späteres Review.

**Warum optional**: Nur sinnvoll, wenn du tatsächlich auswertest.

**Script** (`.claude/hooks/log-subagent.sh`):
```bash
#!/usr/bin/env bash
input=$(cat)
ts=$(date -Iseconds)
session=$(echo "$input" | jq -r '.session_id // "?"')
mkdir -p .claude/state/logs
echo "{\"ts\":\"$ts\",\"session\":\"$session\",\"event\":\"SubagentStop\"}" \
  >> .claude/state/logs/subagents.jsonl
exit 0
```

---

## Aktivierungs-Rezept

1. Script kopieren nach `.claude/hooks/<name>.sh`
2. `chmod +x .claude/hooks/<name>.sh`
3. Snippet in `.claude/settings.json` unter `hooks` einfügen
4. Claude Code neu starten bzw. Session refreshen
