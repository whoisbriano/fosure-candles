# SubagentStop

## Wann triggert das Event?
**Wenn ein Sub-Agent (Task-Tool) einen Turn beendet** — bevor das Ergebnis an den Haupt-Claude zurückgegeben wird.

## Input
Via `stdin` als JSON:
- `hook_event_name: "SubagentStop"`
- `stop_hook_active`
- `session_id`, `transcript_path`, `cwd`
- ggf. Info zum Subagent-Namen (je nach Claude-Code-Version)

## Exit-Code-Bedeutung
- `0` — Subagent-Ergebnis wird an Haupt-Claude zurückgegeben
- `2` — Subagent bekommt Feedback und läuft weiter (mit `stop_hook_active`-Check)

## Empfohlene Hooks für dieses Template

### 1. Audit-Log für Subagent-Aktivität
Logge jeden Subagent-Lauf — hilft beim Nachvollziehen komplexer Flows.

**Script** (`.claude/hooks/log-subagent.sh`):
```bash
#!/usr/bin/env bash
input=$(cat)
session=$(echo "$input" | jq -r '.session_id // "unknown"')
ts=$(date -Iseconds)
mkdir -p .claude/state/logs
echo "{\"ts\":\"$ts\",\"session\":\"$session\",\"event\":\"SubagentStop\"}" \
  >> .claude/state/logs/subagents.jsonl
exit 0
```

### 2. Verifikation bei Code-Writer-Subagent
Wenn ein Subagent Code geschrieben hat, Typecheck+Lint gegenchecken.

```bash
# optional: nur bei bestimmten Subagent-Typen triggern
out=$(pnpm typecheck 2>&1)
if [ $? -ne 0 ]; then
  echo "Subagent hat Typecheck-Fehler hinterlassen:" >&2
  echo "$out" | tail -20 >&2
  exit 2
fi
```

### 3. Zusammenfassung von Subagent-Output
Parst Subagent-Output und pinnt Key-Findings in State-File.

```bash
# z.B. Anzahl Findings aus code-reviewer extrahieren und speichern
# (je nach Agent-Output-Format)
```

## Abgrenzung
- **Nicht** für Haupt-Claude-Turn-Ende — dafür `Stop`
- **Nicht** zum Blocken des Tools — dafür `PreToolUse` auf `Task`-Tool

## Docs
https://docs.claude.com/en/docs/claude-code/hooks
