---
name: add-llm-feature
description: Use when adding a new LLM-powered feature (summarization, classification, extraction, chat, etc.) to the project. Structures the work into prompt design, structured output schema, eval set, rate limiting, cost controls, and UX streaming decisions.
---

# Add LLM Feature

Playbook für neue AI-Features: **Schema vor Prompt, Evals vor Launch**.

## Vorbedingungen
- Vercel AI Gateway ist konfiguriert (siehe `.claude/techstack/vercel-ai-sdk.md`)
- **Auth via OIDC** (empfohlen): `vercel env pull` lädt automatisch rotierende Tokens ins `.env.local` — keine manuelle Key-Verwaltung, kein Rotations-Risiko.
- Klar, was der Use-Case ist (siehe Schritt 1)

## Ablauf

### 1. Use-Case definieren (schriftlich)
Ein Absatz:
- **Input**: Was kommt rein?
- **Output**: Was soll raus? Strukturiert (JSON) oder Free-Text?
- **Zielgruppe**: User-facing oder Backend-Batch?
- **Latenz**: Streamen (User wartet) oder async (Job)?
- **Qualitäts-Kriterien**: Was ist „gut genug"?

Wenn das schwerfällt → Skill `superpowers:brainstorming` zuerst, dann Skill `superpowers:writing-plans`.

### 2. Modell wählen
Siehe `.claude/rules/ai-usage.md`. Default-Matrix:
- **Kurzes, stereotypes Output** (Classify, Tag, Extract) → kleines Modell (z.B. Haiku)
- **Längere, kreative Generation** → Sonnet
- **Reasoning-lastig, komplex** → Opus
- **Batch, kein User wartet** → günstigstes Modell das die Qualität liefert

Aktuelles Modell-ID immer checken:
```bash
curl -s https://ai-gateway.vercel.sh/v1/models | jq -r '[.data[] | select(.id | startswith("anthropic/")) | .id] | reverse | .[]'
```

### 3. Output-Format festlegen
- **Structured Output**: wenn der Output im Code weiterverarbeitet wird → Zod-Schema
- **Free-Text**: nur wenn direkt dem User gezeigt

```ts
// lib/ai/schemas/<feature>.ts
import { z } from "zod";

export const summarySchema = z.object({
  summary: z.string().max(500),
  tags: z.array(z.string()).max(5),
  sentiment: z.enum(["positive", "neutral", "negative"]),
});
```

### 4. System-Prompt schreiben
- Eigene Datei: `lib/ai/prompts/<feature>.ts` als exportierte Konstante
- Klare Struktur: **Rolle → Ziel → Constraints → Output-Format**
- Agent `prompt-writer` kann helfen

```ts
// lib/ai/prompts/summarize.ts
export const SUMMARIZE_SYSTEM = `Du bist ein präziser Zusammenfasser.

Regeln:
- Maximal 3 Sätze
- Sprache: Deutsch
- Nur Fakten aus dem Input — keine Meinungen
- Bei leerem Input: gib einen leeren String für "summary" zurück
`;
```

### 5. Server-Logik implementieren
```ts
// lib/ai/actions/summarize.ts
"use server";
import { generateText, Output } from "ai";
import { gateway } from "@ai-sdk/gateway";
import { SUMMARIZE_SYSTEM } from "@/lib/ai/prompts/summarize";
import { summarySchema } from "@/lib/ai/schemas/summarize";

export async function summarize(text: string) {
  const { output } = await generateText({
    model: gateway("anthropic/claude-sonnet-5.5"),
    instructions: SUMMARIZE_SYSTEM,
    prompt: text,
    output: Output.object({ schema: summarySchema }),
  });
  return output; // typed + Zod-validiert
}
```

> AI SDK v7: System-Prompt über `instructions:` (vorher `system:`), Structured Output über `output:` (`experimental_output:` ist entfernt). Für aktuelle API-Signaturen siehe `node_modules/ai/docs/` oder https://sdk.vercel.ai/docs.

### 6. Fehler-Handling
- Timeout setzen (z.B. 30s)
- Try/Catch mit Sentry-Capture
- Freundliche User-Message bei Fehler, kein Stack-Trace
- Retry-Logik bei transienten Fehlern (max 2×)

### 7. Rate-Limiting
Pro User und global:
- User-Limit: z.B. 10 requests/minute (via Upstash Ratelimit)
- Globaler Budget-Cap: in AI Gateway Settings

Siehe `.claude/rules/ai-usage.md` → Kosten-Kontrolle.

### 8. UX / Streaming
Bei User-facing LLM-Calls:
- `streamText` statt `generateText` wenn Output länger als ~1 Sekunde
- AbortController für „Stop"-Button
- Skeleton/Partial-State, kein reiner Spinner

### 9. Eval-Set anlegen
Kritischer Schritt — ohne Evals weißt du nicht, ob Prompt-Änderungen was verbessern.

```
evals/<feature>/
  fixtures.json    ← 5–20 Input-Beispiele mit Erwartung
  run.ts           ← Script: läuft Fixtures durch, zeigt Diffs
```

Einfaches Eval:
```ts
// evals/summarize/run.ts
import { fixtures } from "./fixtures.json";
import { summarize } from "@/lib/ai/actions/summarize";

for (const f of fixtures) {
  const result = await summarize(f.input);
  console.log("INPUT:", f.input.slice(0, 80));
  console.log("EXPECTED:", f.expected);
  console.log("GOT:", result.summary);
  console.log("---");
}
```

Bei jeder Prompt-Änderung: `pnpm eval:<feature>` laufen lassen, diffen, bewerten.

### 10. PII & Transparenz
- Keine echten User-Daten im Prompt-Log
- AI Gateway auf „Zero Data Retention" konfigurieren falls sensible Inputs
- UI zeigt „AI-generated" oder ähnlich bei Output

### 11. Monitoring
- AI Gateway Dashboard: Fehler-Rate, Latenz, Kosten
- Sentry: LLM-Fehler mit relevanten Meta (Modell, Feature, Latenz)
- Metriken pro Feature, nicht global — sonst blindest du dich

## Checkliste vor Launch
- [ ] Output-Schema (Zod) existiert, typed durchgängig
- [ ] System-Prompt in eigener Datei, versioniert
- [ ] Structured Output mit `Output.object`
- [ ] Error-Handling + Sentry
- [ ] Rate-Limit pro User
- [ ] Eval-Set mit min. 5 Fixtures
- [ ] UX: Streaming bei User-Wartezeit, AbortController
- [ ] „AI-generated"-Hinweis im UI (Transparenz)
- [ ] Budget-Cap im AI Gateway gesetzt
- [ ] PII-Scrubbing (Sentry `beforeSend`)

## Werkzeuge
- `.claude/techstack/vercel-ai-sdk.md` — SDK-Basics
- `.claude/techstack/zod.md` — Schemas
- `.claude/techstack/sentry.md` — Error-Monitoring
- `.claude/rules/ai-usage.md` — Guidelines
- Agent `prompt-writer` — Prompt-Design
- **AI Gateway Dashboard** — Kosten, Latenz, Errors

## Ausnahmen
- **Experimentelles Feature mit Kill-Switch**: lockere Regeln, aber **immer** Rate-Limit + Budget-Cap
- **Interne Tools**: UI-Transparenz weniger wichtig, Evals bleiben
- **Hochsensible Domänen** (Legal, Medical): nie ohne Human-in-the-Loop
