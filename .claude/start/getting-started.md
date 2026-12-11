# Getting Started

Dieses Dokument führt dich durch die erste Stunde mit einem Projekt aus diesem Template.

## 1. Voraussetzungen

Installiert haben musst du:
- **Node.js** 24 (`node -v`) — siehe `.nvmrc`
- **pnpm** 12 (`pnpm -v`) — `corepack enable` (nutzt die in `package.json` gepinnte Version)
- **Claude Code** CLI (`claude --version`)
- **Vercel CLI** (`vercel --version`) — `npm i -g vercel@latest`
- **Supabase CLI** (`supabase --version`) — `brew install supabase/tap/supabase`
- **gh** (GitHub CLI, optional aber empfohlen) — `brew install gh`

Zugang:
- GitHub-Account
- Vercel-Account (verbunden mit GitHub)
- Supabase-Account (für Datenbank)

## 2. Projekt initialisieren

### Template klonen
```bash
gh repo create mein-projekt --template brianstabel/MD-Template --private --clone
cd mein-projekt
```

Alternativ manuell: dieses Repo als Template auf GitHub kopieren, dann klonen.

### Dependencies installieren
```bash
corepack enable
pnpm install
```

### Erste Claude-Session starten
```bash
claude
```

Claude liest `CLAUDE.md` automatisch und hat damit die volle `.claude/`-Struktur im Kontext.

## 3. Umgebungen einrichten

### Vercel-Projekt linken
```bash
vercel link
```
Lege ein neues Projekt an oder verbinde mit existierendem. Danach im Vercel-Projekt die Env-Variable `ENABLE_EXPERIMENTAL_COREPACK=1` setzen (alle Environments) — sonst wählt Vercel pnpm anhand des Lockfiles statt der gepinnten Version.

### Supabase-Projekt anlegen
```bash
supabase init
supabase login
supabase projects create mein-projekt
supabase link --project-ref <ref>
```

### Env-Variablen befüllen
```bash
cp .env.example .env.local   # falls .env.example existiert
# oder:
vercel env pull .env.local   # zieht Werte aus Vercel-Dashboard
```

Danach: `.env.local` manuell prüfen. Das **t3-env-Schema** in `env.ts` (sobald vorhanden) sagt, was gebraucht wird.

## 4. Ersten Feature-Flow fahren

Um das Template zu verstehen, lauf einmal den Haupt-Workflow durch:

### a) Brainstorm / Spec
```
/spec Als Landingpage-Besucher möchte ich ein Kontaktformular, damit ich Anfragen schicken kann
```
→ `spec-writer`-Agent liefert Akzeptanzkriterien.

### b) Plan
```
/plan <Feature-Name>
```
→ `plan-writer`-Agent liefert Umsetzungsplan mit Schritten + Verifikation.

### c) Build
```
/build
```
→ `code-writer` + `test-writer` setzen um.

### d) Review
```
/review
```
→ `code-reviewer` prüft den Diff gegen Rules.

### e) Ship
```
/ship
```
→ `pre-ship-checklist`-Skill + `release-manager` prüfen Release-Readiness.

## 5. Erste Datenbank-Tabelle anlegen

Wenn du eine Supabase-Tabelle brauchst:
```
Lege eine posts-Tabelle mit RLS an
```
→ Claude erkennt das Muster und zieht Skill `supabase-schema-change` (Migration → RLS → Typen regenerieren → testen).

## 6. Git-Flow

Per default aktiv (`settings.json`):
- Commits auf `main` sind **blockiert** (siehe `.claude/hooks/block-destructive-bash.sh`)
- `.env*`-Dateien können nicht von Claude geschrieben werden

Standard-Flow:
```bash
git checkout -b feat/kontaktformular
# ... Claude arbeitet ...
git push -u origin feat/kontaktformular
gh pr create
```

## 7. Anpassungen ans eigene Projekt

### Pflicht nach Initialisierung
- [ ] `CLAUDE.md` — Projektname und Ziel ergänzen (falls nicht schon durch Template)
- [ ] `package.json` — `name` aktualisieren
- [ ] `README.md` — Projekt-README (nicht Template-README) schreiben
- [ ] `.env.local` — mit echten Werten befüllen
- [ ] Rules-Dateien durchgehen, projektspezifisch anpassen (z.B. Branch-Naming, Conventional-Commit-Scopes)

### Optional
- [ ] `.claude/settings.json` — weitere Hooks aktivieren (siehe `.claude/hooks/optional-hooks.md`)
- [ ] `.claude/techstack/` — Tools entfernen, die du nicht nutzt (z.B. Sanity wenn ohne CMS)
- [ ] `.claude/agents/` — Agents, die du nie brauchst, streichen

### Nicht verändern ohne Grund
- `.claude/rules/` — die Standards sind bewusst gewählt
- `.claude/skills/` (Superpowers) — Plugin-Kopien, änderst du auf eigene Verantwortung
- Die aktiven Hook-Scripts im Ordner `.claude/hooks/` (siehe `.claude/hooks/README.md`) — funktionieren und sind getestet

## 8. Wenn etwas nicht klappt

- **Claude ignoriert Rules/Agents**: prüfe `CLAUDE.md` — werden die Ordner/Dateien verlinkt?
- **Hooks blockieren fälschlich**: die Scripts im Ordner `.claude/hooks/` lesen, ggf. Muster anpassen
- **`vercel env pull` schlägt fehl**: `vercel link` zuerst, dann retry
- **Supabase-Commands tun nichts**: `supabase start` für lokale DB, `supabase link` für remote

## 9. Nächste Schritte

- `workflow.md` — Tagesgeschäft mit Claude (Commands-Map, typische Ketten)
- `architecture.md` — wie die `.claude/`-Struktur aufgebaut ist
- `definition-of-done.md` — wann ist ein Change „fertig"
- `.claude/rules/README.md` — Überblick aller Regeln
- `.claude/agents/README.md` — alle Agents mit Zweck

Viel Erfolg!
