---
name: Coding Standards
scope: project-wide
---

# Coding Standards

## Zweck
Einheitlicher Stil für Dateien, Ordner, Imports und Kommentare — damit Code lesbar und für Agents vorhersagbar bleibt.

## Regeln

### Datei-Benennung
- **Alle Dateien**: `kebab-case` — z.B. `user-card.tsx`, `auth-provider.ts`, `use-session.ts`
- **Komponenten-Name im Code**: `PascalCase` — Datei `user-card.tsx` exportiert `export function UserCard()`
- **Hooks**: `use-*` Präfix — `use-session.ts` → `useSession()`
- **Types/Interfaces**: in gleicher Datei wie das Feature, `PascalCase`

### Ordner-Struktur (Hybrid: type-based + feature-Gruppen)
```
app/                ← Next.js Routen (Server Components)
components/
  ui/               ← shadcn/ui-Komponenten (nicht editieren außer bewusst)
  auth/             ← Feature-Gruppe
  marketing/        ← Feature-Gruppe
hooks/              ← Custom React Hooks
lib/                ← Utils, Clients, Konfig (supabase.ts, env.ts, utils.ts)
types/              ← Geteilte Types (optional, oft besser nah am Code)
e2e/                ← Playwright-Tests
```

### Imports
- **Named Exports** bevorzugen, keine Default-Exports (außer Framework-Zwang wie Next.js Pages)
- **Pfad-Alias**: `@/*` statt `../../../`
- **Reihenfolge** (Prettier-Plugin macht's automatisch): externe → interne → relative → styles
- **Nie** `process.env.X` direkt — immer über `import { env } from "@/env"` (siehe `.claude/techstack/t3-env.md`)

### TypeScript
- `strict: true` — immer
- Kein `any` — `unknown` mit Narrowing bevorzugen
- Typen aus Zod-Schemas ableiten: `type User = z.infer<typeof userSchema>`
- Siehe `.claude/techstack/typescript.md` für `tsconfig`-Basis

### Kommentare
- Nur wenn das **Warum** nicht offensichtlich ist
- Kein „was tut der Code" (das sagt der Code selbst)
- Bei Workarounds: Link zu Issue/Ticket
- Komplexe Funktionen: 1–2-Zeilen-Header

## Erklärung für Laien

**Warum kebab-case?**
Kleinbuchstaben + Bindestriche funktionieren überall gleich (Mac, Linux, Windows, URLs). Du vermeidest Bugs, bei denen eine Datei auf einem System gefunden wird, auf einem anderen aber nicht.

**Warum Hybrid-Ordnerstruktur?**
Reines type-based (`components/`, `hooks/`) wird bei großen Projekten unübersichtlich. Reines feature-based (`features/auth/`) ist zum Start zu viel Entscheidung. Der Kompromiss: type-based an der Wurzel (weißt sofort, wo du UI findest), Feature-Gruppen **innen** (z.B. `components/auth/`).

**Warum Kommentare nur bei „Warum"?**
Guter Code erklärt sich durch Namen und Struktur selbst. Kommentare wie `// set user` veralten — der Code wird geändert, der Kommentar nicht. Kommentiere das, was man **nicht** am Code ablesen kann: Warum eine Library-Quirk, warum ein Stripe-Feld in Cents, warum ein Workaround.

## Beispiele

✅ **Gut**
```ts
// components/auth/login-form.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { env } from "@/env";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  // ...
}
```

❌ **Schlecht**
```ts
// components/LoginForm.tsx  ← PascalCase-Datei
import LoginForm from "./LoginForm"; // ← Default-Export
// Renders a login form  ← redundanter Kommentar
```

## Werkzeuge
- `.claude/techstack/typescript.md` — `strict`, `noUncheckedIndexedAccess`
- `.claude/techstack/eslint.md` — enforcet Regeln (naming, no-default-export)
- `.claude/techstack/prettier.md` — formatiert automatisch, sortiert Tailwind-Klassen
- `.claude/techstack/t3-env.md` — ersetzt `process.env`

## Ausnahmen
- **Next.js Pages**: `page.tsx`, `layout.tsx`, `error.tsx` — Framework erzwingt diese Namen
- **Default-Exports**: nur wo Framework es verlangt (Next.js Routes, manche Config-Files)
- **Generated Files**: nicht manuell editieren, sind von Regeln ausgenommen
