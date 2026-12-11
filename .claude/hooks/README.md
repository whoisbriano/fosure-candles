# .claude/hooks/

**Referenz-Dokumentation** für Claude Code Hook Events — nicht automatisch aktiv.

## Wichtig: Hooks sind nicht hier konfiguriert
Hooks werden in `.claude/settings.json` unter `hooks:` definiert. Die Dateien hier beschreiben **was** an jedem Event möglich ist und liefern **Beispiel-Scripts**, die du in `settings.json` verdrahten kannst.

## Die 7 Hook Events

| Event | Wann | Datei |
|-------|------|-------|
| `PreToolUse` | Vor jedem Tool-Call (kann blockieren) | `pre-tool-use.md` |
| `PostToolUse` | Nach jedem Tool-Call (Validator) | `post-tool-use.md` |
| `UserPromptSubmit` | User schickt Nachricht ab | `user-prompt-submit.md` |
| `SessionStart` | Session startet / resumed / cleared | `session-start.md` |
| `Stop` | Claude beendet einen Turn | `stop.md` |
| `SubagentStop` | Sub-Agent beendet einen Turn | `subagent-stop.md` |
| `Notification` | Claude löst Notification aus | `notification.md` |

## Settings.json-Struktur
```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          { "type": "command", "command": ".claude/hooks/block-destructive.sh" }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": ".claude/hooks/auto-format.sh" }
        ]
      }
    ]
  }
}
```

## Script-Konventionen
- **Speicherort**: `.claude/hooks/*.sh` (oder `.py`, `.js`)
- **Ausführbar machen**: `chmod +x .claude/hooks/*.sh`
- **Input** kommt via `stdin` als JSON — mit `jq` parsen
- **Exit-Code** steuert Verhalten (0 = ok, 2 = Feedback an Claude, andere = Fehler)
- **Kurz halten**: jeder Hook läuft synchron, zu langsam = nervig
- **Idempotent**: Hooks können mehrfach triggern, dürfen keine Seiteneffekte akkumulieren

## Universelle Regeln
- **Nicht blockieren**, wenn nicht unbedingt nötig. Hooks, die nerven, werden deaktiviert.
- **Kostengünstig**: kein `pnpm install`, kein langes Scannen bei jedem Call.
- **Secrets respektieren**: Hook-Scripts stehen im Repo — keine Secrets reinschreiben.
- **Erklärbar**: wenn ein Hook was blockiert, sag **warum** in stderr.
- **Testbar**: jeden Hook lokal mit `echo '{...}' | ./hook.sh` testen können.

## Aktive Hooks (in `settings.json`)

Dieses Template aktiviert **3 Hooks** standardmäßig:
1. `PreToolUse (Bash)` → `block-destructive-bash.sh` blockt `rm -rf /`, force-push auf main, `DROP TABLE users`, direktes `git commit` auf main u.a.
2. `PreToolUse (Edit|Write)` → `protect-sensitive-files.sh` blockt Edits an `.env*`, `credentials.*`, `*.pem`, `id_rsa`
3. `SessionStart` → `session-context.sh` gibt Branch, Änderungen, ahead/behind-Counter und letzte 3 Commits aus

## Empfohlen als Ergänzung (in `optional-hooks.md` dokumentiert)

Optional aktivierbar — Copy-Paste aus `optional-hooks.md` in `settings.json`:
- `PostToolUse (Edit|Write)` → Auto-Format mit Prettier (nervt bei fehlendem Prettier)
- `Stop` → Desktop-Notification bei Turn-Ende (subjektiv)
- `PostToolUse (Edit|Write)` → Secret-Scanner (False-Positives möglich)
- `SessionStart` → Env-Var-Check gegen `env.ts`
- `PreToolUse (Bash)` → Supabase-Prod-Schutz
- `Stop` → TODO-Warner

Alles weitere ist projektspezifisch.

## Was gehört **nicht** in Hooks
- Feature-Code (gehört in den Agent oder Command)
- Business-Logik (gehört in die App)
- Interaktive Prompts (Hook läuft ohne TTY)
- Lang laufende Tasks (blockiert Claude — stattdessen Command oder Agent)

## Docs
https://docs.claude.com/en/docs/claude-code/hooks
