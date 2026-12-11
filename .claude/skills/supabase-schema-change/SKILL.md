---
name: supabase-schema-change
description: Use when adding, modifying, or removing a Supabase database table, column, or RLS policy. Ensures migration file is created, RLS is enabled with correct policies, TypeScript types are regenerated, and changes are tested locally before push.
---

# Supabase Schema Change

Playbook für sichere DB-Änderungen: Migration → RLS → Types → Test → Push.

## Vorbedingungen
- Supabase CLI installiert (`supabase --version`)
- Projekt ist gelinkt (`supabase link`)
- Lokale Supabase läuft: `supabase start`

## Ablauf

### 1. Migration erstellen
```bash
supabase migration new <descriptive_name>
```
Erzeugt Datei in `supabase/migrations/<timestamp>_<name>.sql`.

### 2. Schema-Änderung schreiben
- `create table` / `alter table` / `drop column`
- **Immer** mit `create table if not exists` bzw. `alter ... if exists` für Idempotenz
- Foreign Keys explizit (`references auth.users(id) on delete cascade`)
- Defaults und `not null` konsequent setzen

### 3. RLS aktivieren + Policies schreiben (Pflicht)
**Ohne RLS sind alle Zeilen für alle sichtbar** (siehe `.claude/rules/security.md`).

```sql
alter table <table_name> enable row level security;

-- Lese-Policy
create policy "Users can read own rows"
  on <table_name> for select
  using (auth.uid() = user_id);

-- Schreib-Policy
create policy "Users can insert own rows"
  on <table_name> for insert
  with check (auth.uid() = user_id);
```

Patterns:
- **Nutzer-eigene Daten**: `auth.uid() = user_id`
- **Öffentlich lesbar**: `using (true)` bei select, schreiben weiterhin beschränkt
- **Admin-only**: über Rollen-Check, z.B. `(select role from profiles where id = auth.uid()) = 'admin'`

### 4. Lokal anwenden & testen
```bash
supabase db reset      # wendet alle Migrations neu an
# oder inkrementell:
supabase db push --local
```

Testen:
- Query in Supabase Studio (http://localhost:54323)
- RLS explizit testen: mit/ohne Session, mit anderem User
- Edge-Case: leere Tabelle, eine Zeile, viele Zeilen

### 5. TypeScript-Types regenerieren
```bash
supabase gen types typescript --local > types/supabase.ts
```
(oder `--linked` für Remote-Schema)

### 6. Code-Konsumenten anpassen
- Queries in `lib/` oder Server Actions
- Zod-Schemas falls API-Bodies betroffen
- Formulare / UI-Komponenten

### 7. Typecheck + Tests
```bash
pnpm typecheck
pnpm test
```

### 8. Commit + Push
- Commit mit scope: `feat(db): add posts table with RLS`
- Migration-Datei **muss** im Commit sein
- PR-Body: was, warum, RLS-Policy erklärt

### 9. Remote anwenden (Preview/Production)
Auf Merge/Deploy:
```bash
supabase db push          # wendet neue Migrations auf linked DB an
```

Bei Production: vorher auf Preview/Staging verifizieren.

## Checkliste vor Merge
- [ ] Migration-Datei idempotent (`if not exists`)
- [ ] RLS **aktiviert** (`enable row level security`)
- [ ] Mindestens 1 Policy pro Operation (select/insert/update/delete)
- [ ] Types regeneriert und committed
- [ ] Lokal mit zwei Test-Usern geprüft (RLS greift)
- [ ] `pnpm typecheck` grün
- [ ] Rollback-Plan überlegt (bei destruktiven Changes)

## Werkzeuge
- `.claude/techstack/supabase.md` — CLI-Commands, Basics
- `.claude/rules/security.md` — RLS-Pattern, Service-Role-Regel
- `.claude/rules/data-access.md` — Query-Patterns, Service-Role vs. Anon
- `.claude/techstack/zod.md` — API-Schemas passend zur DB

## Ausnahmen / Gefahren
- **`drop column`** auf großer Tabelle: lockt lange — Downtime planen oder Online-Migration
- **`not null` hinzufügen** auf bestehender Tabelle mit Daten: erst Default setzen, dann NOT NULL
- **Index erstellen** auf großer Tabelle: `create index concurrently` nutzen
