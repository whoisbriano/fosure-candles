# PreToolUse

## Wann triggert das Event?
**Vor jedem Tool-Call** von Claude. Der Hook läuft bevor das Tool ausgeführt wird.

## Input
Claude Code liefert via `stdin` ein JSON mit:
- `hook_event_name: "PreToolUse"`
- `tool_name` (z.B. `Bash`, `Edit`, `Write`)
- `tool_input` (die Parameter, die das Tool bekommen würde)
- `session_id`, `transcript_path`, `cwd`

## Exit-Code-Bedeutung
- `0` — Tool wird ausgeführt
- `2` — **Blockiert** das Tool. Stderr wird als Begründung an Claude zurückgegeben
- Andere Non-Zero — Hook-Fehler, Tool läuft trotzdem (aber mit Warnung)

## Matcher
In `settings.json` kann pro Tool matchend konfiguriert werden:
```json
{
  "hooks": {
    "PreToolUse": [
      { "matcher": "Bash", "hooks": [{ "type": "command", "command": "..." }] },
      { "matcher": "Edit|Write", "hooks": [{ "type": "command", "command": "..." }] }
    ]
  }
}
```

## Empfohlene Hooks für dieses Template

### 1. Destruktive Bash-Commands blocken
Verhindert `rm -rf`, `git push --force` auf `main`, `supabase db reset` in production etc.

**Script** (z.B. `.claude/hooks/block-destructive.sh`):
```bash
#!/usr/bin/env bash
input=$(cat)
cmd=$(echo "$input" | jq -r '.tool_input.command // ""')
if echo "$cmd" | grep -qE '(rm -rf /|git push.*--force.*main|supabase db reset)'; then
  echo "Blockiert: potentiell destruktiver Command: $cmd" >&2
  exit 2
fi
exit 0
```

### 2. Commits auf main verhindern
Direkte Commits auf `main` blocken (gehört in Feature-Branch).

```bash
if echo "$cmd" | grep -qE '^git commit'; then
  branch=$(git branch --show-current)
  if [ "$branch" = "main" ]; then
    echo "Commits auf main sind verboten. Erst Feature-Branch erstellen." >&2
    exit 2
  fi
fi
```

### 3. Sensible Dateien schützen
Blockiert Write/Edit auf `.env`, `.env.local`, `credentials.json`.

```bash
file=$(echo "$input" | jq -r '.tool_input.file_path // ""')
if echo "$file" | grep -qE '\.env(\..*)?$|credentials\.json$'; then
  echo "Blockiert: sensitive Datei ($file)" >&2
  exit 2
fi
```

## Abgrenzung
- **Nicht** für Validierung nach Änderung — dafür `PostToolUse`
- **Nicht** für Kontext-Injection vor User-Nachrichten — dafür `UserPromptSubmit`
- Blockierend: nutze sparsam, sonst nervt es

## Docs
https://docs.claude.com/en/docs/claude-code/hooks
