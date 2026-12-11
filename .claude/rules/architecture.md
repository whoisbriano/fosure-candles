---
name: Architecture
scope: project-wide
---

# Architecture

## Zweck
Definiert die Layer des Projekts und die Abhängigkeitsregeln zwischen ihnen. Ziel: klarer Datenfluss, keine Zirkel, testbare Kerne, wechselbare Ränder.

## Regeln

### Layer-Definition
```
┌─────────────────────────────┐
│  app/                       │  Next.js Routen (Pages, Layouts, Server Actions)
├─────────────────────────────┤
│  components/                │  UI-Komponenten (Server + Client)
├─────────────────────────────┤
│  lib/                       │  Business-Logik, Services, Utilities
│    lib/<feature>/service.ts │  Feature-Services (pure Funktionen)
│    lib/<feature>/schema.ts  │  Zod-Schemas
│    lib/db/                  │  Supabase-Client + Query-Helper
│    lib/ai/                  │  AI-Prompts, Schemas, Actions
│    lib/utils.ts             │  Allgemeine Utilities
├─────────────────────────────┤
│  types/                     │  Geteilte TypeScript-Types
└─────────────────────────────┘
```

### Abhängigkeits-Regeln
- `app/` darf von allen Layern unten importieren
- `components/` darf `lib/`, `types/` nutzen — **nicht** `app/`
- `lib/` darf `types/` nutzen — **nicht** `components/` oder `app/`
- `types/` importiert **nichts** (nur Typen, keine Runtime-Abhängigkeiten)
- **Keine Zirkel**: wenn ein Import-Zyklus entsteht, ist das ein Layer-Bruch

### Server vs. Client
- **Server Components by default**: `.tsx` ohne `"use client"` läuft auf dem Server
- **Client Components explizit markieren**: `"use client"` ganz oben — nur wenn State, Events, Browser-APIs oder Hooks nötig sind
- **Server-only Code** (DB, ENV mit Secrets, Filesystem): nur in Server Components, Route Handlers, Server Actions. Niemals aus `"use client"`-Files importieren.
- **Server Actions** (`"use server"`): für Mutationen. Input-Validierung via Zod am Anfang der Action.
- Boundary-Markierung: wenn unklar, Server Component — Client Components sind die Ausnahme

### Feature-Gruppierung
Innerhalb der Layer nach Feature gruppieren, nicht nach technischem Typ:
```
components/
  auth/            ← alles zur Auth-UI
    login-form.tsx
    password-reset.tsx
  marketing/
    hero-section.tsx
lib/
  auth/
    service.ts     ← Auth-Business-Logic
    schema.ts
  billing/
    service.ts
```
Vorteil: Feature löschen = Ordner löschen.

### Service-Layer-Prinzipien
- **Pure Funktionen** wenn möglich: Input → Output, keine versteckten Seiteneffekte
- **Eine Verantwortung pro Service**: `lib/auth/service.ts` macht Auth, nicht nebenbei Email-Versand
- **Dependency-Injection light**: Clients (Supabase, Stripe, …) werden als Parameter übergeben oder aus `lib/db/` / `lib/<service>/` importiert — **nicht** pro Funktion neu erstellen
- Services kennen kein HTTP, keine React, keine Next.js-APIs — dadurch testbar ohne Framework

### Datenfluss (Mutation-Beispiel)
```
Client (Form)
  → react-hook-form + Zod-Resolver (Client-Validation)
  → Server Action ("use server")
  → Zod-Parse am Boundary (Server-Validation, defense-in-depth)
  → Service-Funktion (lib/<feature>/service.ts)
  → Supabase-Client (lib/db/)
  → Response
```

### Datenfluss (Read)
- **Server Components** fetchen direkt in `lib/<feature>/service.ts`
- **Kein Client-seitiges Fetching** für initiale Daten (nur für Interaktion/Re-Fetch)
- **Paralleles Fetchen**: `Promise.all([getUser(), getPosts()])` statt Waterfall
- **Streaming** mit `<Suspense>` für teure Teilbäume

### Boundary-Validierung
- **Alle externen Inputs** an der Grenze mit Zod validieren: Server Actions, Route Handlers, Webhook-Bodies, URL-Params
- **Nach** der Boundary: Typen sind sicher, kein Re-Validieren nötig
- Keine paranoide Validierung in jedem Service — einmal am Eingang reicht

### API-Routen vs. Server Actions
- **Server Actions** für interne Mutationen (Form-Submits, Button-Clicks)
- **Route Handlers** (`app/api/.../route.ts`) für:
  - Webhook-Empfänger (Stripe, Sanity, etc.)
  - Public APIs (ohne Auth oder mit API-Key)
  - CORS-Endpoints für externe Clients

## Erklärung für Laien

**Warum Layer?**
Wenn Business-Logik im UI-Code steckt, ist sie nicht wiederverwendbar und nicht testbar ohne Browser. Wenn UI-Code im Service steckt, ist der Service an React gefesselt. Saubere Layer = du kannst die UI austauschen und die Logik bleibt, du kannst die DB austauschen und das UI merkt nichts.

**Warum Server Components als Default?**
Server Components rendern auf dem Server und senden nur HTML. Kein JavaScript im Browser = schneller, kleiner, günstiger. `"use client"` ist teurer (JS-Bundle + Hydration) — nur wo wirklich nötig.

**Warum Feature-Gruppen innerhalb der Layer?**
Wenn du das Billing-Feature entfernst, willst du einen Ordner löschen, nicht 17 Files aus 5 Verzeichnissen suchen. Feature-Kohäsion > Type-Kohäsion.

**Warum Zod nur an der Boundary?**
Validierung überall = Performance- und Lesbarkeitsproblem. Einmal am Grenzübergang (Server Action, API) reicht — danach sind die Typen garantiert. Das ist dasselbe Prinzip wie Zoll am Flughafen: einmal prüfen, nicht auf jedem Weg innerhalb des Landes.

## Beispiele

✅ **Gut**
```ts
// lib/posts/service.ts (kein Framework, pure Logik)
import { supabase } from "@/lib/db/server";
import { postSchema } from "./schema";

export async function createPost(input: unknown) {
  const data = postSchema.parse(input);
  const { data: post, error } = await supabase.from("posts").insert(data).select().single();
  if (error) throw error;
  return post;
}
```

```ts
// app/posts/actions.ts (Server Action)
"use server";
import { createPost } from "@/lib/posts/service";

export async function createPostAction(input: unknown) {
  return createPost(input);  // parsing happens inside service
}
```

❌ **Schlecht**
```tsx
// components/post-form.tsx — UI mischt sich mit DB
"use client";
import { createClient } from "@supabase/supabase-js";

export function PostForm() {
  const supabase = createClient(...);  // Client-seitiger Zugriff mit leak-Risiko
  const handleSubmit = async (data) => {
    await supabase.from("posts").insert(data);  // Keine Validation
  };
}
```

## Werkzeuge
- `.claude/techstack/nextjs.md` — Server/Client-Komponenten
- `.claude/techstack/zod.md` — Boundary-Schemas
- `.claude/techstack/supabase.md` — DB-Client-Setup
- `.claude/rules/coding-standards.md` — Datei-/Ordner-Naming
- `.claude/rules/security.md` — RLS, Input-Validation, Secret-Handling
- Agent `code-planner` — Code-Struktur-Entwurf vor Implementation

## Ausnahmen
- **Prototyping**: Layer-Trennung weicher ok, solange vor Launch konsolidiert
- **Ein-Datei-Module** (triviale Utils): kein eigener Service-Layer nötig
- **Feature-Flags / Experimente**: kurzlebiger Code darf weniger strukturiert sein, aber klar markieren
