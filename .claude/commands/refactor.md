---
description: Verhaltensneutraler Refactor mit Safety-Net
argument-hint: "[scope oder refactor-ziel]"
---

$ARGUMENTS

Vor Start: Tests als Safety-Net vorhanden? Wenn nein → erst Task-Tool → Agent `test-writer`, dann refactoren.

Task-Tool → Agent `refactorer`. Nach Refactor: `pnpm typecheck`, `pnpm test` grün, sonst zurückrollen.

**Constraint**: Keine Verhaltensänderungen — nicht mal „eigentlich war das eh ein Bug"-Fixes. Kein Feature-Arbeit unter Refactor-Label.

**Kontext**: `.claude/agents/refactorer.md`, `.claude/rules/testing.md`, `.claude/rules/coding-standards.md`
