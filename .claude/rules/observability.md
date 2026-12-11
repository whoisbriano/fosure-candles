---
name: Observability
scope: project-wide
---

# Observability

## Zweck
Macht den Zustand und das Verhalten des Systems sichtbar — für Debugging, Performance-Analyse, Incident-Response. Ziel: wenn etwas kaputtgeht, siehst du es schnell und weißt genug, um es zu fixen.

Ergänzt `.claude/techstack/sentry.md` und `.claude/techstack/vercel-analytics.md` (wie die Tools funktionieren) um die Projekt-Konventionen (was, wann, wie loggen/tracken).

## Die drei Säulen
```
┌──────────┬──────────────┬─────────────────────┐
│ Logs     │ Was passiert?│ console, Sentry     │
├──────────┼──────────────┼─────────────────────┤
│ Metrics  │ Wie viel?    │ Web Vitals, Analytics│
├──────────┼──────────────┼─────────────────────┤
│ Traces   │ Wie lange?   │ Sentry Performance  │
└──────────┴──────────────┴─────────────────────┘
```

## Regeln

### Logging

#### Wann loggen?
- **Immer**: uncaught Errors (Sentry macht das automatisch), Webhook-Empfang, Auth-Events (Login/Logout), kostenrelevante Aktionen (LLM-Calls mit Tokens)
- **Nie**: im Happy-Path pro Request (spammt Logs), bei jedem DB-Read (zu viel)
- **Bei Bedarf**: unerwartete Zustände (mit `console.warn` + Sentry-Breadcrumb)

#### Log-Level
- `error` — unerwarteter Zustand, Recovery nötig
- `warn` — ungewöhnlich, aber kein Bruch (z.B. Fallback gegriffen)
- `info` — wichtige Business-Events (Signup, Payment)
- `debug` — nur Dev-Env

#### Log-Format
- **Strukturiert**: Objekte, nicht Strings-concat
  ```ts
  console.log({ event: "user.signup", userId, plan });
  // statt: console.log(`User ${userId} signed up for ${plan}`)
  ```
- **Konsistente Felder**: `event`, `userId` (wenn vorhanden), `requestId`, `ts`
- **Keine PII**: keine Emails, Passwörter, Tokens im Log (siehe unten)

### PII-Scrubbing (Pflicht)
Logs landen in Sentry, Vercel-Logs, ggf. Drittsystemen — PII gehört dort nicht rein.

**In Sentry** — zentral in `lib/sentry/options.ts`, genutzt von `instrumentation-client.ts`, `sentry.server.config.ts` und `sentry.edge.config.ts`:
```ts
Sentry.init({
  // ...
  // Sentry ≥ 11: `sendDefaultPii` gibt es nicht mehr. Ohne `dataCollection`
  // werden Cookies, Header, Bodies, User-Daten und lokale Variablen gesendet!
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpBodies: [],
    databaseQueryData: false,
    stackFrameVariables: false,
    // ...
  },
  beforeSend: (event) => scrubEvent(event),     // Fehler: E-Mails/Tokens in Messages + URLs
  beforeSendSpan: (span) => scrubSpan(span),    // Performance-Spans: volle URL inkl. Query!
});
```
- **Beide Hooks sind Pflicht**: `beforeSend` greift nur bei Error-Events. Spans tragen die komplette URL (`http.target`) — bei Magic-Link-/OAuth-Callbacks inkl. Token.
- Neue sensible Query-Parameter → in `lib/sentry/scrub-pii.ts` und `SENSITIVE_QUERY_PARAMS` ergänzen (mit Test).

**In eigenem Logging**:
- **Nie** ganze Request-Bodies loggen
- Emails → User-ID statt Email-Adresse
- Passwörter/Tokens → nie, auch nicht in Fehler-Messages
- IP-Adressen — wenn geloggt, dann pseudonymisiert oder DSGVO-konform

### Sentry-Breadcrumbs
Bei komplexen Flows manuelle Breadcrumbs, die im Fehlerfall Kontext liefern:
```ts
Sentry.addBreadcrumb({
  category: "payment",
  message: "charge initiated",
  level: "info",
  data: { amount, currency },  // keine PII
});
```

### Metrics / Analytics

#### Web Vitals
- Via `@vercel/speed-insights` automatisch (siehe `.claude/techstack/vercel-analytics.md`)
- Keine Custom-Performance-Metriken ohne Grund

#### Custom Events (Business-Metrics)
- Via `@vercel/analytics`: `track("signup", { plan })`
- **Sparsam**: nur Events mit klarer Business-Frage („wie viele Signups in Plan X pro Woche?")
- **Konsistentes Naming**: Snake_case oder Dot-notation, einheitlich durchziehen (`user.signup`, `payment.completed`)
- **Properties minimal**: keine Arrays, keine Objekte, nur flache Werte
- **Keine PII in Properties**

#### Wo wird getrackt?
- **Server Actions / Route Handlers** — für Business-Events (Signup, Payment)
- **Client Components** — nur für reine UI-Interaktionen (Button-Klick, Modal geöffnet)
- **Nie doppelt** (server UND client für dasselbe Event) — entweder oder

### Tracing
Sentry Performance erfasst automatisch:
- Page-Loads
- Navigations
- Server-Side-Rendering

**Manuelles Tracing** nur bei:
- LLM-Calls (Latenz, Tokens) — Teil von Vercel AI Gateway Observability
- Lang laufenden Jobs
- Komplexen Multi-Step-Flows

```ts
await Sentry.startSpan({ name: "ai.summarize", op: "ai" }, async () => {
  return await summarize(text);
});
```

### Monitoring & Alerts
- **Sentry Issues**: Default-Alerts für neue Errors aktivieren
- **Vercel Speed Insights**: CWV-Regression-Alerts
- **AI Gateway**: Kosten-Alert pro Tag/Woche einrichten
- **Supabase**: DB-CPU-/Connection-Alerts (via Supabase Dashboard)

### Logging im Dev vs. Prod
- **Dev**: `console.*` ok, ausführlich
- **Prod**:
  - `console.error` → geht in Sentry
  - `console.log` → geht in Vercel Runtime Logs (kurze Aufbewahrung)
  - **Nicht** als primäres Monitoring-Tool nutzen

### Request-ID / Trace-ID
- Bei Server Actions / API-Routes: `x-request-id`-Header durchreichen
- In Logs mitgeben, damit verteilte Events korreliert werden können

## Erklärung für Laien

**Warum strukturierte Logs?**
Ein String `"User abc123 logged in at 12:34"` ist schwer zu filtern. Ein Objekt `{event: "user.login", userId: "abc123", ts: "..."}` kannst du in Sentry/Datadog nach Feldern filtern: „alle Logins von User X heute". Ohne Struktur = Heuhaufen-Durchsuchen.

**Warum keine PII in Logs?**
Logs landen oft in Drittsystemen (Sentry, Log-Aggregatoren), werden von Devs gelesen, gebackupt, für unbegrenzt aufbewahrt. Emails im Log sind ein DSGVO-Verstoß, auch wenn nie etwas „passiert". User-IDs sind sicher — Zuordnung möglich, aber nicht lesbar.

**Warum Breadcrumbs?**
Wenn ein Fehler auftritt, siehst du nur die letzte Aktion. Breadcrumbs = „hier war der User, das hat er gemacht, dann kam der Fehler". Macht Debugging 10× schneller.

**Warum nicht alles tracken?**
Jedes Event kostet (Sentry/Analytics-Kontingent, Netzwerk, Noise in den Dashboards). Wenige aussagekräftige Events > 100 Events, die keine Frage beantworten. Vor dem Tracken fragen: „welche Business-Frage beantwortet das?".

## Beispiele

✅ **Gut**
```ts
// lib/auth/service.ts
import * as Sentry from "@sentry/nextjs";
import { track } from "@vercel/analytics/server";

export async function signup(input: SignupInput) {
  try {
    const user = await createUser(input);
    Sentry.addBreadcrumb({ category: "auth", message: "user created", data: { userId: user.id } });
    await track("user.signup", { plan: input.plan });  // kein Email!
    return user;
  } catch (e) {
    Sentry.captureException(e, { extra: { plan: input.plan } });  // kein Email!
    throw e;
  }
}
```

❌ **Schlecht**
```ts
console.log(`User ${email} signed up with password ${password}`);  // PII + Secret!
Sentry.captureMessage(`Payment failed for ${cardNumber}`);  // Kreditkarte!
track("click", { buttonText: "Anmelden" });  // zu granular, kein Business-Wert
```

## Werkzeuge
- `.claude/techstack/sentry.md` — Error + Performance Monitoring
- `.claude/techstack/vercel-analytics.md` — Web Analytics + Speed Insights
- `.claude/techstack/vercel-ai-sdk.md` — AI Gateway Observability
- `.claude/rules/security.md` — PII-Regel, Secrets-Handling
- `.claude/rules/ai-usage.md` — Kosten-Monitoring für LLM-Calls
- Agent `system-auditor` — Observability-Audit
- Agent `debugger` — nutzt Logs/Traces für Root-Cause-Analyse

## Ausnahmen
- **Lokale Dev-Tools**: ausführliches Logging ok, aber nicht committen
- **Prototypen**: minimales Monitoring (Sentry on, Rest später)
- **Background-Jobs**: ausführlicher loggen (Sichtbarkeit wichtiger, weniger Noise-Risiko)
