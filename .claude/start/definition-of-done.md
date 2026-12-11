# Definition of Done

Wann ist ein Change „fertig" — bevor Merge auf `main` und bevor Production-Deploy.

Fertig heißt **nicht** „Code schreibt sich". Fertig heißt: **der Change ist sicher, funktioniert, ist wartbar und nachvollziehbar**.

## Kategorisierung

Unterschiedliche Change-Typen haben unterschiedliche DoD:

| Typ | Beispiel | Kern-DoD |
|-----|----------|----------|
| **Feature** | Neue Funktionalität | Full-DoD (unten) |
| **Bug-Fix** | Kaputtes Verhalten reparieren | Fix + Regression-Test + kurze Doku |
| **Refactor** | Struktur-Verbesserung | Tests grün, Verhalten unverändert |
| **Docs-Only** | README/ADR-Update | Prettier durch, Review |
| **Hotfix** | Kritischer Prod-Bug | Minimaler Fix + Rollback-Plan |

## Full-DoD für Features

### 1. Funktionalität
- [ ] **Akzeptanzkriterien** aus Spec erfüllt (aus `spec-writer`)
- [ ] **Happy Path** manuell verifiziert (Preview-Deploy oder lokal)
- [ ] **Mind. 1 Edge-Case** bewusst getestet (leer, Fehler, abbrechen)
- [ ] **Mobile** funktioniert (Viewport getestet)

### 2. Tests
- [ ] **Unit-Tests** für neue pure Funktionen/Utils (`pnpm test` grün)
- [ ] **Integration-Tests** für DB-/API-Berührung
- [ ] **E2E-Test** für Golden Path bei kritischen Flows (Auth, Payment, Main-Feature)
- [ ] **Regression-Test** bei Bug-Fix, der den Bug reproduziert hätte
- [ ] Kritische Pfade getestet — keine Alibi-Tests für Coverage

### 3. Code-Qualität
- [ ] **`pnpm typecheck`** grün — keine `any` ohne Grund
- [ ] **`pnpm lint`** grün
- [ ] **Prettier** durchgelaufen (Auto via lint-staged)
- [ ] **Naming** folgt `.claude/rules/coding-standards.md` (kebab-case Dateien, PascalCase Komponenten)
- [ ] **Wiederverwendung** statt Parallel-Implementation (grep vorher)
- [ ] **Keine auskommentierten Code-Leichen** im Diff

### 4. Security
- [ ] **Zod-Validation** an Boundaries (Server Actions, API-Routes, Webhooks)
- [ ] **RLS aktiv** + Policies getestet bei neuen Tabellen
- [ ] **Env-Vars** über `env.ts` (t3-env), nicht `process.env.X`
- [ ] **Keine Secrets** im Diff (Hook blockt, aber nochmal schauen)
- [ ] **Service-Role** nur server-seitig
- [ ] **Rate-Limit** auf Auth- und Write-Endpoints (bei neuen)

### 5. Accessibility
- [ ] **Semantic HTML** (`<button>`, `<nav>`, nicht `<div onClick>`)
- [ ] **Alt-Texte** bei neuen Bildern
- [ ] **Keyboard-Bedienbarkeit** (Tab, Enter, Escape)
- [ ] **Fokus sichtbar** (kein `outline: none` ohne Ersatz)
- [ ] **Labels** bei Forms (sichtbar, nicht nur Placeholder)
- [ ] **WCAG AA Kontrast** (Lighthouse ≥ 90)

### 6. SEO (bei öffentlichen Seiten)
- [ ] **`metadata`** oder `generateMetadata`-Export pro neuer Page
- [ ] **Eine H1** pro Seite, Heading-Hierarchie sauber
- [ ] **OG-Image** für shareable URLs
- [ ] **Canonical** wenn duplizierbar
- [ ] **`noindex`** auf Admin/Draft/Preview

### 7. Performance
- [ ] **Core Web Vitals** mindestens „Good" (LCP < 2.5s, INP < 200ms, CLS < 0.1)
- [ ] **`next/image`** statt `<img>`
- [ ] **Server Components** by default, `"use client"` nur wo nötig
- [ ] **Keine großen Libraries** im Client ohne Grund
- [ ] **Paralleles Fetching** (Promise.all), keine Waterfalls

### 8. Observability
- [ ] **Sentry** funktioniert (Test-Error in Preview ausgelöst)
- [ ] **Keine PII** in Logs (Scrubbing aktiv)
- [ ] **Custom Events** tracken nur bei klarer Business-Frage
- [ ] **Sinnvolles Error-Handling** (keine silent `catch { }`)

### 9. Dokumentation
- [ ] **PR-Body** erklärt *was* und *warum* (3–5 Zeilen)
- [ ] **Commit-Messages** Conventional Commits
- [ ] **README** aktualisiert bei user-facing Behaviour-Änderungen
- [ ] **ADR** bei Architektur-Entscheidungen
- [ ] **Kommentare** nur wo „Warum" nicht offensichtlich

### 10. Release-Sicherheit
- [ ] **Rollback-Pfad** klar (Vercel Rollback, DB-Migration reversibel)
- [ ] **Breaking Changes** explizit markiert + Migrationsanleitung
- [ ] **Feature-Flag** wenn Risiko hoch (gradual rollout)
- [ ] **Monitoring** greift in Preview

### 11. AI-Features (wenn relevant)
- [ ] **Structured Output** mit Zod-Schema statt Free-Text-Parsing
- [ ] **Eval-Set** mit min. 5 Fixtures in `evals/<feature>/`
- [ ] **Rate-Limit** pro User
- [ ] **Budget-Cap** im AI Gateway
- [ ] **„AI-generated"-Hinweis** im UI (Transparenz)
- [ ] **PII-Scrubbing** bei Logging

## Minimale DoD (Hotfix)

Für kritische Production-Fixes:
- [ ] Root Cause verstanden (nicht Symptom-Fix)
- [ ] Minimaler Fix
- [ ] **Regression-Test** (später, wenn Zeit knapp — aber vor Merge!)
- [ ] Keine Secrets / destruktiven Änderungen
- [ ] Rollback-Pfad klar
- [ ] Incident-Post-Mortem im Ticket (später)

## Definition of Not Done

Nicht-merge-fähig, auch wenn Feature „irgendwie läuft":

- ❌ Tests sind rot oder wurden übersprungen
- ❌ TypeScript-Fehler, die mit `@ts-ignore` weggezaubert wurden
- ❌ `console.log` / `TODO` / `FIXME` neu im Code ohne Grund
- ❌ `.env.local`-Werte im Commit
- ❌ RLS fehlt auf neuer Tabelle
- ❌ Zod-Validation fehlt an neuer Boundary
- ❌ Keine Verifikation durchgeführt („sollte funktionieren")
- ❌ Breaking Change ohne Migrationshinweis
- ❌ Unfertige UI-States (kein Loading, kein Error, kein Empty)

## Prozess

1. **Während der Arbeit**: Claude bzw. die Agents sollen schon DoD-nahe arbeiten (Rules enforcen das)
2. **Vor dem PR**: Skill `pre-ship-checklist` einmal durchlaufen
3. **Command `/ship`**: prüft die Release-Dimension
4. **Code-Review**: Reviewer checkt DoD gegen Diff
5. **Nach Merge**: Monitoring für 24h beobachten (Sentry, CWV)

## Warum so streng?

Weil das Gegenteil teurer ist.

- Ein nicht-getesteter Bug in Prod kostet mehr als das Test-Schreiben
- Ein a11y-Verstoß in DE/EU ist ab BFSG-Inkrafttreten abmahnfähig
- Ein unverifizierter Deploy führt zu Hotfix-Spirale
- Ein Security-Leak macht das Produkt unbenutzbar

DoD ist **kein** Bremsklotz — es ist das, was Sauberkeit definiert. Claude/Agents helfen, die Liste abzuhaken, nicht sie zu umgehen.

## Siehe auch
- `.claude/skills/pre-ship-checklist/SKILL.md` — automatisierter Durchlauf
- Alle Rules unter `.claude/rules/` (siehe `.claude/rules/README.md`) — jede Checkbox entspringt einer Rule
- `workflow.md` — wann im Prozess welche DoD-Aspekte relevant werden
