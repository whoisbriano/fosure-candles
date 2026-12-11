---
name: t3-env
category: Environment Variables
docs: https://env.t3.gg
---

# t3-env

## Zweck
Typsichere, validierte Environment-Variablen. Build-Time-Check → Deploy scheitert bei fehlenden/falschen Envs, nicht erst zur Laufzeit.

## Wann einsetzen
Default in jedem Next.js-Projekt. Ersetzt direktes `process.env.X`.

## Konventionen
- Zentrale Definition in `env.ts` / `lib/env.ts`
- Client-Vars mit `NEXT_PUBLIC_`-Prefix (wird zur Laufzeit im Browser exposed)
- Server-Vars **ohne** Prefix — nie im Client importieren
- Immer `import { env } from "@/env"` — nie `process.env` direkt
- Optional-Vars explizit mit `.optional()` oder Default

## Setup
```bash
pnpm add @t3-oss/env-nextjs zod
```

## Beispiel
```ts
// env.ts
import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    DATABASE_URL: z.url(),
    RESEND_API_KEY: z.string().min(1),
    SENTRY_AUTH_TOKEN: z.string().optional(),
  },
  client: {
    NEXT_PUBLIC_SUPABASE_URL: z.url(),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  },
  experimental__runtimeEnv: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },
});
```

## Nutzung
```ts
import { env } from "@/env";
const db = createClient(env.DATABASE_URL);
```

## Integration
- **Vercel**: Env-Vars im Dashboard → `vercel env pull .env.local`
- **Zod**: Schemas für komplexe Validierung (URLs, Enums, min-Länge)
- **CI**: Build bricht bei fehlenden Envs → sofortiges Feedback

## Links
- Docs: https://env.t3.gg
