---
name: pre-ship-checklist
description: Use before merging to main or before promoting a preview deploy to production. Runs structured quality checks — tests green, a11y pass, SEO metadata present, Core Web Vitals acceptable, secrets not leaked, rollback path clear.
---

# Pre-Ship Checklist

Strukturierter Qualitäts-Check vor Merge / Production-Deploy. Dauert 5–15 min je nach Scope — verhindert peinliche Hotfixes.

## Vorbedingungen
- PR existiert und CI ist grün
- Preview-Deploy ist erreichbar
- Du weißt, **was** released wird (PR-Body sauber)

## Ablauf

### 1. Tests & Build
```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build   # Optional, aber fängt Next.js-Eigenheiten
```
Alles grün? → weiter. Rot? → fix, **nicht** skippen.

### 2. Secrets & Env
- [ ] `.env.local` **nicht** in Diff
- [ ] Keine hardcoded Secrets in neuen Files (`grep -r "sk_live_" src/`)
- [ ] Neue Env-Vars auch in Vercel (alle Environments) gesetzt (→ Skill `.claude/skills/add-env-var/SKILL.md`)
- [ ] `t3-env` Build-Check läuft durch

### 3. Accessibility
Prüfen am Preview-Deploy:

**Automatisch**:
- Lighthouse (Chrome DevTools) → a11y-Score idealerweise 100, nicht unter 90
- axe DevTools Extension → 0 Critical/Serious Issues

**Manuell**:
- [ ] Komplette Seite per Tastatur bedienbar (Tab, Shift+Tab, Enter, Escape)
- [ ] Fokus-Indikator überall sichtbar
- [ ] Alt-Texte bei neuen Bildern
- [ ] Formulare: sichtbare Labels, Fehler-Meldungen mit `aria-*`

Siehe `.claude/rules/accessibility.md`.

### 4. SEO
Nur bei öffentlichen Seiten relevant.

- [ ] `metadata` oder `generateMetadata` pro neuer Page
- [ ] `<h1>` existiert, ist einzigartig pro Seite
- [ ] OG-Image vorhanden (`opengraph-image.tsx` oder in `metadata.openGraph`)
- [ ] Canonical-URL wenn duplizierbar
- [ ] `robots: "noindex"` auf Admin/Draft/Preview-Only
- [ ] Sitemap wird generiert (`next-sitemap` läuft im Build)

**Testen**: OG-Preview mit [opengraph.xyz](https://www.opengraph.xyz) oder Slack-Link-Paste.

Siehe `.claude/rules/seo.md`.

### 5. Performance
- [ ] Lighthouse Performance ≥ 80 (mobil, 4× Slowdown)
- [ ] LCP < 2.5s, INP < 200ms, CLS < 0.1 — mindestens „Good"
- [ ] Neue Bilder: `next/image` genutzt, `priority` auf LCP-Bild
- [ ] Keine großen Libraries im Client ohne Grund (`@next/bundle-analyzer` bei Verdacht)
- [ ] Fonts über `next/font`, kein CLS durch Font-Swap

Siehe `.claude/rules/performance.md`.

### 6. Design-Konsistenz
- [ ] Nur Design-Tokens genutzt (keine Hex-Farben, keine Magic-Pixel)
- [ ] Spacing auf der 4px-Skala
- [ ] Konsistente Radien/Shadows mit bestehenden Komponenten
- [ ] Texte: kein „Lorem Ipsum", keine Tippfehler, konsistenter Ton („du"/„Sie")

Siehe `.claude/rules/design-principles.md`.

### 7. Security
- [ ] RLS auf neuen Supabase-Tabellen aktiv + Policies getestet
- [ ] Zod-Validation auf neuen API-Routes / Server Actions
- [ ] Rate-Limit auf neuen Auth/Write-Endpoints
- [ ] Keine PII in Logs (Sentry `beforeSend` greift)

Siehe `.claude/rules/security.md`.

### 8. Monitoring & Observability
- [ ] Sentry loggt in Preview (Test-Fehler auslösen)
- [ ] Analytics-Events falls neue getrackt werden
- [ ] Cookie-Consent greift, bevor Tracking startet (EU)

### 9. Rollback
- [ ] Klarer Rollback-Pfad im Kopf:
  - Reiner Code-Change? → Vercel „Rollback to previous deployment"
  - DB-Migration? → Down-Migration vorbereitet (oder bewusst keine — dann notieren)
  - Env-Änderung? → alten Wert parat haben

### 10. Dokumentation
- [ ] PR-Body erklärt *was* und *warum*
- [ ] README / Docs aktualisiert, wenn User-facing-Behavior sich ändert
- [ ] ADR geschrieben bei größeren Architektur-Entscheidungen

## Entscheidung
Alle Kritischen (Tests, Secrets, RLS, a11y-Basics) grün? → **Merge / Promote**.
Sonst: **zurück**, nicht fudgen.

## Werkzeuge
- `.claude/rules/accessibility.md`, `.claude/rules/seo.md`, `.claude/rules/performance.md`, `.claude/rules/security.md`
- `.claude/techstack/vercel-analytics.md` — CWV-Daten
- `.claude/techstack/sentry.md` — Error-Monitoring
- Agent `code-reviewer` — automatisches Review
- Agent `release-manager` — Changelog & Deploy-Readiness

## Ausnahmen
- **Hotfix** (kritischer Bug): nur Tests + Secrets + Rollback-Pfad prüfen — Rest nachziehen
- **Interne Tools**: SEO & Performance-Bar lockern; a11y & Security bleiben
