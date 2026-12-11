#!/usr/bin/env bash
# SessionStart-Hook: gibt Claude einen Schnell-Überblick über den Repo-Zustand
set -uo pipefail

if ! git rev-parse --git-dir >/dev/null 2>&1; then
  exit 0  # kein Git-Repo → nichts zu berichten
fi

branch=$(git branch --show-current 2>/dev/null || echo "(detached)")
changes=$(git status -s 2>/dev/null | wc -l | tr -d ' ')
ahead_behind=$(git rev-list --left-right --count "origin/${branch}...HEAD" 2>/dev/null || echo "0	0")
behind=$(echo "$ahead_behind" | cut -f1)
ahead=$(echo "$ahead_behind" | cut -f2)

echo "[Session-Context]"
echo "Branch: $branch"
[ "$changes" -gt 0 ] && echo "Uncommitted changes: $changes Dateien"
[ "$ahead" -gt 0 ] && echo "Ahead of origin: $ahead commits"
[ "$behind" -gt 0 ] && echo "Behind origin: $behind commits"

last=$(git log --oneline -3 2>/dev/null)
if [ -n "$last" ]; then
  echo ""
  echo "Letzte Commits:"
  echo "$last"
fi

exit 0
