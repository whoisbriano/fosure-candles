# Stop

## Wann triggert das Event?
**Wenn Claude einen Turn beendet** — also die Antwort fertig ist und auf den User gewartet wird.

## Input
Via `stdin` als JSON:
- `hook_event_name: "Stop"`
- `stop_hook_active` (true/false — um Endlos-Schleifen zu verhindern)
- `session_id`, `transcript_path`, `cwd`

## Exit-Code-Bedeutung
- `0` — normal, User kann antworten
- `2` — **Claude bekommt Feedback und läuft weiter** (stderr als Hinweis). Kann „nicht aufgeben" enforcen. Vorsicht: `stop_hook_active` prüfen, sonst Endlos-Loop

## Empfohlene Hooks für dieses Template

### 1. Desktop-Notification bei langen Tasks
Wenn der Turn >30s gedauert hat: Desktop-Ping, damit User zurückkommt.

**Script** (`.claude/hooks/notify-on-stop.sh`):
```bash
#!/usr/bin/env bash
# macOS: osascript, Linux: notify-send, Windows: BurntToast
if command -v osascript >/dev/null; then
  osascript -e 'display notification "Claude ist fertig" with title "Claude Code"'
fi
exit 0
```

### 2. Auto-Zusammenfassung bei Feature-Completion
Wenn letzter Turn einen Commit enthielt, zeige Zusammenfassung.

```bash
last_commit=$(git log -1 --pretty=format:'%h %s' 2>/dev/null)
if [ -n "$last_commit" ]; then
  echo "[Last commit] $last_commit"
fi
```

### 3. Erinnerung: Tests laufen lassen
Wenn TS-Dateien geändert wurden aber keine Tests liefen:

```bash
input=$(cat)
# stop_hook_active beachten!
active=$(echo "$input" | jq -r '.stop_hook_active // false')
if [ "$active" = "true" ]; then exit 0; fi

changed=$(git diff --name-only 2>/dev/null | grep -E '\.(ts|tsx)$' | grep -v '\.test\.' | head -1)
if [ -n "$changed" ]; then
  echo "Hinweis: TS-Änderungen seit letztem Test-Run. Bitte 'pnpm test' vor Stop." >&2
  exit 2
fi
```

## Abgrenzung
- **Nicht** für Sub-Agent-Ende — dafür `SubagentStop`
- **Nicht** für Notifications zwischendurch — dafür `Notification`
- `stop_hook_active` **immer prüfen**, sonst Endlos-Loop
- Sparsam mit Exit 2: User will auch mal in Ruhe antworten

## Docs
https://docs.claude.com/en/docs/claude-code/hooks
