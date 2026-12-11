# public/fonts/

**Custom Fonts** als Fallback. Nur nutzen, wenn `next/font` nicht reicht.

## Zuerst: nutze `next/font`

`next/font` ist der **empfohlene** Weg für Fonts in Next.js:
- Self-hosted automatisch (keine externen Requests zu Google Fonts)
- Variabel + subsetzt automatisch
- Preload + Font-Display-Swap richtig konfiguriert
- Keine CLS durch Font-Swap (mit `adjustFontFallback`)

```tsx
// app/layout.tsx
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"], display: "swap" });

<html className={inter.className}>...</html>
```

Für lokale Fonts (ohne `public/fonts/`):
```tsx
import localFont from "next/font/local";
const myFont = localFont({
  src: "./my-font.woff2",
  display: "swap",
});
```

## Wann `public/fonts/` doch nutzen?
- **Legacy-Code**, der direkt auf `/fonts/<file>.woff2` verweist
- **Externe Tools** (E-Mail-Templates, PDF-Generator), die über URL laden
- **Custom Foundry-Fonts** mit speziellen Lizenz-Requirements
- **A/B-Test-Schriften**, die nicht im Build eingebunden werden sollen

Sonst: `next/font` bevorzugen.

## Struktur
```
fonts/
├── brand/
│   ├── my-brand-regular.woff2
│   ├── my-brand-medium.woff2
│   └── my-brand-bold.woff2
└── fallback/
    └── custom-fallback.woff2
```

## Konventionen

### Formate
- **`.woff2`** als Default — kleinste Dateien, moderne Browser (95%+ Support)
- **`.woff`** nur als Fallback, wenn IE-Support (unwahrscheinlich für neue Projekte)
- **Keine `.ttf`/`.otf`** ausliefern — zu groß

### Naming
- kebab-case
- Variante im Namen: `my-font-regular`, `my-font-medium`, `my-font-bold`, `my-font-italic`
- Variabel: `my-font-var.woff2`

### Subsetting
- Nur die Glyphen, die du brauchst (z.B. `latin`, `latin-ext`)
- Tool: [glyphhanger](https://github.com/zachleat/glyphhanger)
- Spart oft 50–80% Dateigröße

### Lizenzen
- **Prüfen vor Commit**: darf die Font überhaupt selbst gehostet werden?
- Google Fonts: alle OFL → ok
- Foundry-Fonts: Lizenz-Datei im `fonts/`-Ordner aufbewahren

## Verwendung (wenn direkt)

### CSS
```css
/* app/globals.css */
@font-face {
  font-family: 'MyBrand';
  src: url('/fonts/brand/my-brand-regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
```

### Mit Tailwind
```ts
// tailwind.config.ts
export default {
  theme: {
    extend: {
      fontFamily: {
        brand: ['MyBrand', 'system-ui', 'sans-serif'],
      },
    },
  },
};
```

## Performance
- **`font-display: swap`** — Text wird sofort angezeigt mit Fallback-Font, wechselt dann
- **Preload kritische Fonts** im `<head>`:
  ```tsx
  <link rel="preload" href="/fonts/brand/my-brand-regular.woff2"
        as="font" type="font/woff2" crossOrigin="" />
  ```
- **CLS minimieren**: `size-adjust`, `ascent-override`, `descent-override` in `@font-face` — oder `next/font`s automatisches `adjustFontFallback`

## Anti-Patterns
- ❌ TTF/OTF ausliefern
- ❌ 10 Font-Weights ohne Grund (3 reichen meist: regular, medium, bold)
- ❌ Kein `font-display: swap` → FOIT (Flash of Invisible Text)
- ❌ Google-Fonts per `<link>` zu Google-CDN → Privacy-Problem in EU

## Siehe auch
- `.claude/techstack/nextjs.md` — `next/font` Setup
- `.claude/rules/performance.md` — Font-Loading, CLS
- [web.dev: Optimize Font Loading](https://web.dev/articles/font-display)
