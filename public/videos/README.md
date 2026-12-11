# public/videos/

**Selbst gehostete Videos** für Hero-Sections, Produkt-Demos, Background-Loops. Nur hier, wenn keine externe Plattform (YouTube, Vimeo, Mux) sinnvoll ist.

## Wann selbst hosten vs. externe Plattform?

| Situation | Empfehlung |
|-----------|------------|
| **Kurzer Loop** (<10 s, <2 MB, dekorativ) | Selbst hosten in `videos/` |
| **Tutorial / längerer Content** | YouTube / Vimeo einbetten (bessere Player-UX, Captions, Analytics) |
| **Pay-per-View / Private Content** | Mux oder ähnlicher Streaming-Service |
| **Adaptive Streaming nötig** | Mux / Cloudflare Stream |

Selbst hosten ist OK für kleine dekorative Clips, aber **nicht** für lange Videos — bläht Repo und Bandwidth.

## Struktur
```
videos/
├── marketing/
│   ├── hero-loop.mp4
│   ├── hero-loop.webm
│   └── hero-poster.avif
├── features/
│   └── dashboard-demo.mp4
└── backgrounds/
    └── ambient-loop.mp4
```

## Konventionen

### Formate
- **MP4 (H.264)** als Fallback — funktioniert überall
- **WebM (VP9)** zusätzlich — kleiner, moderner
- Beide bereitstellen, Browser wählt per `<source>` automatisch
- **Poster-Image** (erstes Frame als AVIF) für sofortige visuelle Präsenz

### Größen & Bitrate
- **Hero-Loops**: < 2 MB, max 10 Sekunden, 720p–1080p, ~1–2 Mbps
- **Produkt-Demos**: < 10 MB, sonst extern hosten
- **Audio entfernen** wenn nicht gebraucht (Muted Loops brauchen keinen Audio-Track)

### Komprimieren
- **ffmpeg** für Konvertierung:
  ```bash
  # MP4 (H.264)
  ffmpeg -i input.mov -c:v libx264 -crf 23 -preset slow -an hero-loop.mp4
  # WebM (VP9)
  ffmpeg -i input.mov -c:v libvpx-vp9 -crf 30 -b:v 0 -an hero-loop.webm
  ```
- **HandBrake** als GUI-Alternative

### Naming
- kebab-case
- Zweck im Namen: `hero-loop`, `dashboard-demo`, `ambient-loop`
- Keine Auflösungs-Suffixe (`_1080p`) — eine gute Qualität reicht

## Verwendung

### Muted Background-Loop (Hero)
```tsx
<video
  autoPlay
  loop
  muted
  playsInline            // wichtig für iOS
  poster="/videos/marketing/hero-poster.avif"
  className="w-full h-full object-cover"
>
  <source src="/videos/marketing/hero-loop.webm" type="video/webm" />
  <source src="/videos/marketing/hero-loop.mp4" type="video/mp4" />
</video>
```

### Produkt-Demo mit Controls
```tsx
<video controls preload="metadata" poster="...">
  <source src="/videos/features/dashboard-demo.webm" type="video/webm" />
  <source src="/videos/features/dashboard-demo.mp4" type="video/mp4" />
</video>
```

## Performance-Hinweise
- `preload="metadata"` statt `auto` — spart Bandwidth
- **Nicht mehrere Videos gleichzeitig autoplay** — tötet Mobile
- **LCP beachten**: Video als LCP-Element → Poster-Image setzen, damit LCP nicht auf den Video-Download wartet
- Mobile: Auto-Play-Videos sparsam (Datenverbrauch)

## Accessibility
- **Keine kritischen Infos nur im Video** — Textversion parallel
- **Untertitel** via `<track kind="subtitles" src="..." />` wenn gesprochener Inhalt
- **Pause-Button** bei längeren Loops (> ~5 s, auto-playing) — manche WCAG-Interpretationen erwarten das
- **`prefers-reduced-motion` respektieren**: Loop abschalten, wenn User es will
  ```tsx
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  <video autoPlay={!reduced} ... />
  ```

## Anti-Patterns
- ❌ 50 MB Video für ein Hero-Loop
- ❌ Autoplay mit Ton
- ❌ Nur MP4 ohne WebM
- ❌ Kein `playsInline` auf iOS (geht dort in Fullscreen)
- ❌ Video mit kritischer Info, kein Alt-Text/Transkript

## Siehe auch
- `.claude/rules/performance.md` — LCP, Bandwidth
- `.claude/rules/accessibility.md` — `prefers-reduced-motion`, Untertitel
