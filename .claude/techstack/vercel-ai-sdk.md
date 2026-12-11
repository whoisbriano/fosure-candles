---
name: Vercel AI SDK
category: AI
docs: https://sdk.vercel.ai/docs
---

# Vercel AI SDK

## Zweck
Provider-agnostisches Toolkit für AI-Features: Text-Generation, Streaming, Tool-Calls, Structured Output, Embeddings, Agents, MCP-Integration.

## Wann einsetzen
- Chat-Interfaces
- LLM-gestützte Features (Zusammenfassung, Klassifikation, Extraktion)
- Structured Output mit Zod-Schemas
- Agenten mit Tool-Calls
- Multi-Provider-Setups (via AI Gateway)

## Konventionen
- Default-Provider: **AI Gateway** (Routing, Fallbacks, Observability)
- Server-seitig: `generateText`, `streamText` (+ `output: Output.object(...)` für Structured Output)
- Client-seitig: `useChat` aus `@ai-sdk/react` (`sendMessage({ text })`, `status`, `stop()` — kein `input`/`handleSubmit` mehr wie bis v4)
- System-Prompt über `instructions` (v7; `system` ist deprecated Alias)
- Lifecycle-Callbacks: `onEnd` / `onStepEnd` (v7; `onFinish` ist deprecated Alias)
- Voraussetzung: Node ≥ 22, ESM-only
- Structured Output: Zod-Schema via `Output.object({ schema })` als `output`-Param
- Streaming als Default bei UI-Features (UX)
- Modelle nicht hardcoden → über Env/Config

## Beispiel: Server Action (Free-Text)
```ts
"use server";
import { generateText } from "ai";
import { gateway } from "@ai-sdk/gateway";

export async function summarize(text: string) {
  const { text: summary } = await generateText({
    model: gateway("anthropic/claude-sonnet-5.5"),
    prompt: `Fasse zusammen:\n${text}`,
  });
  return summary;
}
```

## Beispiel: Structured Output (v7)
```ts
import { generateText, Output } from "ai";
import { gateway } from "@ai-sdk/gateway";
import { z } from "zod";
import { SUMMARIZE_SYSTEM } from "@/lib/ai/prompts/summarize";

const { output } = await generateText({
  model: gateway("anthropic/claude-sonnet-5.5"),
  instructions: SUMMARIZE_SYSTEM, // v7: vorher `system`
  prompt: "...",
  output: Output.object({
    schema: z.object({ title: z.string(), tags: z.array(z.string()) }),
  }),
});
// `output` ist typed + Zod-validiert
```

> **Hinweis**: Seit AI SDK v6 ersetzt `generateText` mit `output: Output.object(...)` das frühere `generateObject`; `experimental_output` ist in v7 entfernt. Weitere v7-Renames: `system` → `instructions`, `onFinish` → `onEnd`, `stepCountIs` → `isStepCount`, `fullStream` → `stream`, `experimental_telemetry` → `telemetry`. Migration: `npx @ai-sdk/codemod v7` bzw. `node_modules/ai/docs/08-migration-guides/`. Aktuelle API immer an `node_modules/ai/docs/` oder https://sdk.vercel.ai/docs verifizieren.

## Integration
- **AI Gateway** (Vercel) — Provider-Routing, Observability
- **Zod** — Structured Output Schemas
- **Next.js** — Server Actions / Route Handlers für LLM-Calls
- **AI Elements** — React-Komponenten für Chat-UIs

## Nützliche Pakete
- `ai` — Core SDK
- `@ai-sdk/gateway` — Vercel AI Gateway
- `@ai-sdk/react` — React-Hooks
- Provider-spezifisch (falls direkt): `@ai-sdk/anthropic`, `@ai-sdk/openai`, …

## Links
- Docs: https://sdk.vercel.ai/docs
- AI Gateway: https://vercel.com/docs/ai-gateway
