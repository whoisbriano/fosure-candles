---
name: Sentry
category: Error Monitoring
docs: https://docs.sentry.io/platforms/javascript/guides/nextjs
---

# Sentry

## Zweck
Error- und Performance-Monitoring für Production: Stack-Traces, Source-Maps, Session-Replay, Performance-Traces.

## Wann einsetzen
Default ab Production-Deploy. Ohne Sentry (oder Äquivalent) bist du blind gegenüber Prod-Fehlern.

## Konventionen
- **Im Template vorkonfiguriert** (Sentry 11) — kein Wizard nötig. Aktiv, sobald `NEXT_PUBLIC_SENTRY_DSN` gesetzt ist; ohne DSN bleibt Sentry komplett aus
- DSN aus Env-Var, **nicht** hardcoden
- Environments kommen aus `NEXT_PUBLIC_VERCEL_ENV` (`production` / `preview` / `development`)
- Source-Maps-Upload nur, wenn `SENTRY_AUTH_TOKEN` gesetzt ist (CI / Vercel)
- `tracesSampleRate`: Production 0.1, sonst 1.0 (in `lib/sentry/options.ts`)
- **PII**: `dataCollection` + `beforeSend` + `beforeSendSpan` — Details in `.claude/rules/observability.md`. Nie `dataCollection` lockern ohne Datenschutz-Review
- Session Replay ist bewusst **nicht** aktiv (Bildschirmaufzeichnung → Cookie-Consent + Masking nötig)
- `ignoreErrors` für bekannte Noise-Patterns pro Projekt ergänzen

## Dateien
| Datei | Zweck |
|-------|-------|
| `lib/sentry/options.ts` | Gemeinsame Optionen (DSN, Sample-Rate, `dataCollection`, Hooks) |
| `lib/sentry/scrub-pii.ts` | Entfernt E-Mails + sensible Query-Parameter aus Events und Spans (getestet) |
| `instrumentation.ts` | Lädt Server-/Edge-Config, `onRequestError` für Server-Fehler |
| `instrumentation-client.ts` | Browser-Init + `onRouterTransitionStart` |
| `sentry.server.config.ts` / `sentry.edge.config.ts` | Server- bzw. Edge-Init |
| `app/global-error.tsx` | Fängt Crashes im Root-Layout |
| `next.config.ts` | `withSentryConfig` (Import aus `@sentry/nextjs/config` seit v11) |

## Bundle-Größe
- Sentry erhöht das geteilte Client-JS um ca. 85 kB (gemessen: 104 → 188 kB)
- Hebel: `bundleSizeOptimizations: { excludeTracing: true }` in `next.config.ts` spart ~32 kB, schaltet aber Browser-Performance-Traces ab (Web Vitals kommen dann nur noch aus Vercel Speed Insights)

## Env-Vars
```
NEXT_PUBLIC_SENTRY_DSN=...
SENTRY_AUTH_TOKEN=...   # nur CI/Vercel
SENTRY_ORG=...
SENTRY_PROJECT=...
```

## Manuelles Capture
```ts
import * as Sentry from "@sentry/nextjs";

try {
  await risky();
} catch (e) {
  Sentry.captureException(e, { extra: { userId } });
  throw e;
}
```

## Integration
- **Vercel**: Sentry-Integration im Marketplace (Auto-Env-Vars, Source-Maps)
- **Next.js**: Error-Boundaries automatisch capturen
- **GitHub Actions**: Release-Tagging bei Deploy

## Links
- Next.js-Guide: https://docs.sentry.io/platforms/javascript/guides/nextjs
