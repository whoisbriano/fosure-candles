---
name: Security
scope: project-wide
---

# Security

## Zweck
Basis-Absicherung: Berechtigungen, Secrets, Input-Validierung und Schutz persönlicher Daten. Ziel ist Solid-Baseline, nicht Enterprise-Grade.

## Regeln

### Authentifizierung & Autorisierung
- **Supabase RLS (Row Level Security) als Default** — Berechtigungen in der DB, nicht nur im Code
- RLS auf **jeder** Tabelle aktivieren, die Nutzer-Daten enthält
- Policies schreiben, bevor Daten in die Tabelle kommen (nicht andersrum)
- **Rollen-Pattern**: `authenticated`, `admin`, `anon` — Policies entsprechend schichten
- Service-Role-Key **nur** server-seitig, niemals im Client

### Secrets & Env-Vars
- **Nie** Secrets committen — `.env.local` in `.gitignore`
- **Nie** `process.env.X` direkt — immer über `env.ts` (siehe `.claude/techstack/t3-env.md`)
- Client-Vars: `NEXT_PUBLIC_*` Präfix → wissentlich public
- Server-Vars: kein Präfix → **nie** in Client-Komponenten importieren
- Rotierbare Secrets bevorzugen (nicht „unendlich gültig")
- Vercel-Env-Vars pro Environment (Preview / Production) sauber trennen

### Input-Validierung
- **Alle externen Inputs** an der Grenze mit Zod validieren:
  - Server Actions
  - API-Routes / Route Handlers
  - Webhook-Bodies
  - URL-Params bei Bedarf
- **Nie** Client-Daten ungeprüft in DB schreiben
- Fehler früh zurückgeben — nicht „vielleicht ist's ok"

### Rate-Limiting
- **Pflicht auf Auth-Endpoints**: Login, Signup, Password-Reset, Magic-Link (Brute-Force-Schutz)
- **Pflicht auf Write-APIs**: POST/PATCH/DELETE (Spam-Schutz)
- **Optional auf Reads**: nur wenn teuer (z.B. Search, Rendering)
- Tool-Empfehlung: Upstash Ratelimit (via Vercel-Marketplace)

### Persönliche Daten (PII)
- **Logs**: keine Emails, Passwörter, Tokens, Telefonnummern im Klartext
  - Sentry: `dataCollection` + `beforeSend` + `beforeSendSpan` (siehe `lib/sentry/options.ts`, `.claude/rules/observability.md`)
- **Passwörter**: nie selbst speichern — Supabase macht das Hashing
- **API-Keys von Nutzern** (OAuth, externe Services): encrypted at rest, nicht in Git
- **Cookie-Consent** (siehe `.claude/techstack/cookie-consent.md`) bevor Tracking-Scripts laden
- **Löschung**: User-Löschen muss auch verbundene Daten entfernen (Cascade oder Hook)

### Transport & Sessions
- HTTPS only (Vercel macht das automatisch)
- Secure/HttpOnly-Cookies für Sessions
- Session-Expiry bewusst setzen, nicht „unendlich"

### Security-Header
Zentral in `lib/security/headers.ts`, eingebunden über `headers()` in `next.config.ts`:
- **Immer aktiv**: HSTS (2 Jahre, ohne `preload`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (Kamera, Mikro, Standort aus — nur Features eintragen, die Browser kennen, sonst Konsolen-Fehler)
- **CSP startet als `Content-Security-Policy-Report-Only`**: blockiert nichts, Verstöße gehen an Sentry (`report-uri` wird aus der DSN abgeleitet)
- **Vor Launch scharf schalten**: Sentry-Reports prüfen → fehlende Hosts in `buildContentSecurityPolicy` ergänzen → Header-Key auf `Content-Security-Policy` ändern
- Neue Drittanbieter (Embeds, Analytics, Fonts) → **immer** in der CSP eintragen, sonst brechen sie nach dem Scharfschalten
- `/studio` bekommt keine CSP (Sanity lädt von vielen eigenen Hosts, liegt hinter Sanity-Login)
- `<Link href="/studio">` immer mit `prefetch={false}` — sonst lädt jeder Besucher Sanitys `bridge.js` von `core.sanity-cdn.com` (Drittanbieter-Request ohne Consent)

### Dependencies
- Regelmäßig `pnpm audit` laufen lassen
- Dependabot / Renovate für Auto-PRs bei Security-Updates
- Ungenutzte Dependencies entfernen (kleinere Angriffsfläche)

## Erklärung für Laien

**Warum RLS statt Code-Checks?**
Wenn Berechtigungen nur in deinem Code stehen (z.B. `if (user.id === post.userId)`), kannst du sie vergessen — und jemand anders sieht fremde Daten. Bei RLS regelt die Datenbank das. Selbst wenn du im Code den Check vergisst, gibt dir die DB nur *deine* Zeilen zurück. Das ist ein eingebauter Sicherheitsgurt.

**Warum Zod an der Grenze?**
„Am Boundary" heißt: **sobald Daten von außen reinkommen** (Nutzer, externes System), prüfen. Im Inneren kannst du dann den Typen vertrauen. Das ist wie Zoll am Flughafen: einmal kontrollieren, danach durchlaufen lassen.

**Warum `.env.local` nie committen?**
Ein Git-Repo ist für immer. Wenn du einmal einen API-Key committest, ist er öffentlich — auch wenn du ihn später löschst (Git behält Historie). Rotieren = neuer Key + alter deaktivieren. Deshalb: gar nicht erst rein.

**Warum Rate-Limiting auf Auth?**
Ohne Rate-Limit können Angreifer Millionen Login-Versuche pro Minute machen, bis eines klappt. Mit „max 5 Versuche / 5 Minuten pro IP" wird das zwecklos. Kostet 5 Zeilen Code, verhindert viel.

**Warum PII aus Logs raus?**
Logs werden von Devs gelesen, in externe Systeme (Sentry, DataDog) geschickt, gebackupt. Wenn da Emails und Passwörter drinstehen, verstößt du gegen GDPR — selbst wenn nie was passiert.

## Beispiele

✅ **Gut**
```sql
-- Supabase: RLS aktivieren + Policy
alter table posts enable row level security;

create policy "Users can read own posts"
  on posts for select
  using (auth.uid() = user_id);
```

```ts
// Server Action: Input validieren
"use server";
import { z } from "zod";

const schema = z.object({ title: z.string().min(1).max(200) });

export async function createPost(input: unknown) {
  const data = schema.parse(input); // wirft bei invalid
  // ... DB-Insert
}
```

❌ **Schlecht**
```ts
// Secret im Client-Code
const STRIPE_SECRET = "sk_live_..."; // committed in Git

// Kein RLS, Check nur in Code
const posts = await supabase.from("posts").select("*"); // → alle Posts

// Kein Zod
export async function createPost(input: any) {
  await supabase.from("posts").insert(input); // alles durch
}
```

## Werkzeuge
- `.claude/rules/data-access.md` — Query-Patterns, Service-Role vs. Anon im Code-Layer
- `.claude/rules/observability.md` — PII-Scrubbing in Logs/Traces
- `.claude/techstack/supabase.md` — RLS-Pattern, Service-Role vs. Anon
- `.claude/techstack/t3-env.md` — Env-Validierung + Build-Time-Check
- `.claude/techstack/zod.md` — Input-Schemas
- `.claude/techstack/sentry.md` — PII-Scrubbing via `beforeSend`
- `.claude/techstack/cookie-consent.md` — GDPR-Consent vor Tracking
- Agent `security-auditor` — periodisches Threat-Modeling

## Ausnahmen
- **Interne Admin-Tools**: weniger strenges Rate-Limiting ok
- **Öffentliche read-only APIs**: Input-Validierung entfällt teils (aber Output sanitizen)
- **Prototypen**: lockere Regeln solange ohne echte Nutzer — vor Launch **muss** alles greifen
