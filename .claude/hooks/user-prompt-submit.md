# UserPromptSubmit

## Wann triggert das Event?
**Immer wenn der User eine Nachricht abschickt** — vor der Weiterleitung an Claude.

## Input
Via `stdin` als JSON:
- `hook_event_name: "UserPromptSubmit"`
- `prompt` (die User-Nachricht)
- `session_id`, `transcript_path`, `cwd`

## Exit-Code-Bedeutung
- `0` — normale Weiterleitung
- `2` — **blockiert** die Nachricht (stderr als Begründung für User)
- Stdout wird als **Zusatz-Kontext** an Claude angehängt (keyword: context-injection)

## Empfohlene Hooks für dieses Template

### 1. Keyword-basierte Kontext-Injection
Bei bestimmten Keywords automatisch relevante Rules/Techstack-Dateien als Kontext mitgeben.

**Script** (`.claude/hooks/context-inject.sh`):
```bash
#!/usr/bin/env bash
input=$(cat)
prompt=$(echo "$input" | jq -r '.prompt // ""')

if echo "$prompt" | grep -qiE '(migration|rls|supabase)'; then
  echo "[Automatischer Kontext]"
  cat .claude/techstack/supabase.md 2>/dev/null
  cat .claude/skills/supabase-schema-change/SKILL.md 2>/dev/null
fi

if echo "$prompt" | grep -qiE '(deploy|release|ship)'; then
  echo "[Automatischer Kontext]"
  cat .claude/skills/pre-ship-checklist/SKILL.md 2>/dev/null
fi

exit 0
```
*Vorsicht: viel Kontext-Injection bläht Tokens auf. Sparsam einsetzen.*

### 2. Arbeitszeit-Warnung
Warnt wenn außerhalb Arbeitszeiten gearbeitet wird — weicher Guardrail.

```bash
hour=$(date +%H)
if [ "$hour" -ge 22 ] || [ "$hour" -lt 6 ]; then
  echo "[Hinweis] Spät dran — ggf. morgen weitermachen?" >&2
  # exit 0, nicht blocken
fi
exit 0
```

### 3. Git-Status an den Kontext anhängen
Bei Start von Coding-Sessions Current-Branch + Status als Kontext.

```bash
branch=$(git branch --show-current 2>/dev/null)
if [ -n "$branch" ]; then
  echo "[Git-Context] Branch: $branch"
  git status -s 2>/dev/null | head -5
fi
```

## Abgrenzung
- **Nicht** für einmalige Session-Startup-Tasks — dafür `SessionStart`
- **Nicht** für Tool-Call-Kontext — dafür `PreToolUse`
- Context-Injection kostet Tokens — nur bei klarem Nutzen

## Docs
https://docs.claude.com/en/docs/claude-code/hooks
