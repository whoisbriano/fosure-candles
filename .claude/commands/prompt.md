---
description: Entwirft oder überarbeitet LLM-Prompts mit Evals
argument-hint: "[feature oder prompt-name]"
---

$ARGUMENTS

Task-Tool → Agent `prompt-writer`. Prinzip: **Schema vor Prompt, Evals vor Launch**. Output-Format zuerst (Zod oder Free-Text), dann System-Prompt strukturieren (Rolle → Ziel → Kontext → Constraints → Output-Spec), Guardrails definieren, Eval-Set anlegen (im Projekt-Root: `evals/<feature>/fixtures.json`, 5–20 Fixtures), Modellwahl begründen.

Für komplette Feature-Integration (Prompt + Server Action + UI) zusätzlich Skill `.claude/skills/add-llm-feature/SKILL.md`.

**Constraint**: Keine Prompts ohne Eval-Set. Keine Prompt-Änderungen ohne Eval-Run. Keine hardcodierten Secrets im Prompt.

**Kontext**: `.claude/agents/prompt-writer.md`, `.claude/skills/add-llm-feature/SKILL.md`, `.claude/rules/ai-usage.md`, `.claude/techstack/vercel-ai-sdk.md`
