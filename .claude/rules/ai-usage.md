---
name: AI Usage
scope: project-wide
---

# AI Usage

## Zweck
Guidelines für LLM-Features im Produkt: wie Prompts gebaut werden, wie Outputs validiert werden, wie mit Fehlern, Kosten und PII umgegangen wird.

## Regeln

### Provider & Modelle
- **Default-Zugang**: Vercel AI Gateway (nicht direkt zum Provider) — Routing, Fallback, Observability
- Modell nicht hardcoden — via Env/Config
- Modellwahl bewusst: kleines Modell für Routine, großes nur wenn nötig
- Kostenbewusst: Sonnet für Standard, Opus nur wenn Reasoning gebraucht
- **Bei Batch-Jobs** (keine User-Wartezeit): günstigere Modelle bevorzugen

### Prompts
- **System-Prompt** in eigener Datei: `lib/prompts/<name>.ts` (exportierte Konstante)
- Strukturierte Inputs: Rolle, Ziel, Kontext, Constraints, Output-Format
- Keine Geheimnisse im Prompt hardcoden — Env nutzen
- Versionierung: bei Änderung Commit mit `feat(ai): update <prompt>-prompt v2` o.ä.
- Siehe Agent `prompt-writer` für Prompt-Design

### Structured Output
- **Wenn Output konsumiert wird**: `generateText` / `streamText` mit `output: Output.object({ schema })` (Zod) — `generateObject` / `streamObject` sind deprecated
- **Frei-Text nur** wenn es direkt dem User gezeigt wird
- Schema am Boundary validieren — nie auf LLM-Output blind vertrauen
- Bei Parse-Fehler: Retry (max 1–2×), dann Fallback

### Tool-Calls / Agents
- Tool-Set minimal halten — mehr Tools = mehr Halluzinationen
- Jedes Tool hat **Input-Schema** (Zod) und **Rückgabe-Typ**
- Tools sind idempotent oder explizit als state-modifying markiert
- Destruktive Tools (löschen, kaufen, senden) brauchen explizite User-Bestätigung
- Max Tool-Call-Tiefe setzen (vermeidet Loops)

### Streaming (UX)
- Bei User-facing LLM-Calls: **streamen** statt warten
- Loading-State mit sinnvollem Placeholder (nicht nur Spinner)
- Abbruch-Button bei langen Responses (`AbortController`)
- Siehe `.claude/techstack/vercel-ai-sdk.md`

### Fehler-Handling
- Timeouts setzen (z.B. 30s)
- Bei Provider-Fehler: Fallback-Modell oder klare User-Message
- Keine Stack-Traces an User durchreichen
- **Sentry** für LLM-Fehler (siehe `.claude/techstack/sentry.md`)
- Rate-Limit-Fehler vom Provider → dem User freundlich anzeigen, retry mit Backoff

### PII & Datenschutz
- **Keine echten User-PII** in Prompts loggen (Scrubbing)
- **Zero Data Retention**: AI Gateway + Provider-Settings entsprechend konfigurieren
- Bei sensitiven Features (Gesundheit, Finanzen): Extra-Audit vor Launch
- User darüber informieren, dass AI eingesetzt wird (Transparenz)
- Opt-out-Möglichkeit bei Tracking/Training anbieten

### Kosten-Kontrolle
- **Budget-Limits** auf Projekt-Ebene (AI Gateway)
- **Rate-Limits pro User** (z.B. 10 Requests/Minute) — verhindert Abuse
- Kosten-Monitoring in Vercel-Dashboard regelmäßig prüfen
- Für teure Prompts: Caching erwägen (gleiche Eingabe → gleiches Ergebnis)

### Evals & Quality
- Für jeden wichtigen Prompt: **Eval-Kriterien** (was macht eine gute Antwort aus)
- **Test-Set** mit 5–20 Beispielen: manuell getestet, im Repo versioniert
- Bei Prompt-Änderungen: gegen Test-Set prüfen, nicht nur „sieht gut aus"
- **A/B-Testing** bei UX-relevanten Änderungen (Vercel Flags)

### Anti-Muster vermeiden
- Keine „AI wrapper" um Dinge, die einfache Regeln lösen können
- Keine Stack-Traces oder interne Codes in Prompts an User-facing Models
- Kein AI für kritische Business-Entscheidungen ohne Human-in-the-Loop
- Keine Halluzinationen als Fakten präsentieren → UI soll „AI-generated" anzeigen

## Erklärung für Laien

**Warum AI Gateway?**
Ohne Gateway sprichst du direkt mit Anthropic/OpenAI. Das heißt: bei Ausfall → dein Feature ist kaputt. Bei neuem Modell → Code-Change. Kein Überblick über Kosten pro Feature. Das Gateway ist eine Middleware: Routing, Failover, Logging, Billing — alles an einem Punkt.

**Warum Structured Output?**
Wenn der LLM einen Text zurückgibt, den du dann parsen musst („finde das Datum darin"), bricht das irgendwann. Bei Structured Output sagst du vorher: „Gib mir ein Objekt mit Feldern X, Y, Z". Das LLM liefert JSON, Zod validiert. Deterministisch und typensicher.

**Warum Streaming?**
Wenn ein LLM 10 Sekunden braucht, will keiner 10s auf einen Spinner starren. Beim Streamen siehst du den Text Wort für Wort erscheinen — wie bei ChatGPT. Fühlt sich 3× schneller an, auch wenn die Gesamtzeit gleich ist.

**Warum Evals statt „sieht gut aus"?**
Wenn du den Prompt änderst und beim einen Beispiel das Ergebnis besser wird — wird's bei allen anderen auch besser, oder hast du's schlimmer gemacht? Ohne Test-Set weißt du's nicht. Mit: du läufst 20 Beispiele durch und siehst die Veränderung quantitativ.

## Beispiele

✅ **Gut**
```ts
// lib/prompts/summarize.ts
export const SUMMARIZE_SYSTEM = `Du bist ein präziser Zusammenfasser.
Regeln:
- Max 3 Sätze
- Deutsch
- Keine Meinungen, nur Fakten aus dem Input`;
```

```ts
// Server Action mit Structured Output (AI SDK v7)
"use server";
import { generateText, Output } from "ai";
import { gateway } from "@ai-sdk/gateway";
import { z } from "zod";

const schema = z.object({
  summary: z.string().max(500),
  tags: z.array(z.string()).max(5),
});

export async function summarizeArticle(text: string) {
  const { output } = await generateText({
    model: gateway("anthropic/claude-sonnet-5.5"),
    instructions: SUMMARIZE_SYSTEM,
    prompt: text,
    output: Output.object({ schema }),
  });
  return output; // typed + validiert
}
```

> **Hinweis**: Seit AI SDK v6 ersetzt `generateText` mit `output: Output.object(...)` das frühere `generateObject` (`experimental_output` ist in v7 entfernt). In v7 umbenannt: `system` → `instructions`, `onFinish` → `onEnd`, `stepCountIs` → `isStepCount`, `fullStream` → `stream` — die alten Namen laufen noch als deprecated Alias. Alte Tutorials entsprechend mental remappen. Für aktuelle Patterns immer `node_modules/ai/docs/` oder https://sdk.vercel.ai/docs konsultieren — die API entwickelt sich schnell.

❌ **Schlecht**
```ts
// Freier Text, dann selbst parsen
const { text } = await generateText({ ... });
const summary = text.split("Summary:")[1]; // bricht ständig
```

## Werkzeuge
- `.claude/techstack/vercel-ai-sdk.md` — Core SDK
- `.claude/techstack/zod.md` — Structured Output Schemas
- `.claude/techstack/sentry.md` — LLM-Error-Monitoring
- Agent `prompt-writer` — Prompt-Design + Evals
- **AI Gateway Dashboard** — Kosten, Latenz, Fehler-Rate
- **Vercel Flags** — A/B-Tests bei Prompt-Versionen

## Ausnahmen
- **Experimente / Prototypen**: lockere Regeln, aber nie in Prod ohne Structured Output
- **Hochvolumige Background-Jobs**: kleineres Modell, kein Streaming, aggressives Caching
- **Sensitive Domänen** (Legal, Medical, Finance): **niemals** ohne Human-Review in Prod
