---
name: Performance
scope: project-wide
---

# Performance

## Zweck
Schnelle Seiten konvertieren besser, werden besser gerankt und frustrieren niemanden. Core Web Vitals sind Ranking-Faktor bei Google.

## Regeln

### Core Web Vitals (Budget)
Gemessen via Vercel Speed Insights / Lighthouse:

| Metrik | Ziel (Good) | Warnung | Bedeutung |
|--------|-------------|---------|-----------|
| **LCP** (Largest Contentful Paint) | < 2.5s | < 4.0s | Bis das größte Element sichtbar ist |
| **INP** (Interaction to Next Paint) | < 200ms | < 500ms | Reaktion auf Klicks/Tastatur |
| **CLS** (Cumulative Layout Shift) | < 0.1 | < 0.25 | Layout-Sprünge während des Ladens |

### Bilder
- **Immer** `next/image` nutzen — nie `<img>` direkt
- `priority` auf Hero-Bild (LCP-Kandidat)
- `sizes` setzen für responsive Bilder
- Formate: AVIF/WebP automatisch via `next/image`
- Dekorative Bilder: `loading="lazy"` ist Default

### Fonts
- `next/font` nutzen — self-hosted, keine CLS durch Font-Swap
- `display: swap` + `adjustFontFallback` (macht `next/font` automatisch)
- Nur benötigte Weights laden (nicht 300/400/500/600/700 ohne Grund)
- Variable Fonts wenn möglich

### JavaScript
- **Server Components als Default** — kein JS im Client senden, wenn nicht nötig
- `"use client"` bewusst setzen, nicht pauschal
- Code-Splitting: `dynamic()` für schwere Client-Komponenten
- Keine großen Libraries im Client (moment.js, lodash) — Tree-shakeable Alternativen
- Bundle-Analyse: `@next/bundle-analyzer` regelmäßig checken

### Daten-Fetching
- Daten in Server Components fetchen, nicht Client
- Paralleles Fetchen (Promise.all) statt Waterfall
- Streaming mit `<Suspense>` für teure Teile
- Cache-Strategie bewusst: `cache: "force-cache"` vs. `"no-store"` vs. Revalidate
- Siehe `.claude/techstack/nextjs.md` für Caching-Basics

### CSS
- Tailwind → keine unused CSS in Production (Purging automatisch)
- Kein CSS-in-JS-Runtime (z.B. altes Emotion/Styled-Components) — ist langsamer
- `@layer` für Kompositions-Klarheit (wenn nötig)

### Third-Party-Scripts
- **Minimal halten** — jedes Script kostet Performance
- `next/script` mit `strategy`:
  - `afterInteractive` (Default)
  - `lazyOnload` für nicht-kritisch (Analytics, Chat-Widgets)
- Pixel/Tracker **nach** Cookie-Consent laden (siehe `.claude/techstack/cookie-consent.md`)

### Ladeverhalten
- LCP-Element im initialen HTML (nicht erst per JS rendern)
- Skeleton/Loading-States für langsame Daten
- Kein Blocking auf Splash-Screens

## Erklärung für Laien

**Warum Core Web Vitals?**
Google rankt Seiten mit besseren CWV höher. Aber selbst ohne Google: Nutzer verlassen langsame Seiten. 1 Sekunde mehr Ladezeit = messbar weniger Conversions. CWV misst, was Nutzer wirklich erleben — nicht nur, wann der Server antwortet.

**Warum `next/image`?**
Ein unoptimiertes 4 MB JPG macht die Seite langsam und kostet dich Bandwidth. `next/image` liefert automatisch:
- Richtige Größe für das Device (Handy bekommt kleineres Bild)
- Modernes Format (AVIF/WebP statt JPG)
- Lazy Loading (nur laden, wenn sichtbar)
- Korrekte Dimensionen (vermeidet Layout-Sprünge)

**Warum Server Components?**
Bei Server Components passiert das Rendering auf dem Server. Der Browser bekommt fertiges HTML — kein JavaScript nötig. Ergebnis: schneller First Paint, weniger zu downloaden, weniger CPU-Last beim Nutzer. Erst bei echter Interaktivität (Form, Modal, Dropdown) wird `"use client"` nötig.

**Was ist CLS?**
Stell dir vor: Du willst auf einen Button klicken, dann springt das Layout, weil ein Bild nachlädt, und du klickst versehentlich auf eine Werbung. Das ist CLS. Verhinderbar durch: feste Breiten/Höhen auf Bildern, Skeleton-Loader, keine Content-Injections nach Initial-Load.

## Beispiele

✅ **Gut**
```tsx
import Image from "next/image";

<Image
  src="/hero.jpg"
  alt="..."
  width={1200}
  height={600}
  priority
  sizes="(max-width: 768px) 100vw, 1200px"
/>
```

```tsx
// Server Component (kein "use client")
export default async function Page() {
  const [user, posts] = await Promise.all([getUser(), getPosts()]);
  return <Dashboard user={user} posts={posts} />;
}
```

❌ **Schlecht**
```tsx
<img src="/hero.jpg" />  // keine Größe → CLS, keine Optimierung

"use client";  // unnötig, blockiert Perf
export default function Page() {
  const [data, setData] = useState(null);
  useEffect(() => { fetch("/api/data").then(r => r.json()).then(setData); }, []);
  // → Waterfall, langsam, kein SSR
}
```

## Werkzeuge
- `.claude/rules/seo.md` — CWV sind Google-Ranking-Faktor, siehe dort für SEO-Hebel
- `.claude/techstack/vercel-analytics.md` — Speed Insights (echte CWV aus dem Feld)
- `.claude/techstack/nextjs.md` — Server Components, Streaming, Caching
- `.claude/techstack/tailwind.md` — Purging für kleines CSS-Bundle
- **Lighthouse** (Chrome DevTools) — Lab-Data
- **Chrome DevTools Performance Tab** — für tiefere Analyse
- **@next/bundle-analyzer** — Bundle-Size inspizieren

## Ausnahmen
- **Interne Tools**: CWV weniger kritisch (aber 3s+ ist überall schlecht)
- **Komplexe interaktive Tools** (Editor, Dashboard): LCP/INP-Budget muss evtl. angepasst werden, aber nicht ignoriert
- **Admin-Bereiche**: hier ist Funktionalität > Performance im Grenzfall ok
