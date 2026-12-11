---
description: Review eines konkreten Code-Changes (Diff-Scope)
argument-hint: "[optional: dateien oder branch]"
---

$ARGUMENTS

Reviewe den oben genannten Change. Wenn leer: aktueller Diff (`git diff main...HEAD` oder staged/unstaged).

**Vorgehen**:
1. Task-Tool → Agent `code-reviewer` als Haupt-Reviewer.
2. Bei UI-Scope zusätzlich Agent `design-reviewer` parallel.
3. Bei Security-relevanten Änderungen (Auth, Datenzugriff, Input-Validation) zusätzlich Agent `security-auditor`.
4. Findings konsolidieren, nach Severity ordnen (Blocker / Should fix / Nice to have).

**Constraints**:
- Keine Gesamtsystem-Kritik (→ `/audit system`)
- Kein Rewrite des Diffs — Vorschläge, keine Parallel-Implementierung
- Keine Geschmacks-Kommentare ohne Regel-Basis

**Kontext**: `.claude/agents/code-reviewer.md`, `.claude/agents/design-reviewer.md`, `.claude/agents/security-auditor.md`, `.claude/skills/receiving-code-review/SKILL.md`, `.claude/rules/coding-standards.md`, `.claude/rules/testing.md`, `.claude/rules/security.md`, `.claude/rules/accessibility.md`
