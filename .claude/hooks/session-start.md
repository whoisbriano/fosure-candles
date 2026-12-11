# SessionStart

## Wann triggert das Event?
**Einmal beim Start einer Claude-Code-Session** (neue Session, `/resume`, `/clear`).

## Input
Via `stdin` als JSON:
- `hook_event_name: "SessionStart"`
- `source` (`startup`, `resume`, `clear`)
- `session_id`, `transcript_path`, `cwd`

## Exit-Code-Bedeutung
- `0` — ok, stdout wird als Zusatz-Kontext an Claude angehängt
- Non-Zero — Warnung, wird aber nicht blockierend

## Empfohlene Hooks für dieses Template

### 1. Projekt-Status-Snapshot
Gibt Claude beim Start einen Überblick: Branch, uncommitted Changes, letzte Commits.

**Script** (`.claude/hooks/session-context.sh`):
```bash
#!/usr/bin/env bash
branch=$(git branch --show-current 2>/dev/null || echo "keine")
changes=$(git status -s 2>/dev/null | wc -l | tr -d ' ')
last_commits=$(git log --oneline -5 2>/dev/null)

cat <<EOF
[Session-Start Context]
Branch: $branch
Uncommitted Changes: $changes
Letzte Commits:
$last_commits
EOF
```

### 2. Tool-Version-Check
Warnt bei veralteter Vercel-/Supabase-/Node-CLI.

```bash
node_version=$(node -v 2>/dev/null)
pnpm_version=$(pnpm -v 2>/dev/null)
echo "[Tool-Versions] Node: $node_version, pnpm: $pnpm_version"

# Check engines field
required=$(jq -r '.engines.node // "keine"' package.json 2>/dev/null)
if [ "$required" != "keine" ]; then
  echo "Required Node: $required"
fi
```

### 3. Offene TODOs aus dem Code
Listet `TODO`/`FIXME`-Kommentare im Repo — bis 10 Stück.

```bash
todos=$(grep -rnE "(TODO|FIXME)" --include="*.ts" --include="*.tsx" 2>/dev/null | head -10)
if [ -n "$todos" ]; then
  echo "[Offene TODOs im Code]"
  echo "$todos"
fi
```

### 4. Ralph-Loop / Laufende Hintergrund-Tasks anzeigen
Falls Ralph-Loop aktiv oder Background-Processes laufen, darauf hinweisen.

```bash
if [ -f .claude/state/ralph-active ]; then
  echo "[Ralph-Loop] aktiv"
fi
```

## Abgrenzung
- **Nicht** für pro-Message-Kontext — dafür `UserPromptSubmit`
- **Nicht** für Tool-spezifische Setups — dafür `PreToolUse`
- Sparsam halten: bei jedem Session-Start sichtbar

## Docs
https://docs.claude.com/en/docs/claude-code/hooks
