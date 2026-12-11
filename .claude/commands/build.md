---
description: Setzt einen Plan/Spec/Task in Code um
argument-hint: "[task oder pfad zu plan]"
---

$ARGUMENTS

Implementiere den obigen Task. Input-Hierarchie: Plan > Spec > direkter Request.

**Vorgehen**:
1. Bei nicht-trivialem Task ohne Plan → stopp, User auf `/plan` hinweisen.
2. Task-Tool → Agent `code-writer` für Implementation.
3. Bei UI parallel Agent `design-writer`.
4. Task-Tool → Agent `test-writer` für fehlende Tests (TDD-Default).
5. Verifizieren via Bash: `pnpm typecheck`, `pnpm lint`, `pnpm test` — alle grün.

**Constraints**:
- Kein Scope Creep — keine „während-ich-dran-bin"-Refactorings
- Keine Erfolgsmeldung ohne grüne Verifikation
- Keine Backwards-Compat-Hüllen ohne Grund
- Keine Commits ohne explizite Freigabe

**Kontext**: `.claude/agents/code-writer.md`, `.claude/agents/test-writer.md`, `.claude/agents/design-writer.md`, `.claude/skills/verification-before-completion/SKILL.md`, `.claude/rules/coding-standards.md`, `.claude/rules/testing.md`, `.claude/rules/security.md`
