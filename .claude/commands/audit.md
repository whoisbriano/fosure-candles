---
description: Audit mit Scope (system|security|design)
argument-hint: "[system|security|design] <optional scope>"
---

$ARGUMENTS

Führe Audit mit klarem Scope durch. Wenn Scope nicht angegeben: **eine** Rückfrage — nicht pauschal alle drei laufen lassen (zu teuer).

| Scope | Agent | Fokus |
|-------|-------|-------|
| **system** | `system-auditor` | Architektur, Dependencies, Config, Observability, Tech-Debt |
| **security** | `security-auditor` | Threat-Model, OWASP, Secrets, AuthZ, Supply Chain |
| **design** | `design-auditor` | UI-Drift, Tokens, statische a11y, Konsistenz |

Für „alle drei": parallel via Task-Tool dispatchen (siehe `.claude/skills/dispatching-parallel-agents/SKILL.md`), dann konsolidieren.

**Constraints**:
- Kein Diff-/PR-Review (→ `/review`)
- Keine Findings ohne Beobachtungsgrundlage
- Keine Vermischung der Scopes ohne Kennzeichnung
- **Beobachtbarkeits-Ehrlichkeit**: Auditoren arbeiten statisch. Für Runtime/Cross-Env (Live-Envs, Lighthouse, CVE-DB) explizite Tool-Calls (`pnpm audit`, `vercel env ls`) nötig — in Findings benennen

**Kontext**: `.claude/agents/system-auditor.md`, `.claude/agents/security-auditor.md`, `.claude/agents/design-auditor.md`
