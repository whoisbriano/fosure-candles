---
name: Tailwind CSS
category: Styling
docs: https://tailwindcss.com/docs
---

# Tailwind CSS

## Zweck
Utility-first CSS-Framework. Styling direkt im Markup, keine separaten Klassen-Namen.

## Wann einsetzen
Default für alles UI. Kombiniert mit shadcn/ui.

## Konventionen
- **Version 4**, CSS-first: es gibt **kein** `tailwind.config.ts` mehr — Konfiguration lebt in `app/globals.css`
- Klassen-Reihenfolge: über `prettier-plugin-tailwindcss` automatisch (`tailwindStylesheet` in `.prettierrc`)
- Design-Tokens: Rohwerte (HSL-Tripel) in `:root` / `.dark`, Mapping auf Utilities in `@theme inline` (z. B. `--color-primary: hsl(var(--primary))`)
- `@theme inline` statt `@theme` für Tokens, die auf andere Variablen zeigen — sonst greifen `.dark` auf Teilbäumen und next/font-Variablen nicht
- Fonts: next/font setzt `--font-family-sans` / `--font-family-mono` (/ `--font-family-heading`), `@theme inline` mappt sie auf `font-sans` usw.
- Plugins per `@plugin` (Typography), Animationen über `tw-animate-css` (Nachfolger von `tailwindcss-animate`)
- Custom Utilities: nur wenn mehrfach wiederverwendet → `@utility name { … }`
- Dark Mode: `@custom-variant dark (&:is(.dark *))` — Klasse `.dark` auf `<html>`
- Umbenennungen seit v3 beachten: `shadow-sm` → `shadow-xs`, `rounded-sm` → `rounded-xs`, `outline-none` → `outline-hidden`, `ring` = 1px
- Keine Inline-Styles, keine CSS-Module (außer zwingend nötig)
- `cn()`-Helper aus shadcn für bedingte Klassen

## Integration
- Next.js: via `app/globals.css` mit `@import "tailwindcss"` und PostCSS-Plugin `@tailwindcss/postcss`
- shadcn/ui: konsumiert Tailwind-Tokens direkt

## Nützliche Links
- Docs: https://tailwindcss.com/docs
- Play: https://play.tailwindcss.com
- Tailwind v4 Upgrade: https://tailwindcss.com/docs/upgrade-guide
