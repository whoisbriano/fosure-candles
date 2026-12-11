# public/content/

**Editorial-Inhalte**: Blog-Bilder, Teamfotos, Press-Kit-Fotos, CMS-Overflow-Assets. Assets, die zu redaktionellem Content gehören — nicht zur UI-Struktur.

Abgrenzung:
- **UI-Bilder** (Hero, Features) → `public/images/`
- **Marken-Assets** (Logo) → `public/logos/`
- **Content, der vom CMS kommt** (Sanity) → besser direkt im CMS, nur für statische Fallbacks hier

## Struktur
Nach Content-Typ und Datum/Slug gruppieren:
```
content/
├── blog/
│   ├── 2026-04-neue-features/
│   │   ├── cover.avif
│   │   └── inline-01.avif
│   └── 2026-03-rebrand/
│       └── cover.avif
├── team/
│   ├── jane-doe.avif
│   └── max-muster.avif
├── press/
│   ├── ceo-interview-q4.pdf
│   └── logo-bundle.zip
└── events/
    └── summit-2026/
        └── keynote-photo.avif
```

## Konventionen
- **Naming**: kebab-case, Datum/Slug wenn Blog
- **Blog-Bilder** pro Post in eigenem Ordner (Datum + Slug)
- **Team-Fotos**: `firstname-lastname.avif`
- **Formate**: AVIF/WebP für Fotos, PDF für Downloads
- **Max 2 MB** — vorher komprimieren
- **Kein Commit von Original-RAW-Fotos** — nur die veröffentlichte Version

## Vorsicht: CMS-Kollision
Wenn du Sanity (oder anderes CMS) nutzt, gehört redaktioneller Content normalerweise **dort** hin — nicht in `public/`. Gründe:
- CMS macht Bildvarianten dynamisch
- Redakteur:innen können ohne Git editieren
- Versionierung auf Content-Ebene

Hier in `public/content/` nur:
- **Statische Fallbacks** (bis CMS migriert ist)
- **Team-Fotos** bei kleinen Projekten ohne eigenes CMS-Modul dafür
- **Press-Kit-Downloads** (PDFs, Zip-Bundles)

## Verwendung

### Blog-Bilder
Wenn Blog-Posts aus Sanity kommen, sind Bilder dort. Wenn statisches MDX:
```tsx
import Image from "next/image";

<Image
  src="/content/blog/2026-04-neue-features/cover.avif"
  alt="Screenshot der neuen Dashboard-Features"
  width={1200}
  height={630}
/>
```

### Team-Fotos
```tsx
<Image
  src="/content/team/jane-doe.avif"
  alt="Jane Doe, CEO"
  width={400}
  height={400}
  className="rounded-full"
/>
```

### Downloads
```tsx
<a href="/content/press/logo-bundle.zip" download>
  Press-Kit herunterladen
</a>
```

## Anti-Patterns
- ❌ Alles flach in `content/` ohne Gruppierung → nach 20 Posts chaotisch
- ❌ Original-RAW-Fotos (50 MB) committen
- ❌ Inhalte, die via CMS gepflegt werden, hier parallel ablegen
- ❌ Datum als `DD.MM.YYYY` statt ISO (`2026-04-15` ist sortierbar)

## Siehe auch
- `.claude/techstack/sanity.md` — wenn CMS genutzt wird
- `.claude/rules/performance.md` — Bild-Optimierung
- `.claude/rules/seo.md` — Alt-Texte, OG-Images für Blog-Posts
