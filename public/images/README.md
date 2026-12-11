# public/images/

**UI-Bilder**: Hero-Images, Feature-Illustrationen, Section-Backgrounds, Platzhalter. Alles, was **direkt Teil der Seite** ist.

Abgrenzung:
- **Marken-Assets** (Logo, Wordmark) → `public/logos/`
- **Editorial/CMS-Content** (Blog-Bilder, Teamfotos) → `public/content/`
- **Videos** → `public/videos/`

## Struktur
Nach Feature oder Page gruppieren, nicht flach ablegen:
```
images/
├── marketing/           ← Landing-Page Assets
│   ├── hero.avif
│   └── feature-a.avif
├── auth/                ← Login/Signup-Illustrationen
├── empty-states/        ← „keine Daten"-Illustrationen
├── placeholders/        ← Fallback-Bilder (User-Avatare ohne Upload, etc.)
└── social/              ← Static OG-Fallbacks (dynamisch besser)
```

## Konventionen
- **Naming**: kebab-case, beschreibend (`pricing-comparison.avif`)
- **Formate**: AVIF > WebP > JPG. SVG für flache Illustrationen.
- **Max 2 MB pro Datei** — vorher komprimieren
- **2x-Varianten nicht nötig** — `next/image` macht das dynamisch
- **Alt-Texte** werden im Code gesetzt, nicht im Dateinamen

## Verwendung
```tsx
import Image from "next/image";

<Image
  src="/images/marketing/hero.avif"
  alt="Produktvorschau auf dem Desktop"
  width={1200}
  height={600}
  priority   // für LCP-Bilder
/>
```

Oder mit statischem Import (bessere Type-Sicherheit):
```tsx
import heroImg from "@/public/images/marketing/hero.avif";

<Image src={heroImg} alt="..." priority />
```

## Empfehlungen nach Use-Case

| Use-Case | Tipp |
|----------|------|
| Hero-Bild | `priority` Prop setzen (LCP-Kandidat) |
| Unter dem Fold | Default lazy-loading reicht |
| Decorative (rein dekorativ) | `alt=""` + `aria-hidden` |
| Mit Text drauf | SVG oder Text separat rendern (a11y) |
| Platzhalter während Upload | `placeholder="blur"` wenn möglich |

## Anti-Patterns
- ❌ `IMG_3847.jpg` oder `Screenshot 2025-04-15.png` — kein Kontext
- ❌ 8 MB PNG für ein Hero-Bild
- ❌ Denselben Inhalt in mehreren Formaten ablegen — `next/image` macht das
- ❌ Im Code statisch auf `.jpg` setzen, wenn AVIF verfügbar

## Siehe auch
- `.claude/rules/performance.md` — Core Web Vitals, `next/image`
- `.claude/rules/accessibility.md` — Alt-Texte
