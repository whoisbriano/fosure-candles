---
name: Cookie Consent
category: Compliance / GDPR
docs: https://cookieconsent.orestbida.com
---

# Cookie Consent

## Zweck
GDPR-/TTDSG-konforme Einwilligung für Cookies und Tracking. Pflicht in DE/EU sobald nicht-essenzielle Scripts geladen werden (Analytics, Marketing, externe Embeds).

## Default-Empfehlung
**vanilla-cookieconsent** (`cookieconsent` v3) — Open Source, leichtgewichtig, framework-unabhängig, granulare Kategorien.

## Wann einsetzen
- Öffentliche Websites mit Nutzern aus DE/EU
- Sobald externe Scripts/Pixel (Google, Meta, Hotjar, …) geladen werden
- **Vercel Web Analytics** ist cookie-frei → **ohne** Consent nutzbar
- **Speed Insights** → ebenfalls cookie-frei

## Konventionen
- Kategorien: `necessary` (immer aktiv), `analytics`, `marketing`, `preferences`
- Scripts mit `type="text/plain"` + `data-category` laden → werden erst nach Consent aktiviert
- Consent-Log persistieren (Cookie oder Backend) für Nachweispflicht
- Sprache: deutsch + englisch mindestens
- Impressum + Datenschutz-Link aus Dialog erreichbar

## Setup
```bash
pnpm add vanilla-cookieconsent
```

```ts
// components/cookie-consent.tsx
"use client";
import { useEffect } from "react";
import * as CC from "vanilla-cookieconsent";
import "vanilla-cookieconsent/dist/cookieconsent.css";

export function CookieConsent() {
  useEffect(() => {
    CC.run({
      categories: {
        necessary: { enabled: true, readOnly: true },
        analytics: {},
        marketing: {},
      },
      language: {
        default: "de",
        translations: { de: { /* ... */ }, en: { /* ... */ } },
      },
    });
  }, []);
  return null;
}
```

## Alternativen
- **Managed (Enterprise)**: Cookiebot, Usercentrics, Iubenda — mit Consent-Log, Legal-Updates, Audit-Reports
- **React-spezifisch**: `react-cookie-consent` (einfacher, weniger flexibel)
- **Klaro!** — gut für komplexere Consent-UIs

## Zusatz-Konventionen
- Tracking-Scripts **conditional** rendern: erst nach `cc.acceptedCategory('analytics')`
- Für Next.js Analytics-Integrationen (PostHog, GA): `consent`-API des jeweiligen Tools nutzen
- Double-Opt-In für Newsletter zusätzlich via Resend/Plunk

## Links
- vanilla-cookieconsent: https://cookieconsent.orestbida.com
- TTDSG (DE): https://www.gesetze-im-internet.de/ttdsg
