# PostToolUse

## Wann triggert das Event?
**Nach jedem Tool-Call**, sobald das Tool Ergebnis zurückgegeben hat. Der Hook kann Feedback an Claude geben (via stderr + exit code).

## Input
Via `stdin` als JSON:
- `hook_event_name: "PostToolUse"`
- `tool_name`
- `tool_input` (Eingabe)
- `tool_response` (Ausgabe des Tools)
- `session_id`, `transcript_path`, `cwd`

## Exit-Code-Bedeutung
- `0` — alles ok
- `2` — Fehler/Warnung an Claude zurückgeben (stderr als Text). Tool-Result ist bereits durch, aber Claude bekommt Feedback für nächsten Schritt
- Andere Non-Zero — Hook-Fehler (Claude bekommt Hinweis)

## Matcher
Wie bei `PreToolUse` — Tool-Name als Regex-Matcher.

## Empfohlene Hooks für dieses Template

### 1. Auto-Format nach Edit/Write
Formatiert TS/TSX/JSON/MD-Dateien sofort nach Änderung.

**Script** (`.claude/hooks/auto-format.sh`):
```bash
#!/usr/bin/env bash
input=$(cat)
file=$(echo "$input" | jq -r '.tool_input.file_path // ""')
if [ -z "$file" ]; then exit 0; fi
case "$file" in
  *.ts|*.tsx|*.js|*.jsx|*.json|*.md|*.css)
    pnpm exec prettier --write "$file" 2>/dev/null || true
    ;;
esac
exit 0
```

Matcher: `Edit|Write`

### 2. Typecheck nach größeren Edits
Bei Edit in `.ts`/`.tsx` Typecheck anwerfen, Fehler an Claude zurückgeben.

```bash
if [[ "$file" == *.ts || "$file" == *.tsx ]]; then
  out=$(pnpm typecheck 2>&1)
  if [ $? -ne 0 ]; then
    echo "Typecheck-Fehler nach Edit an $file:" >&2
    echo "$out" | head -30 >&2
    exit 2
  fi
fi
```
*Achtung: kann langsam sein bei großen Projekten — ggf. nur bei expliziten Änderungen triggern.*

### 3. Secret-Scan nach Edit
Fängt versehentlich reingerutschte Secrets.

```bash
if grep -qE '(sk_live_|AKIA[0-9A-Z]{16}|-----BEGIN (RSA )?PRIVATE KEY-----)' "$file" 2>/dev/null; then
  echo "WARNUNG: möglicher Secret in $file" >&2
  exit 2
fi
```

### 4. Auto-Test für geänderte Dateien
Bei `.ts`/`.tsx`-Edit: finde zugehörigen Test und führ ihn aus (schnell).

```bash
test_file="${file%.*}.test.${file##*.}"
if [ -f "$test_file" ]; then
  pnpm exec vitest run "$test_file" 2>&1 | tail -20
fi
```

## Abgrenzung
- **Nicht** zum Blockieren — Tool ist schon durch. Dafür `PreToolUse`.
- **Nicht** für Formatierung auf User-Demand — dafür ein Command oder `lint-staged`
- Langsame Hooks hier: vermeiden. User wartet.

## Docs
https://docs.claude.com/en/docs/claude-code/hooks
