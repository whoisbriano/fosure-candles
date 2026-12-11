---
name: Framer Motion / Motion
category: Animation
docs: https://motion.dev/docs
---

# Framer Motion (jetzt "Motion")

> Paket: **`motion`** (ersetzt `framer-motion`, ist im Template vorinstalliert) — Imports aus `motion/react`, nie aus `framer-motion`.

## Zweck
Deklarative Animations-Library für React. Transitions, Gestures, Layout-Animations, Scroll-Effekte.

## Wann einsetzen
- Mikrointeraktionen (Hover, Tap, Focus)
- Page-/Layout-Transitions
- Scroll-Animationen (`useScroll`, `useTransform`)
- Komplexe Orchestrierung (`AnimatePresence`, Variants)

## Konventionen
- Nur auf Client-Komponenten (`"use client"`)
- `prefers-reduced-motion` respektieren → `useReducedMotion()`
- Variants statt inline `animate`, wenn wiederverwendbar
- Keine Overuse: Animation dient Klarheit, nicht Dekoration
- Performance: `transform` + `opacity` bevorzugen (GPU-friendly)
- `AnimatePresence` setzt ausblendende Elemente seit v15 auf `inert` → Fokus nicht auf ein Element legen, das gerade verschwindet

## Patterns
```tsx
"use client";
import { motion, AnimatePresence } from "motion/react";

<motion.div
  initial={{ opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.2, ease: "easeOut" }}
/>
```

## Integration
- **shadcn/ui**: Komponenten manuell mit `motion` umwickeln
- **Tailwind**: für Start-/End-States oft einfacher Tailwind-Transitions; Motion für Komplexes

## Alternativen
- CSS-Transitions für Einfaches
- `tw-animate-css` für Basics (Tailwind v4, ersetzt `tailwindcss-animate`)
- `auto-animate` für Listen-Reorder

## Links
- Docs: https://motion.dev/docs
- Beispiele: https://examples.motion.dev
