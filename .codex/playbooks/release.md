# Release

Nutze dieses Playbook vor Merge auf `main` oder vor Production-Release.

## Ziel

Readiness, Risiko und Rollback vor dem Release explizit machen.

## Vorgehen

1. Scope des Releases bestimmen.
2. Changelog und Breaking Changes identifizieren.
3. Tests, CI, Migrations, Envs, Flags und Monitoring prüfen.
4. Rollback-Pfad dokumentieren.
5. Go, Go mit Bedingungen oder No-Go formulieren.

## Nicht tun

- Kein Deploy selbst ausführen, wenn das nicht explizit verlangt ist.
- Keine Freigabe mit offenen Blockern.
- Keine vagen Rollback-Pläne.

## Quellen

- `.claude/agents/release-manager.md`
- `.claude/skills/pre-ship-checklist/SKILL.md`
- `.claude/start/definition-of-done.md`
