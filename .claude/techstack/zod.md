---
name: Zod
category: Schema-Validierung
docs: https://zod.dev
---

# Zod

## Zweck
TypeScript-first Schema-Validierung. Ein Schema → Runtime-Check + statischer Typ.

## Wann einsetzen
- Env-Variablen validieren
- API-Inputs (Server Actions, Route Handlers)
- Forms (mit react-hook-form)
- Externe Daten (Sanity, Supabase, Webhooks)

## Konventionen
- Schemas in `lib/schemas/` oder nah an der Konsumstelle
- Typ immer aus Schema ableiten: `type User = z.infer<typeof userSchema>`
- Fehler am Boundary parsen (API-Grenze), **nicht** überall
- `.safeParse()` statt `.parse()` wenn Fehler behandelt werden sollen
- **Zod 4**: Format-Validatoren sind Top-Level-Funktionen — `z.url()`, `z.email()`, `z.uuid()` (statt `z.string().url()` usw., deprecated)
- Fehlermeldungen über `error` statt `message`: `z.string().min(1, { error: "Pflichtfeld" })`; `required_error`/`invalid_type_error`/`errorMap` gibt es nicht mehr
- Fehler für UI aufbereiten: `z.treeifyError(err)` / `z.flattenError(err)` statt `err.flatten()`

## Beispiel: Env-Validierung
```ts
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.url(),
  NEXT_PUBLIC_SUPABASE_URL: z.url(),
});

export const env = envSchema.parse(process.env);
```

## Integration
- **react-hook-form**: `@hookform/resolvers/zod`
- **Next.js**: Server Actions → Input validieren
- **tRPC / API**: Input/Output-Schemas

## Links
- Docs: https://zod.dev
