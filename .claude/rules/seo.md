---
name: SEO
scope: project-wide
---

# SEO

## Zweck
Suchmaschinen und Social Media sollen Seiten korrekt indexieren und anzeigen. Ziel: auffindbar (Google), teilbar (OG-Previews), strukturiert (Schema.org).

## Regeln

### Metadata (Next.js App Router)
- **Jede Seite** hat `metadata` oder `generateMetadata`-Export
- **Titel-Format**: `"Seitentitel | Marke"` — Marke via `title.template` in Root-Layout
- **Description**: 150–160 Zeichen, einzigartig pro Seite, enthält Keyword und CTA
- **Canonical**: bei duplizierbaren Inhalten setzen
- **Robots**: `index, follow` als Default, für Admin/Drafts explizit `noindex`

### Open Graph & Twitter
- **OG-Image**: 1200×630 px, unter 8 MB, PNG/JPG
- **Dynamische OG-Images** mit Next.js `opengraph-image.tsx` für Blog-Posts, Produkte
- Felder immer setzen: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`
- Twitter: `summary_large_image` als Default

### URLs & Slugs
- `kebab-case` in URLs: `/blog/neues-feature-xy` statt `/blog/NeuesFeatureXy`
- Keine Trailing Slashes (oder konsistent — nicht mischen)
- Keine Tracking-Params in kanonischen URLs
- Stabile URLs: Slugs nicht ohne Redirects ändern (301 einrichten)

### Strukturierte Daten (Schema.org / JSON-LD)
- Für Blog-Posts: `BlogPosting`
- Für Produkte: `Product` + `Offer`
- Für Landingpages: `Organization` + `WebSite` im Root-Layout
- FAQ-Sektion: `FAQPage`
- Einbau via `<script type="application/ld+json">` in Server Component
- **Testen** mit Google Rich Results Test

### Sitemap & Robots
- `next-sitemap` nutzen (siehe `.claude/techstack/next-sitemap.md`)
- `robots.txt` auto-generiert
- Admin/API-Routes: `disallow`
- Sitemap referenzieren in `robots.txt`

### Content-Ebene
- **H1**: pro Seite genau **eine** — entspricht dem Seitentitel
- Heading-Hierarchie: H1 → H2 → H3, keine Sprünge
- Alt-Texte auf Bildern (siehe `.claude/rules/accessibility.md`)
- Interne Links mit beschreibendem Anchor-Text (`"Mehr zu Preisen"` statt `"hier klicken"`)
- Externe Links: `rel="noopener"` + bei Werbung `rel="sponsored"`

### Performance (SEO-relevant)
- Core Web Vitals sind Ranking-Faktor → siehe `.claude/rules/performance.md`
- Mobile-First Indexing: Seite muss mobil funktionieren

## Erklärung für Laien

**Warum Metadata?**
Google zeigt in den Suchergebnissen den `<title>` und die `meta description`. Wenn die fehlen oder generisch sind, klickt niemand. Gute Titles/Descriptions sind wie eine kleine Werbeanzeige — sie entscheiden über den Klick.

**Warum OG-Images?**
Wenn du einen Link auf WhatsApp, Slack, LinkedIn, Twitter teilst, zeigen die eine Vorschau. Ohne OG-Image: langweiliger grauer Kasten. Mit: auffällige Karte mit Bild + Titel + Description. Der Unterschied in Klickrate ist massiv.

**Warum strukturierte Daten?**
Das sind Meta-Infos für Suchmaschinen in maschinenlesbarer Form (JSON-LD). Google nutzt sie für „Rich Results" (Bewertungssterne, Preise, FAQ-Boxen) direkt in der Suche. Kostet wenig Aufwand, kann die Sichtbarkeit stark verbessern.

**Warum eine H1?**
Google nutzt die H1 als Haupt-Thema-Indikator der Seite. Mehrere H1 verwässern das. Denk dran: H1 = Überschrift des Dokuments, H2 = Hauptabschnitte, H3 = Unterabschnitte — wie in einem Buch.

## Beispiele

✅ **Gut**
```tsx
// app/blog/[slug]/page.tsx
import { Metadata } from "next";

export async function generateMetadata({ params }): Promise<Metadata> {
  const post = await getPost(params.slug);
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage, width: 1200, height: 630 }],
      type: "article",
    },
    alternates: { canonical: `/blog/${post.slug}` },
  };
}
```

```tsx
// Root-Layout: Basis für ganze Site
export const metadata = {
  metadataBase: new URL("https://example.com"),
  title: { default: "Mein Produkt", template: "%s | Mein Produkt" },
  description: "Der beste Weg, X zu tun.",
};
```

❌ **Schlecht**
```tsx
// Keine metadata, kein OG-Bild
export default function Page() {
  return <h1>Home</h1>;
}
```

## Werkzeuge
- `.claude/techstack/nextjs.md` — `metadata`-API, `opengraph-image.tsx`
- `.claude/techstack/next-sitemap.md` — Sitemap + robots.txt
- `.claude/techstack/sanity.md` — Content-Struktur (H1-Hierarchie, Slugs)
- **Google Search Console** — Indexing-Status, Issues
- **Google Rich Results Test** — Schema.org validieren
- **Lighthouse** — SEO-Score
- Agent `design-auditor` — kann SEO-Basics mit prüfen

## Ausnahmen
- **Interne Tools / Dashboards**: `noindex, nofollow` — nicht in Google
- **Preview-Deploys**: `noindex` via Env-Check (sonst erscheinen Vorab-Versionen bei Google)
- **Drafts/unveröffentlichte Inhalte**: `noindex`
