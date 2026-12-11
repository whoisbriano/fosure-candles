---
description: Manuelle QA-Planung + Abnahme gegen Akzeptanzkriterien
argument-hint: "[feature oder spec]"
---

$ARGUMENTS

Task-Tool → Agent `qa-tester`. Der Agent plant Test-Cases + synthetisiert Ergebnisse. **Die tatsächliche Browser-Interaktion** erledigt User oder Browser-MCP/Playwright — nicht der Agent.

Für automatisierte Tests nach Bug-Fix → `/test`.

**Constraint**: Keine automatisierten Tests schreiben. Keine Fix-Vorschläge (finden + dokumentieren, andere fixen). Keine Bugs ohne Repro.

**Kontext**: `.claude/agents/qa-tester.md`, `.claude/agents/spec-writer.md`, `.claude/techstack/playwright.md`
