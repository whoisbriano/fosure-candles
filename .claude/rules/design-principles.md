---
name: Design Principles
scope: project-wide
---

# Design Principles

## Zweck
Visuell konsistente, erkennbare und ruhig wirkende UI. Design-Entscheidungen basieren auf einem definierten System, nicht auf Ad-hoc-Werten.

## Regeln

### Design Tokens statt Magic Values
- Alle Farben, Abstände, Schriftgrößen, Radien kommen aus Tokens (Tailwind-Config + CSS-Variablen)
- **Keine** Inline-Werte wie `style={{ marginTop: "13px" }}` oder `#3a7bd5`
- shadcn-Variablen in `globals.css` für Theme-Werte: `--primary`, `--background`, `--muted`, …
- Tokens haben semantische Namen (`--success`, nicht `--green-500`) — einfacher beim Re-Theming

### Spacing-Skala
Tailwind-Default (4px-Basis) nutzen. Keine Zwischen-Werte:
- `0.5` (2px), `1` (4px), `2` (8px), `3` (12px), `4` (16px), `6` (24px), `8` (32px), `12` (48px), `16` (64px), `24` (96px)
- **Nie** `mt-[13px]` — immer auf die Skala runden
- Konsistente vertikale Rhythmik: Sections ≥ `py-16`, Cards `p-6`, Buttons `px-4 py-2`

### Typografie-Skala
- Hierarchie klar abgestuft: `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`, `text-4xl`, `text-5xl`
- **Nur eine Font-Familie** für Fließtext (außer spezielle Display-Font für Headlines)
- Line-Height: `leading-tight` für Headlines, `leading-relaxed` für Body
- Max. Textbreite für Lesbarkeit: `max-w-prose` (~65 Zeichen)
- Font-Weight sparsam: `400`, `500`/`600`, `700` — selten mehr

### Farbsystem
- **Primary**: eine Hauptfarbe für CTAs und Links
- **Neutral**: Graustufen-Skala (50–950) für Text, Borders, Backgrounds
- **Semantic**: success/warning/error/info — nur für State-Kommunikation
- Kein „Farb-Feuerwerk": maximal 3 Akzentfarben gleichzeitig in einer View
- Kontrast erfüllt WCAG AA (siehe `.claude/rules/accessibility.md`)
- Dark Mode als first-class-Citizen, nicht nachträglich

### Radien & Schatten
- **Radien-Skala**: `rounded-sm`, `rounded`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-full` — konsistent pro Komponenten-Typ (alle Buttons gleich, alle Cards gleich)
- **Schatten**: sparsam einsetzen. `shadow-sm` für Hover, `shadow-md`–`shadow-lg` für Overlays/Modals. Nie für flache Komponenten.

### Komponenten-Komposition
- shadcn/ui als Basis, nicht von Null
- Varianten über `cva` (class-variance-authority) statt vieler Komponenten
- Props bleiben einfach: `size`, `variant`, `tone` — nicht 20 Booleans
- Komplexe Layouts aus einfachen Primitives (Stack, Flex, Grid-Helpers)

### Icons & Illustrationen
- **Iconset**: `lucide-react` (siehe `.claude/techstack/lucide-react.md`) — nicht mischen
- Icons immer mit semantischer Bedeutung (nicht dekorativ) → sonst `aria-hidden`
- Icon-Größe konsistent: `size-4` (16px) für Text-Inline, `size-5`/`6` für Buttons, `size-8`+ für Features

### Motion & Animation
- Purpose: Motion signalisiert Hierarchie, Feedback, Kontext — nie Dekoration
- Dauer: 150–300ms für UI, bis 500ms für größere Transitions
- Easing: `ease-out` für Einblendungen, `ease-in-out` für Zyklen
- `prefers-reduced-motion` respektieren (siehe `.claude/rules/accessibility.md` + `.claude/techstack/framer-motion.md`)
- Keine Loop-Animationen auf kritischen UI-Elementen

### Voice & Tone
- **Klar & direkt**: aktive Verben, kurze Sätze, kein Marketing-Bla
- **„Du" statt „Sie"** (Default für B2C/Produkt-UIs) — Gegenausnahme: B2B/Enterprise
- **Positiv formulieren**: „Speichern erfolgreich" statt „Keine Fehler aufgetreten"
- Fehler-Messages: Was ist passiert + was kann der User tun
- Button-Labels sind Verben: „Speichern", „Abschicken" — nicht „OK" / „Ja"
- Lowercase in Buttons wenn konsistent durchgezogen (Design-Entscheidung pro Projekt)

### Layout-Prinzipien
- **Grid + Flex**, keine absolute Positionierung außer für Overlays
- **White Space** ist ein Feature: lieber zu viel Luft als zu wenig
- **Einheitliche Container-Breiten**: `max-w-7xl` für Marketing, `max-w-4xl` für Text, `max-w-2xl` für Forms
- Responsive: Mobile First — `sm:`, `md:`, `lg:` als Aufbau, nicht Reduktion

### Leere Zustände & Loading
- Empty States mit Illustration + CTA, nicht nur „Keine Daten"
- Loading: Skeleton statt Spinner wenn möglich (weniger Layout-Jank)
- Fehler-States: freundlich, mit Action (Retry, Support-Link)

## Erklärung für Laien

**Warum Tokens?**
Wenn du überall `#3a7bd5` schreibst und später die Markenfarbe ändert, musst du 500 Stellen anfassen. Mit Tokens änderst du **eine** Variable. Außerdem: semantische Namen (`primary` statt `blue-500`) machen den Intent klar — „primary" hat eine Rolle, "blue" ist nur eine Farbe.

**Warum eine Spacing-Skala?**
Wenn jede Stelle ihren eigenen Abstand hat (13px, 14px, 18px, 22px…), wirkt die UI unruhig — selbst wenn du nicht weißt warum. Eine klare Skala (4, 8, 16, 24, 48…) erzeugt Rhythmus. Dein Auge sieht das, auch wenn das Gehirn es nicht bewusst wahrnimmt.

**Warum Varianten statt viele Komponenten?**
Statt `<PrimaryButton>`, `<SecondaryButton>`, `<DangerButton>` besser `<Button variant="primary|secondary|danger">`. Ein Ort für Logik, Props sind selbstdokumentierend, neue Varianten kosten wenig.

**Warum Voice & Tone wichtig?**
Texte in Buttons, Fehler-Messages, Empty States erzeugen das Markengefühl genauso wie Farben. Inkonsistente Sprache (mal „du", mal „Sie", mal spielerisch, mal steif) wirkt unprofessionell — selbst wenn die UI grafisch perfekt ist.

**Was ist Motion-Purpose?**
Gute Animation hilft verstehen: „Der Dialog kommt von rechts → ich kann ihn wieder nach rechts wegschieben". Schlechte Animation lenkt ab oder bremst. Faustregel: Kannst du erklären, **warum** diese Animation da ist? Nein → weg damit.

## Beispiele

✅ **Gut**
```tsx
// Tokens + Skala + Varianten
<Button size="lg" variant="primary" className="mt-8">
  Jetzt starten
</Button>

<section className="py-16 max-w-7xl mx-auto px-6">
  <h2 className="text-3xl font-semibold tracking-tight">
    Funktionen
  </h2>
  <p className="mt-4 text-muted-foreground leading-relaxed max-w-prose">
    Kurze, direkte Beschreibung im ruhigen Ton.
  </p>
</section>
```

❌ **Schlecht**
```tsx
// Magic values, keine Hierarchie, Marketing-Bla
<button
  style={{ background: "#3a7bd5", padding: "13px 22px", borderRadius: "6px" }}
  className="mt-[17px]"
>
  🚀 JETZT UNBEDINGT STARTEN!!!
</button>

<div style={{ padding: "37px 29px" }}>
  <h2 style={{ fontSize: "28px" }}>Funktionen</h2>
  <p style={{ color: "#888", fontSize: "15px", marginTop: "11px" }}>
    Die Revolution der Digitalisierung: disruptiv, synergetisch.
  </p>
</div>
```

## Werkzeuge
- `.claude/techstack/tailwind.md` — Token-Config in `app/globals.css` (`@theme inline`, Tailwind v4)
- `.claude/techstack/shadcn-ui.md` — Komponenten-Basis, CSS-Variablen für Theming
- `.claude/techstack/lucide-react.md` — konsistentes Iconset
- `.claude/techstack/framer-motion.md` — Motion-Patterns
- Agent `design-planner` / `design-writer` / `design-reviewer` — Design-Workflow
- Agent `design-auditor` — periodische Konsistenz-Checks
- **Figma** — Design-Source-of-Truth (wenn genutzt) — Code Connect für Mapping

## Ausnahmen
- **Prototypen / Spikes**: Skala-Abweichungen ok, solange als Prototyp markiert
- **Externe Embeds** (YouTube, Stripe Checkout): deren Styling meist nicht beeinflussbar
- **Design-Experimente** in Sandboxes (Storybook): Regeln gelten weicher
