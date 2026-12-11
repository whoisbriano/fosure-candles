---
name: Vercel Analytics + Speed Insights
category: Monitoring / Analytics
docs: https://vercel.com/docs/analytics
---

# Vercel Analytics + Speed Insights

## Zweck
- **Analytics**: Privacy-freundliche Traffic-Messung (Pageviews, Referrer, Geo), keine Cookies, GDPR-kompatibel.
- **Speed Insights**: Echte Core Web Vitals aus dem Feld (LCP, INP, CLS).

## Wann einsetzen
Default für jede öffentliche Website/App auf Vercel. Minimaler Setup-Aufwand.

## Konventionen
- Beide Komponenten im Root-Layout mounten (Server Component ok)
- Custom-Events nur wenn wirklich gebraucht → eher PostHog für detaillierte Product-Analytics
- Sampling Rate in Production auf 100% lassen, außer Kostendruck

## Setup
```bash
pnpm add @vercel/analytics @vercel/speed-insights
```

```tsx
// app/layout.tsx
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
```

## Custom Events (optional)
```ts
import { track } from "@vercel/analytics";
track("signup", { plan: "pro" });
```

## Abgrenzung
- **Analytics** (Vercel) — schlank, Pageviews
- **PostHog** — Product-Analytics, Funnels, Feature-Flags (wenn nötig, zusätzlich)
- **Speed Insights** — Performance, nicht Traffic

## Links
- Analytics: https://vercel.com/docs/analytics
- Speed Insights: https://vercel.com/docs/speed-insights
