---
name: TypeScript
category: Sprache
docs: https://www.typescriptlang.org/docs
---

# TypeScript

## Zweck
Typisiertes JavaScript. Default-Sprache für alle Projekte.

## Konventionen
- `strict: true` in `tsconfig.json` — immer
- Keine `any` außer in dokumentierten Ausnahmen → `unknown` bevorzugen
- Inferenz nutzen, Typen nicht über-annotieren
- Types vs. Interfaces: `type` für Unions/Utility, `interface` für Objekt-Shapes
- Schema-first mit Zod: `z.infer<typeof schema>` statt doppelter Typen
- Pfad-Aliasse: `@/*` → `./`
- Keine Default-Exports (außer Framework-Zwang, z.B. Next.js Pages)

## tsconfig-Basis
```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "target": "ES2022",
    "moduleResolution": "bundler",
    "paths": { "@/*": ["./*"] }
  }
}
```

## Links
- Docs: https://www.typescriptlang.org/docs
- Handbook: https://www.typescriptlang.org/docs/handbook
