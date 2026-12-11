---
description: Pre-Release-Checklist + Release-Readiness
argument-hint: "[optional: version oder scope]"
---

$ARGUMENTS

Bereite Release vor. Wenn kein Input: aktueller `main`-Stand.

**Vorgehen**:
1. Skill `.claude/skills/pre-ship-checklist/SKILL.md` strukturiert durchlaufen (Tests, Secrets, a11y, SEO, Perf, Security, Rollback).
2. Task-Tool → Agent `release-manager` für Changelog (Conventional Commits), Breaking-Changes-Markierung, Versioning (Semver), Rollback-Plan.
3. Go / Go-mit-Bedingungen / No-Go-Empfehlung formulieren.

**Constraints**:
- **Kein Deploy ausführen** — das triggert User oder CI
- Keine Breaking Changes ohne Migrationsanleitung
- Keine vagen Rollback-Pläne („wir finden schon was")
- Keine Release-Freigabe mit offenen Blockern

**Kontext**: `.claude/agents/release-manager.md`, `.claude/skills/pre-ship-checklist/SKILL.md`, `.claude/skills/finishing-a-development-branch/SKILL.md`, `.claude/rules/git-workflow.md`
