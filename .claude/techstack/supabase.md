---
name: Supabase
category: Datenbank & Auth
docs: https://supabase.com/docs
---

# Supabase

## Zweck
Managed Postgres mit Auth, Storage, Realtime, Edge Functions.

## Wann einsetzen
- Postgres-Datenbank mit direktem SQL-Zugriff
- User-Auth (Email, OAuth, Magic Links)
- File Storage
- Realtime-Subscriptions

## Konventionen
- Migrations: `supabase/migrations/` (versioniert)
- RLS (Row Level Security): **immer aktivieren**
- Types generieren: `supabase gen types typescript`
- Lokal: `supabase start` für Dev-Env

## Integration
- Next.js: `@supabase/ssr` für Server Components
- Vercel: Env-Vars `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`

## Nützliche Commands
```bash
supabase init
supabase start
supabase db push
supabase gen types typescript --linked > types/supabase.ts
```

## Links
- Docs: https://supabase.com/docs
- SSR-Guide: https://supabase.com/docs/guides/auth/server-side
