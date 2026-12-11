---
name: Accessibility (a11y)
scope: project-wide
---

# Accessibility

## Zweck
Websites und Web-Apps müssen für Menschen mit Behinderungen nutzbar sein. Ab **28. Juni 2025** ist das durch das BFSG (Barrierefreiheitsstärkungsgesetz) in Deutschland für viele Websites **gesetzlich Pflicht** — nicht nur guter Stil.

## Regeln

### Basis (immer)
- **Semantisches HTML** vor ARIA: `<button>`, `<nav>`, `<main>`, `<article>` statt `<div>`
- **Jedes `<img>` hat `alt`** — leer `alt=""` nur bei rein dekorativen Bildern
- **Kontrast mindestens WCAG AA**: 4.5:1 für Text, 3:1 für große Texte/UI
- **Fokus-Indikator sichtbar**: niemals `outline: none` ohne Ersatz
- **Tastatur-Bedienung**: Alles per Tab/Enter/Escape erreichbar, keine Mouse-only-Interaktionen
- **Sprachattribut** gesetzt: `<html lang="de">`

### Formulare
- Jedes Input hat ein sichtbares **Label** (nicht nur Placeholder)
- Fehler-Meldungen: `aria-invalid` + `aria-describedby` auf das Fehler-Element
- Required-Felder als `required` + visuell markiert
- shadcn `Form`-Komponenten nutzen (die machen's richtig)

### Bilder & Medien
- Alt-Texte sind **informativ**, nicht beschreibend: `alt="CEO Jane Doe"` ≠ `alt="Foto einer Frau"`
- Dekorative Bilder: `alt=""` (damit Screenreader sie überspringt)
- Videos: Untertitel + Transkript
- Auto-Play: aus, außer stumm und mit Controls

### Interaktive Komponenten
- **Dialog/Modal**: Fokus-Trap + Escape schließt + Fokus zurück auf Trigger
- **Dropdown/Combobox**: Pfeiltasten + Enter + Escape funktionieren
- **Tabs**: ARIA-Pattern korrekt (Radix/shadcn machen das)
- **Toast/Snackbar**: `role="status"` für Info, `role="alert"` für Fehler
- **Loading-States**: `aria-busy` oder `aria-live="polite"`

### Bewegung & Animation
- `prefers-reduced-motion` respektieren (siehe `.claude/techstack/framer-motion.md`)
- Keine blinkenden Inhalte > 3× pro Sekunde (Epilepsie-Risiko)
- Auto-scrollende Carousels: pausierbar

### Farbe & Typografie
- Farbe nie alleinige Information (z.B. „rote Fehler" → auch Icon/Text)
- Schriftgröße min. 16px für Fließtext
- Zoom bis 200% muss funktionieren — keine fixen Breiten die brechen

## Erklärung für Laien

**Warum semantisches HTML?**
Ein Screenreader liest `<button>` als „Button". Er liest `<div onClick>` als... nichts Verwertbares. Wenn du `<button>` nimmst, bekommst du Keyboard-Support, Fokus und Screenreader-Announcements gratis. Wenn du `<div>` nimmst, musst du das alles selbst nachbauen (und es wird falsch).

**Warum Kontrast 4.5:1?**
Hellgrau auf Weiß sieht „modern" aus, aber Leute mit eingeschränktem Sehen erkennen es nicht. WCAG AA ist ein Kontrast-Minimum, bei dem die meisten Menschen noch lesen können. Tools wie Chrome DevTools → Lighthouse prüfen das automatisch.

**Warum Tastatur-Bedienung?**
Nicht jeder nutzt eine Maus. Screenreader-Nutzer, motorisch eingeschränkte Menschen, Power-User — alle brauchen Tastatur. Test: Stecke die Maus weg. Kommst du durch die komplette App? Kannst du alles erreichen? Siehst du immer, wo der Fokus ist?

**Warum das BFSG wichtig ist**
Ab Juni 2025 können Unternehmen, deren Website nicht barrierefrei ist, abgemahnt werden — mit Bußgeldern bis 100.000 €. Das gilt nicht für jede Website, aber für alle im B2C-Bereich (E-Commerce, Banken, Versicherungen, etc.). Landingpages mit Conversion-Ziel fallen oft darunter.

## Beispiele

✅ **Gut**
```tsx
<button
  onClick={handleSubmit}
  aria-busy={isLoading}
  disabled={isLoading}
>
  {isLoading ? "Wird gesendet..." : "Absenden"}
</button>

<img src="/team.jpg" alt="Unser Gründerteam bei der Produktpräsentation 2024" />
```

❌ **Schlecht**
```tsx
<div onClick={handleSubmit} className="cursor-pointer">  {/* kein button */}
  Absenden
</div>

<img src="/decorative-line.svg" />  {/* kein alt, aber dekorativ? unklar */}
```

## Werkzeuge
- `.claude/techstack/shadcn-ui.md` — nutzt Radix, a11y-konform out of the box
- `.claude/techstack/tailwind.md` — `sr-only`, `focus-visible:` Utilities
- `.claude/techstack/playwright.md` — E2E-Tests mit Keyboard-Navigation
- **Chrome DevTools Lighthouse** — automatischer a11y-Check
- **axe DevTools** (Browser-Extension) — detaillierte Findings
- **Storybook a11y-Addon** (falls Storybook genutzt)
- Agent `design-auditor` — periodisches a11y-Review

## Ausnahmen
- **Internes Admin-Tool**: Pflicht-Regeln erfüllen (für eigene Mitarbeitende), Nice-to-haves optional
- **Prototypen**: vor Launch **immer** Audit
- **Third-Party Embeds** (YouTube etc.): bestes Bemühen, aber externe Komponenten sind schwer kontrollierbar

## Links
- WCAG 2.2 Quickref: https://www.w3.org/WAI/WCAG22/quickref
- BFSG-Info: https://www.bundesfachstelle-barrierefreiheit.de
