---
description: Schreibt oder ergänzt Tests
argument-hint: "[scope oder zu testendes verhalten]"
---

$ARGUMENTS

Task-Tool → Agent `test-writer`. TDD-Default gemäß `.claude/rules/testing.md`. Verifizieren: `pnpm test` / `pnpm exec playwright test`.

Für manuelle Abnahme gegen Akzeptanzkriterien statt automatisierter Tests → `/qa`.

**Constraint**: Keine Alibi-Tests für Coverage. Verhalten testen, nicht Implementation.

**Kontext**: `.claude/agents/test-writer.md`, `.claude/skills/test-driven-development/SKILL.md`, `.claude/rules/testing.md`
