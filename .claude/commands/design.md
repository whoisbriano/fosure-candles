---
description: UI/UX — routet zum passenden Design-Agent
argument-hint: "[plan|build|review|audit] <thema>"
---

$ARGUMENTS

Route zum passenden Design-Agent nach Phase. Wenn Phase aus Input nicht eindeutig: **eine** Rückfrage.

| Phase | Agent | Wofür |
|-------|-------|-------|
| **plan** | `design-planner` | Flows, Screens, States, Komponenten-Zerlegung |
| **build** | `design-writer` | UI-Plan umsetzen (Tokens, Responsive, a11y) |
| **review** | `design-reviewer` | Konkrete UI-Änderung (Diff) prüfen |
| **audit** | `design-auditor` | Periodischer Breitencheck |

Delegiere an **einen** Agent via Task-Tool. Für mehrere Phasen sequenziell (plan → build → review).

**Constraints**:
- Keine neue Design-Sprache parallel zum bestehenden System
- Keine Magic Values (Hex, Pixel außerhalb 4er-Skala)
- **Runtime-Ehrlichkeit**: Design-Agents arbeiten statisch am Code. Echter Kontrast, Screenreader, Lighthouse, Mobile-Touch → externe Tools / User / Browser-MCP

**Kontext**: `.claude/agents/design-planner.md`, `.claude/agents/design-writer.md`, `.claude/agents/design-reviewer.md`, `.claude/agents/design-auditor.md`, `.claude/rules/design-principles.md`, `.claude/rules/accessibility.md`, `.claude/techstack/shadcn-ui.md`, `.claude/techstack/tailwind.md`
