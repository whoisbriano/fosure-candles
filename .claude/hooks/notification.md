# Notification

## Wann triggert das Event?
**Wenn Claude eine Benachrichtigung** auslöst — z.B. „waiting for input", „completed", oder explizit via UI.

## Input
Via `stdin` als JSON:
- `hook_event_name: "Notification"`
- `message` (der Notification-Text)
- `session_id`, `transcript_path`, `cwd`

## Exit-Code-Bedeutung
- `0` — ok
- Non-Zero — Fehler loggen, aber nicht blockierend

## Empfohlene Hooks für dieses Template

### 1. System-Notification ausgeben
macOS / Linux / Windows-native Notification.

**macOS** (`.claude/hooks/notify.sh`):
```bash
#!/usr/bin/env bash
input=$(cat)
msg=$(echo "$input" | jq -r '.message // "Claude Code"')
if command -v osascript >/dev/null; then
  osascript -e "display notification \"$msg\" with title \"Claude Code\""
fi
exit 0
```

**Linux** (`notify-send`):
```bash
notify-send "Claude Code" "$msg"
```

**Windows** (PowerShell + BurntToast):
```powershell
New-BurntToastNotification -Text "Claude Code", $msg
```

### 2. Slack-DM bei wichtiger Notification
Bei lang laufenden Tasks oder Eingabe-Anforderung in Slack benachrichtigen.

```bash
if [ -n "$SLACK_WEBHOOK_URL" ]; then
  curl -s -X POST -H 'Content-type: application/json' \
    --data "{\"text\":\"Claude Code: $msg\"}" \
    "$SLACK_WEBHOOK_URL"
fi
```

### 3. Notification-Log für späteres Review
Alle Notifications strukturiert loggen.

```bash
ts=$(date -Iseconds)
mkdir -p .claude/state/logs
echo "{\"ts\":\"$ts\",\"msg\":\"$msg\"}" \
  >> .claude/state/logs/notifications.jsonl
```

## Abgrenzung
- **Nicht** für Turn-Ende-Events — dafür `Stop`
- **Nicht** für Tool-Result-Feedback — dafür `PostToolUse`
- Nur für wirklich relevante Nachrichten — sonst Notification-Spam

## Docs
https://docs.claude.com/en/docs/claude-code/hooks
