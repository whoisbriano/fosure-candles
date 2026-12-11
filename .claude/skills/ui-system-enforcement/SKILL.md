---
name: ui-system-enforcement
description: Use when writing or reviewing UI code to prevent design-system drift — checks for magic values, off-scale spacing, duplicated components, missing tokens, and inconsistent typography before the change lands.
---

# UI System Enforcement

Playbook gegen schleichenden Design-System-Drift. **Regel zuerst, Code dann** — vor jedem UI-Change die relevanten Tokens und Patterns kennen, statt im Nachhinein aufzuräumen.

## Wann triggern
- Neue UI-Komponente wird gebaut
- Bestehende Komponente wird erweitert oder variantisiert
- Ad-hoc-Styling-Anfrage („mach das hier rot", „größerer Abstand")
- Vor Merge einer UI-lastigen PR

## Vorbedingungen
- `app/globals.css` mit CSS-Variablen und `@theme inline` vorhanden (siehe `.claude/techstack/tailwind.md`)
- shadcn/ui installiert (siehe `.claude/techstack/shadcn-ui.md`)
- Design-Tokens dokumentiert (siehe `.claude/rules/design-principles.md`)

## Ablauf

### 1. Tokens vor Werten
Bevor du eine Farbe, einen Abstand oder einen Radius setzt: frage, ob es dafür einen Token gibt.

```tsx
// ❌ Magic value
<div className="bg-[#3a7bd5] p-[13px] rounded-[6px]">

// ✅ Token
<div className="bg-primary p-3 rounded-md">
```

Suche existierende Tokens:
```bash
grep -E "^\s*--[a-z-]+:" app/globals.css
```

### 2. Spacing auf der 4px-Skala
Nutze nur `0.5, 1, 2, 3, 4, 6, 8, 12, 16, 24` — keine Zwischenwerte.

**Anti-Pattern-Check**:
```bash
grep -rnE "(mt|mb|ml|mr|mx|my|p|px|py|gap)-\[[0-9]+(px|rem)\]" app components
```

Ergebnis = Magic-Pixel-Liste. Jede Treffer-Zeile muss entweder auf Skala gerundet oder mit Kommentar begründet werden.

### 3. Typografie aus der Skala
Erlaubte Font-Sizes: `text-xs, text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl, text-4xl, text-5xl`.

Scan nach Ausreißern:
```bash
grep -rnE "text-\[[0-9]+(px|rem)\]|fontSize:\s*['\"][0-9]" app components
```

### 4. Komponenten-Duplikate vermeiden
Bevor du `<MyButton />` baust, prüfe ob `<Button variant="…">` reicht.

```bash
# existierende shadcn-Komponenten listen
ls components/ui
```

Bei drei verschiedenen Button-Arten → nicht drei Komponenten, sondern `variant`-Prop via `cva` (siehe `.claude/rules/design-principles.md`).

### 5. Icon-Größen konsistent
Nur `size-4` (inline Text), `size-5`/`size-6` (Buttons), `size-8+` (Features).

```bash
grep -rnE "w-\[[0-9]+px\]\s+h-\[[0-9]+px\]" app components
```

### 6. Radien & Shadows pro Komponenten-Typ gleich
- Alle Buttons haben denselben Radius
- Alle Cards haben denselben Radius
- Shadows nur für Hover, Overlays, Modals — nicht für flache Komponenten

### 7. Dark Mode mitgedacht
Wenn du eine neue Farb-Klasse nutzt: testet sie in beiden Modi? CSS-Variablen sollten beide abdecken.

```bash
grep -E "\.dark\s*\{" app/globals.css
```

### 8. Voice & Tone prüfen
- „du" vs. „Sie" konsistent?
- Button-Labels sind Verben („Speichern", nicht „OK")
- Fehler-Messages sagen was passiert ist UND was der User tun kann

## Schnell-Check vor Commit
```bash
# Magic values in neuem Diff
git diff --cached | grep -E '#[0-9a-fA-F]{3,6}|\[[0-9]+px\]'

# Off-scale spacing
git diff --cached | grep -E '(mt|mb|p|gap)-\[[0-9]+'
```

Leer = grünes Licht. Treffer = zurück auf Skala.

## Checkliste
- [ ] Keine Hex-Farben im Diff (alles aus Tokens)
- [ ] Kein `[NNpx]` in Tailwind-Klassen
- [ ] Font-Sizes nur aus `text-*`-Skala
- [ ] Keine neue Parallel-Komponente für bestehende Basis
- [ ] Radien konsistent mit Nachbar-Komponenten
- [ ] Icons in 4/5/6/8-Größen
- [ ] Dark-Mode-Klassen (falls relevant) gesetzt
- [ ] Button-Labels sind Verben
- [ ] `du`/`Sie` konsistent

## Werkzeuge
- `.claude/rules/design-principles.md` — Tokens, Skalen, Voice & Tone
- `.claude/rules/accessibility.md` — Kontrast, Fokus, semantic HTML
- `.claude/techstack/tailwind.md` — Utility-Klassen, Token-Config
- `.claude/techstack/shadcn-ui.md` — Komponenten-Basis mit `cva`
- `.claude/techstack/lucide-react.md` — Icon-Skala
- Agent `design-reviewer` — konkretes Review gegen diesen Skill
- Agent `design-auditor` — periodische Drift-Audits

## Ausnahmen
- **Prototyp / Spike**: Magic Values ok, solange als Prototyp markiert und nicht gemerged
- **Externe Embeds** (YouTube, Stripe Checkout): deren Styling nicht beeinflussbar
- **Token-Erweiterung**: wenn ein neuer Token wirklich gebraucht wird, erst in `app/globals.css` (`:root`/`.dark` + `@theme inline`) definieren, dann nutzen — nie inline
