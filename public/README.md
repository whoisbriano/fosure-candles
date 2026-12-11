# public/

Statische Assets, die unter `https://<domain>/<pfad>` direkt ausgeliefert werden. Keine Verarbeitung durch Next.js — was hier liegt, liegt später 1:1 auf dem Server.

## Struktur

```
public/
├── images/       ← UI-Bilder (Hero, Features, Illustrations)
├── logos/        ← Marken-Assets (Logo, Wordmark, Partner-Logos)
├── content/      ← Editorial/CMS-Overflow (Blog-Bilder, Teamfotos)
├── videos/       ← selbst gehostete Videos
├── fonts/        ← Custom Fonts (wenn nicht über next/font)
└── misc/         ← alles andere (Downloads, Legal-PDFs, Sonstiges)
```

## Wann `public/` vs. `app/`?

Manche Assets gehören in `app/`, nicht `public/` — Next.js-Konvention:

| Asset | Wo |
|-------|-----|
| `favicon.ico` | `app/favicon.ico` |
| App-Icons (Homescreen, PWA) | `app/icon.png`, `app/apple-icon.png` |
| Dynamische OG-Images | `app/opengraph-image.tsx` (pro Route) |
| `robots.txt`, `sitemap.xml` | generiert durch `next-sitemap` |

Alles andere (Inhalts-Bilder, Logos, Videos, Downloads): hier in `public/`.

## Konventionen

### Naming
- **kebab-case**: `hero-background.jpg`, nicht `IMG_3847.jpg` oder `HeroBG.JPG`
- **Beschreibend**: Kontext erkennbar ohne Datei zu öffnen
- **Keine Versionsnummern im Namen**: statt `logo-final-v3.svg` → Git macht Versionierung

### Formate
- **SVG** wenn möglich (Logos, Icons) — skaliert, klein
- **AVIF/WebP** für Fotos — kleiner als JPG bei gleicher Qualität
- **`next/image` nutzt Varianten dynamisch** — Original in hoher Qualität reicht
- Originale **komprimieren** bevor committen: Squoosh, ImageOptim, svgo

### Größen
- Fotos: **max 2 MB** — alles darüber komprimieren
- SVGs: **svgo** durchlaufen lassen (entfernt Metadata)
- Videos: siehe `videos/README.md`

### Gruppierung
- Nicht flach werfen: bei vielen Assets pro Feature/Page gruppieren
  ```
  public/images/
    marketing/
      hero.avif
      feature-a.avif
    blog/
      2026-04-post.avif
  ```
- Brand-Assets konsistent in `logos/`, nicht gemischt mit Content

## Werkzeuge
- `next/image` nutzt Dateien aus `public/` direkt via `/<pfad>` ohne `public/`-Präfix im Code
- `next/font` für Fonts — `fonts/` nur als Fallback
- `.claude/rules/performance.md` — Bild-Optimierung, CWV
- `.claude/rules/design-principles.md` — Brand-Konsistenz

## Beispiel (Next.js)
```tsx
import Image from "next/image";
import heroImg from "@/public/images/marketing/hero.avif";

<Image src={heroImg} alt="..." priority />
// oder string-Pfad:
<Image src="/images/marketing/hero.avif" width={1200} height={600} alt="..." />
```

## Siehe auch
- `images/README.md`, `logos/README.md`, `content/README.md`, `videos/README.md`, `fonts/README.md`, `misc/README.md` — Detail-Konventionen pro Asset-Typ
