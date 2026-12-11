# public/logos/

**Marken-Assets**: Logo-Varianten, Wordmark, Submark, Partner-/Kunden-Logos. Alles, was zur visuellen Identität gehört.

Abgrenzung:
- **UI-Bilder** (Hero, Features) → `public/images/`
- **Icons für UI** → `lucide-react` (keine eigenen SVGs pflegen)
- **Favicon + App-Icons** → `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`

## Struktur
```
logos/
├── brand/                  ← Eigene Marke
│   ├── logo.svg            ← Haupt-Logo (full)
│   ├── logo-dark.svg       ← für helle Hintergründe
│   ├── logo-light.svg      ← für dunkle Hintergründe
│   ├── wordmark.svg        ← nur Schriftzug
│   ├── submark.svg         ← nur Zeichen/Monogramm
│   └── favicon.svg         ← Kopie für Externe-Referenzen (falls gebraucht)
├── partners/               ← Kunden-/Partner-Logos
│   ├── acme.svg
│   └── globex.svg
└── integrations/           ← Tool-Logos (z.B. für „Integriert mit")
    ├── stripe.svg
    └── slack.svg
```

## Konventionen
- **Primär SVG**: skaliert, klein, barrierefrei-freundlich
- **Naming**: `<name>.svg`, Varianten mit Suffix (`-dark`, `-light`, `-mono`)
- **Viewbox sauber**: keine Transforms im SVG (export aus Figma/Illustrator mit „Outline")
- **svgo** durchlaufen lassen — entfernt Kommentare und Metadata
- **Farb-Varianten statt CSS-Filter**: `logo-dark.svg` + `logo-light.svg` statt `filter: invert()`
- **Keine eingebetteten Fonts** — Outline/Path konvertieren

## Verwendung

### Als `<Image>` (wenn PNG/Raster)
```tsx
import Image from "next/image";
<Image src="/logos/brand/logo.svg" alt="Firma Logo" width={200} height={40} />
```

### Als Inline-SVG (für Styling/Animation)
Wenn du das Logo per CSS animieren oder einfärben willst, importiere es als React-Component:
```tsx
import Logo from "@/public/logos/brand/logo.svg";  // mit svgr-plugin

<Logo className="fill-primary h-8" />
```
(svgr-Setup nötig — siehe `.claude/techstack/nextjs.md`)

### Via `<img>` (keep-it-simple)
```tsx
<img src="/logos/brand/logo.svg" alt="Firma Logo" className="h-8" />
```

## Rechtliches
- **Fremde Logos** (Partner, Integrationen): nur mit Erlaubnis oder unter Pressekits/Media-Kits der Anbieter nutzen
- **Eigenes Logo**: definiere in `brand/`-Ordner Guidelines (Mindestabstand, Mindestgröße, Farbwerte) — optional als `brand/guidelines.md`

## Anti-Patterns
- ❌ PNG-Logo mit transparenter Kante, weißer Rand bei dunkler Darstellung
- ❌ `logo-final-v2.svg`, `logo-new.svg` — lass Git die Versionierung machen
- ❌ Logo als Text auf Bild (nicht a11y-freundlich, nicht skalierbar)
- ❌ SVG mit eingebetteten Bitmap-Images (verliert die Vorteile)

## Siehe auch
- `.claude/rules/design-principles.md` — Brand-Konsistenz, Voice & Tone
- `.claude/rules/accessibility.md` — Alt-Texte für Logos
