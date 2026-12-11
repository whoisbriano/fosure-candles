---
name: add-env-var
description: Use when adding a new environment variable to the project. Covers t3-env schema, local .env.local, Vercel dashboard sync, and client vs. server classification. Prevents common pitfalls (committed secrets, missing on deploy, wrong exposure).
---

# Add Env Var

Playbook für neue Environment-Variablen: **Schema zuerst, dann Wert setzen**.

## Entscheidung: Client oder Server?

| Typ | Präfix | Wer sieht's? | Beispiel |
|-----|--------|--------------|----------|
| **Server** | kein Präfix | nur Server-Code | `DATABASE_URL`, `SENTRY_AUTH_TOKEN` |
| **Client** | `NEXT_PUBLIC_` | Browser-JS bekommt's | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SITE_URL` |

**Faustregel**: Im Zweifel → Server. Client-Vars sind nicht geheim — der User kann sie im Browser lesen.

## Ablauf

### 1. Schema in `env.ts` erweitern
```ts
// env.ts (t3-env — siehe .claude/techstack/t3-env.md)
export const env = createEnv({
  server: {
    // bestehende + ...
    NEUE_VAR: z.string().min(1),          // required
    OPTIONALE_VAR: z.string().optional(), // optional
  },
  client: {
    NEXT_PUBLIC_NEUE_URL: z.url(),
  },
  experimental__runtimeEnv: {
    NEXT_PUBLIC_NEUE_URL: process.env.NEXT_PUBLIC_NEUE_URL,
  },
});
```

- **Zod-Typ sauber wählen**: `.string().url()`, `.string().email()`, `.enum([...])`, `.string().min(1)`
- **Defaults** vermeiden für Secrets — lieber required + sauber setzen

### 2. `.env.local` lokal setzen
Datei **niemals** committen (ist in `.gitignore`).

```
NEUE_VAR=lokaler_wert
NEXT_PUBLIC_NEUE_URL=http://localhost:3000
```

Bei Secrets von externem Service: im Dashboard des Anbieters kopieren, nicht in Messages teilen.

### 3. Dev-Server neu starten
Next.js lädt Env erst beim Start:
```bash
pnpm dev
```

Verifiziere: Import von `env` läuft ohne Zod-Fehler.

### 4. Vercel-Dashboard setzen
Pro Environment (Development, Preview, Production):

**Via Dashboard**: Settings → Environment Variables → Add
**Via CLI**:
```bash
vercel env add NEUE_VAR              # interaktiv, alle Envs
vercel env add NEUE_VAR production   # nur production
```

Prüfen:
```bash
vercel env ls
```

### 5. Preview-Deploy testen
Nach Push auf Feature-Branch:
- Vercel deployed Preview automatisch
- Env muss in **Preview**-Environment gesetzt sein (nicht nur Production)
- Build-Log checken: t3-env schlägt fehl, falls Var fehlt → Build kracht bewusst

### 6. Code-Konsum
**Nur** über `env`-Import, nie direkt:
```ts
// ✅
import { env } from "@/env";
const key = env.NEUE_VAR;

// ❌
const key = process.env.NEUE_VAR;
```

### 7. Dokumentation
- Wenn die Var neu für Teammitglieder ist: **`.env.example`** aktualisieren (committen, ohne echten Wert)
- README-Abschnitt „Environment Variables" ergänzen

## Checkliste
- [ ] In `env.ts` mit Zod-Typ
- [ ] Server- oder Client-Einordnung korrekt (kein Secret im Client)
- [ ] `.env.local` lokal gesetzt
- [ ] Dev-Server neu gestartet, läuft fehlerfrei
- [ ] Vercel: Development + Preview + Production gesetzt
- [ ] Code nutzt `env.X`, nicht `process.env.X`
- [ ] `.env.example` aktualisiert
- [ ] PR-Body nennt neue Env-Var (damit Reviewer dran denken)

## Häufige Fehler
- **`.env.local` committen** → Secret im Git. Rotieren + `git-filter-branch` / BFG
- **Secret im Client** → `NEXT_PUBLIC_` auf sensitive Key = öffentlich im Browser
- **Var nur lokal, nicht in Vercel** → Preview/Prod-Build scheitert oder verhält sich anders
- **Var ohne Schema** → zur Build-Zeit nicht validiert, Laufzeitfehler erst in Prod

## Werkzeuge
- `.claude/techstack/t3-env.md` — Basis-Setup
- `.claude/techstack/zod.md` — Schema-Typen
- `.claude/techstack/vercel.md` — CLI-Commands

## Ausnahmen
- **Build-Time-Only** Vars (z.B. `ANALYZE=true`): können außerhalb von t3-env bleiben, aber dann dokumentieren
- **Secrets, die Vercel-Integrations automatisch setzen** (Sentry, Supabase via Marketplace): Dashboard übernimmt Setup, Schema trotzdem nachziehen
