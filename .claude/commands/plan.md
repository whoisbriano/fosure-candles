---
description: Erstellt Spec + Implementierungsplan für ein Feature
argument-hint: "[feature oder task]"
---

$ARGUMENTS

Liefere für den obigen Task eine belastbare Spec (falls noch nicht vorhanden) + einen ausführbaren Implementierungsplan.

**Vorgehen**:
1. Bei unklarem Input: **eine** Rückfrage, dann weiter.
2. Existiert Spec? Wenn nein → Task-Tool → Agent `spec-writer`.
3. Task-Tool → Agent `plan-writer` für Umsetzungsplan (Dateien, Schritte, Verifikation, Rollback).
4. Optional Task-Tool → Agent `plan-reviewer` für Schnell-Check.
5. Bei UI-Last zusätzlich `design-planner`; bei Code-Architektur `code-planner`.

**Constraints**:
- Kein Code schreiben — dafür ist `/build`
- Keine Schritte ohne konkrete Verifikation
- Keine Strategie-Debatte (→ `/challenge` vorschalten)

**Kontext**: `.claude/agents/spec-writer.md`, `.claude/agents/plan-writer.md`, `.claude/agents/plan-reviewer.md`, `.claude/agents/code-planner.md`, `.claude/agents/design-planner.md`, `.claude/skills/writing-plans/SKILL.md`, `.claude/rules/coding-standards.md`, `.claude/rules/testing.md`, `.claude/rules/security.md`
