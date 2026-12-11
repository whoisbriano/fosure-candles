# public/misc/

**Auffangbecken** für alles, was in keinen anderen `public/`-Unterordner passt: Downloads, Legal-PDFs, Domain-Verifikationen, einmalige Assets.

## Was rein darf

### Downloads für User
- AGB, Datenschutz, Impressum als PDF (wenn nicht nur Seiten)
- Produkt-Datenblätter, Whitepapers
- Beispiel-Dateien (Templates, CSV-Exports)

### Domain-Verifikationen
- `.well-known/`-Dateien gehören eigentlich in `public/.well-known/` (nicht hier!)
- Aber: Google-Search-Console-HTML, Apple-Merchant-Validation, etc. — falls einmalig

### Einmalige Assets
- Redirect-Targets
- Legacy-Assets, die von externen Links angesprungen werden

### Mit Vorsicht
- **Nicht als Sammelsurium** missbrauchen — wenn 10+ Dateien hier liegen, Struktur schaffen
- **Nichts Sensibles** — alles unter `public/` ist öffentlich via URL erreichbar

## Was **nicht** rein gehört
- **UI-Bilder** → `public/images/`
- **Marken-Assets** → `public/logos/`
- **Editorial/Blog** → `public/content/`
- **Videos** → `public/videos/`
- **Fonts** → `public/fonts/`
- **Secrets, Configs, Backups** → **niemals** in `public/`
- **User-Uploads** → `supabase/storage/` oder Vercel Blob, nicht `public/`

## Struktur (flexibel, aber diszipliniert)
```
misc/
├── legal/
│   ├── agb.pdf
│   ├── datenschutz.pdf
│   └── impressum.pdf
├── downloads/
│   ├── whitepaper-2026.pdf
│   └── product-datasheet.pdf
├── verifications/
│   ├── google-site-verification.html
│   └── apple-developer-merchantid-domain-association
└── press/
    └── factsheet.pdf
```

## Konventionen
- **kebab-case** Dateinamen
- **Datum in Namen** nur bei versionierten Dokumenten (`agb-2026-04.pdf`) — sonst nicht nötig
- **Keine Originale** (PSD, INDD, Keynote) — nur die ausgelieferte Version
- **PDF-Größen** optimieren (Smallpdf, Acrobat Optimize)

## Verwendung

### Download-Link
```tsx
<a href="/misc/legal/datenschutz.pdf" download>
  Datenschutzerklärung (PDF)
</a>
```

### Tracking-Link
Wenn du Downloads tracken willst:
```tsx
import { track } from "@vercel/analytics";

<a
  href="/misc/downloads/whitepaper-2026.pdf"
  download
  onClick={() => track("download", { file: "whitepaper-2026" })}
>
  Whitepaper herunterladen
</a>
```

### Legal-Seiten
Wenn Texte dynamisch sein sollen → als Next.js-Page rendern statt PDF.
PDFs nur für: formell benötigte Versionen, Offline-Nutzung, rechtlich archivierte Snapshots.

## Wachstums-Regel
Wenn hier **mehr als 10 Dateien** oder **>3 Unterordner** liegen: Zeit für eigene Top-Level-Ordner unter `public/` — z.B. `public/legal/`, `public/downloads/`.

## Anti-Patterns
- ❌ Als „ich-weiß-nicht-wohin"-Deponie ohne innere Struktur
- ❌ Sensitive Dokumente (Verträge, interne Specs) — alles public abrufbar
- ❌ User-generierte Uploads — gehört in Storage (Supabase/Vercel Blob)
- ❌ Mehrere Versionen desselben Dokuments unorganisiert

## Siehe auch
- `.claude/rules/security.md` — keine Secrets im Client
- `.claude/techstack/supabase.md` — Storage für User-Uploads
