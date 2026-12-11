---
name: Data Access
scope: project-wide
---

# Data Access

## Zweck
Regelt, **wie** Code auf Daten zugreift: wo Queries leben, welche Client-Variante genutzt wird, wie Caching funktioniert, wie Performance-Fallen (N+1, Overfetching) vermieden werden.

Ergänzt `.claude/rules/architecture.md` (Layer) und `.claude/rules/security.md` (RLS, AuthZ) — dupliziert sie nicht.

## Regeln

### Wo leben Queries?
- **Nicht** in Components (weder Server noch Client)
- **Nicht** in Server Actions direkt (Action ruft Service auf)
- **Immer** in `lib/<feature>/service.ts` oder `lib/db/queries.ts`
- Server Action = dünner Wrapper über Service (Validation am Boundary + Service-Call)

### Client-Varianten (Supabase)
Drei Client-Typen, streng getrennt:

| Client | Wofür | Wo |
|--------|-------|-----|
| **Server Client** (`createServerClient`) | Server Components, Server Actions, Route Handlers | `lib/db/server.ts` |
| **Browser Client** (`createBrowserClient`) | Client Components (nur wenn Realtime oder Live-Updates gebraucht) | `lib/db/client.ts` |
| **Service-Role Client** | Admin-Aktionen, Bypass RLS (z.B. Webhook-Handler) | `lib/db/admin.ts` — **niemals** in Client importieren |

- Default: **Server Client** verwenden. Browser-Client nur, wenn Realtime/Subscriptions.
- **Service-Role** hat absolute Rechte → nie in Client-Bundle, nie in Server Actions die von Usern direkt gecallt werden

### Query-Pattern
- **Selektiv**: `.select("id, title")` statt `.select("*")` wenn möglich
- **Typisiert**: generierte Types aus `supabase gen types typescript` nutzen
- **Joins explizit**: `.select("id, author:users(name)")` statt Doppel-Query
- **Filter serverseitig**: nicht „alle laden, dann client-side filtern"

### Caching-Strategie (Next.js)
- **`fetch` wird seit Next.js 15 nicht mehr automatisch gecacht** — Caching immer explizit setzen, aktuelle Docs prüfen
- **Explizit cachen**: `fetch(url, { cache: "force-cache" })` oder `"use cache"` Directive
- **Explizit NICHT cachen**: `fetch(url, { cache: "no-store" })` für User-spezifische Daten
- **Revalidate**: `updateTag(tag)` in Server Actions (sofort sichtbar), `revalidateTag(tag, "max")` für Stale-while-revalidate, `revalidatePath()` für Pfade. `revalidateTag(tag)` mit nur einem Argument ist seit Next.js 16 deprecated
- **Tag-basiert** statt pfad-basiert, wenn Daten in mehreren Routen auftauchen

### Mutation-Pattern
```
Server Action → Service → DB → updateTag/revalidatePath → Response
```
- Nach Mutation: betroffene Caches invalidieren
- Client bekommt neue Daten bei nächstem Render (Next.js macht das)

### N+1 vermeiden
- Bei Listen mit verknüpften Daten: **ein** Query mit Join, nicht N Einzel-Queries
- Debug: Query-Log in Dev-DB an und Query-Count zählen
- Alternative: `DataLoader`-Pattern für komplexe Fälle (selten nötig in unserem Stack)

### Daten-Shape
- **Service liefert typisierte Daten**, nicht rohe Supabase-Responses
- Transformation (z.B. Timestamps formatieren, Relationen flatten) passiert im Service
- UI bekommt nur was sie braucht — kein „für alle Fälle" Over-Fetching

### Transactions
- Für Multi-Step-Mutations: Supabase RPC-Functions oder Edge Functions mit Transaktion
- Einfache atomare Updates: `.upsert()` oder Single-Statement
- Niemals „erst A speichern, dann B" ohne Rollback-Plan bei Fehler in B

### Fehlerbehandlung
- Error am Service-Boundary werfen (`throw error`)
- Server Action fängt und returnt strukturiertes Ergebnis:
  ```ts
  type ActionResult<T> = { ok: true; data: T } | { ok: false; error: string };
  ```
- UI entscheidet Anzeige (Toast, Inline-Fehler, Redirect)

## Erklärung für Laien

**Warum Queries in Services?**
Wenn du dieselbe Query an 3 Stellen kopierst, hast du 3-mal „WHERE user_id = …" Logic — und vergisst bei einer einen Filter. Service = eine Quelle, ein Ort für Änderungen.

**Warum Service-Role-Client niemals im Client?**
Der Service-Role-Key umgeht alle Berechtigungen. Im Browser-Bundle wäre er für jeden einsehbar → jeder könnte auf alle Daten zugreifen. Also: nur server-seitig, nur in Admin-Code, niemals als `NEXT_PUBLIC_`.

**Warum Caching explizit machen?**
Next.js-Caching ist mächtig, aber unsichtbar. Wenn du nicht weißt, ob eine Query cached ist, machst du entweder Stale-Data-Bugs (gecached, aber sollte nicht) oder Performance-Probleme (nicht gecached, aber könnte). Explizit = vorhersehbar.

**Was ist ein N+1-Problem?**
Du lädst 20 Posts, und für jeden Post machst du eine Extra-Query für den Autor → 21 Queries statt 1. Bei 1000 Posts: 1001 Queries. DB kippt um. Lösung: Join in einem Query.

## Beispiele

✅ **Gut**
```ts
// lib/posts/service.ts
import { createServerClient } from "@/lib/db/server";

export async function getPosts(limit = 20) {
  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("posts")
    .select("id, title, created_at, author:users(id, name)")  // Join
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}
```

```ts
// app/posts/actions.ts
"use server";
import { updateTag } from "next/cache";
import { createPost } from "@/lib/posts/service";

export async function createPostAction(input: unknown) {
  const post = await createPost(input);
  updateTag("posts"); // Next.js 16: sofortige Invalidierung in Server Actions
  return { ok: true as const, data: post };
}
```

❌ **Schlecht**
```tsx
// N+1, Query in Client, select *
"use client";
import { createClient } from "@supabase/supabase-js";

export async function PostList() {
  const supabase = createClient(...);
  const { data: posts } = await supabase.from("posts").select("*");  // alle Felder
  for (const post of posts) {
    const { data: author } = await supabase.from("users").select("*").eq("id", post.user_id).single();  // N+1!
    post.author = author;
  }
}
```

## Werkzeuge
- `.claude/techstack/supabase.md` — Client-Setup, Types generieren
- `.claude/skills/supabase-schema-change/SKILL.md` — DB-Änderungen + Types regenerieren
- `.claude/rules/architecture.md` — wo Services im Layering stehen
- `.claude/rules/security.md` — RLS-Pflicht, Service-Role-Handling
- Agent `system-auditor` — prüft auf N+1, Service-Role-Leaks
- Agent `security-auditor` — Service-Role-Usage, AuthZ

## Ausnahmen
- **One-Off-Scripts** (Seed, Migration-Helper): dürfen direkt in Script-Datei DB callen
- **Dev-Tools / interne Admin-UIs**: lockere Regeln, aber Service-Role-Trennung bleibt
- **Cache-Bypass** kurz vor Release zum Debuggen: ok, aber nicht ins Repo
