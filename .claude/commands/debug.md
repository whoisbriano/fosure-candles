---
description: Debuggt systematisch Bug oder Testfehler
argument-hint: "[bug beschreibung oder fehler]"
---

$ARGUMENTS

Task-Tool → Agent `debugger`. Hypothesengeleitet: reproduzieren → isolieren → Root Cause → minimaler Fix → Regression-Test.

Nach Fix ohne Regression-Test: Task-Tool → Agent `test-writer`.

**Constraint**: Kein Symptom-Fix ohne Root Cause. Kein Shotgun-Debugging.

**Kontext**: `.claude/agents/debugger.md`, `.claude/skills/systematic-debugging/SKILL.md`
