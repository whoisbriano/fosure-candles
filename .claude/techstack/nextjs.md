---
name: Next.js
category: Framework
docs: https://nextjs.org/docs
---

# Next.js

## Zweck
React-Framework mit App Router: Server Components, Server Actions, Routing, Caching, Deployment.

## Wann einsetzen
Default-Framework für Web-Apps und Fullstack.

## Konventionen
- **App Router** (nicht Pages Router)
- Server Components by default, `"use client"` nur wenn nötig
- Data-Fetching: direkt in Server Components, nicht in Client
- Mutations: Server Actions (`"use server"`)
- Routing: `app/`-Struktur, nested layouts
- Metadata: via `metadata`-Export oder `generateMetadata`
- Error/Loading: `error.tsx`, `loading.tsx` pro Route
- **Version 16**: Turbopack ist Default für `dev` und `build`; Request-APIs (`cookies()`, `headers()`, `params`, `searchParams`) sind nur noch async
- **`proxy.ts`** (früher `middleware.ts`): Export `proxy`, läuft immer auf der Node.js-Runtime. Im Template: Supabase-Session-Refresh
- `<html data-scroll-behavior="smooth">` nötig, damit Next.js bei Navigationen weiterhin sauber springt (CSS `scroll-behavior: smooth` in `globals.css`)
- Caching explizit: `updateTag` / `revalidateTag(tag, "max")` — siehe `.claude/rules/data-access.md`

## Verzeichnisstruktur
```
app/
  (marketing)/        # Route-Group
  (app)/              # Auth-protected
  api/                # Route Handlers
components/
lib/
```

## Integration
- Deployment: Vercel (default)
- Styling: Tailwind + shadcn/ui
- Auth: Supabase Auth / Clerk
- DB: Supabase / Drizzle

## Nützliche Commands
```bash
pnpm dlx create-next-app@latest
pnpm dev
pnpm build
pnpm dlx @next/codemod@latest upgrade latest   # Major-Upgrades
```

## Links
- Docs: https://nextjs.org/docs
- App Router: https://nextjs.org/docs/app
