# .claude/rules/

Projektweite Regeln und Standards. Jede MD-Datei definiert **was gilt** (Regeln), **warum** (Laien-Erklärung) und **wie enforcet** (Werkzeuge + Agents).

## Was ist eine Rule?
Rules sind **passive Normen** — anders als Agents (aktiv) oder Commands (triggerbar). Claude und Agents nutzen sie als Referenz bei Entscheidungen. Beispiel: `code-reviewer` prüft gegen `coding-standards.md`, `security-auditor` gegen `security.md`.

## Aufbau einer Rule-Datei
```markdown
---
name: <Titel>
scope: project-wide
---

# <Titel>

## Zweck
Ein Satz: Wofür gilt diese Regel.

## Regeln
Prägnante Aufzählung (mit Unter-Abschnitten nach Thema)

## Erklärung für Laien
Warum diese Regeln sinnvoll sind, für Neulinge verständlich.

## Beispiele
✅ Gut / ❌ Schlecht mit Code

## Werkzeuge
Welche Techstack-Tools + Agents enforcen das

## Ausnahmen
Wann darf abgewichen werden
```

## Inventar (12 Rules)

### Core-Engineering
| Rule | Fokus |
|------|-------|
| `coding-standards.md` | Naming, Struktur, TypeScript, Imports, Kommentare |
| `git-workflow.md` | Branches, Conventional Commits, Squash-Merge, PR-Review |
| `testing.md` | TDD als Default, Pyramide, Coverage-Philosophie |
| `architecture.md` | Layer, Abhängigkeitsregeln, Server/Client-Boundary, Datenfluss |
| `data-access.md` | Query-Patterns, Supabase-Clients, Caching, N+1-Vermeidung |

### Security & Compliance
| Rule | Fokus |
|------|-------|
| `security.md` | RLS, Secrets, Input-Validation, Rate-Limiting, PII |
| `accessibility.md` | WCAG AA, semantic HTML, Tastatur, BFSG-Compliance |
| `observability.md` | Logging, PII-Scrubbing, Metrics, Tracing, Alerts |

### Qualität
| Rule | Fokus |
|------|-------|
| `performance.md` | Core Web Vitals, Server Components, Bilder, Fonts, Caching |
| `seo.md` | Metadata, OG, Schema.org, Sitemap, Content-Struktur |
| `design-principles.md` | Tokens, Skalen, Komposition, Motion, Voice & Tone |
| `ai-usage.md` | LLM-Guidelines, Structured Output, Evals, Kosten, Guardrails |

## Zusammenspiel

**Rules → Agents**
Agents referenzieren Rules in ihrer `Kontext & Referenzen`-Sektion. Beispiel: `code-reviewer` reviewt gegen `coding-standards.md`, `testing.md`, `security.md`.

**Rules → Techstack**
Techstack-Dateien im Ordner `.claude/techstack/` erklären **wie** ein Tool funktioniert. Rules sagen **was** damit enforcet wird. Beispiel: `.claude/techstack/supabase.md` erklärt RLS-Syntax, `.claude/rules/security.md` macht RLS **verpflichtend**.

**Rules → Commands**
Commands wie `/review`, `/audit`, `/ship` checken gegen relevante Rules. Beispiel: `/ship` läuft die Checkliste aus `security.md`, `accessibility.md`, `seo.md`, `performance.md` durch.

## Überlappungen (bewusst)

Einige Themen tauchen in mehreren Rules auf — aus unterschiedlichen Perspektiven. Das ist **kein Duplikat**, sondern Cross-Referenzierung:

- **Zod-Boundary-Validation** → `security.md` (wegen Angriffsfläche) + `architecture.md` (wegen Layer-Design)
- **PII-Scrubbing** → `security.md` (wegen Datenschutz) + `observability.md` (wegen Logs)
- **`prefers-reduced-motion`** → `accessibility.md` (wegen a11y) + `design-principles.md` (wegen Motion)
- **Core Web Vitals** → `performance.md` (wegen UX) + `seo.md` (wegen Ranking)
- **RLS** → `.claude/rules/security.md` (Pflicht) + `.claude/rules/data-access.md` (Pattern) + `.claude/techstack/supabase.md` (Syntax)

Jede Seite referenziert die andere, damit Claude den vollen Kontext findet.

## Konventionen

- **Frontmatter**: `name` + `scope: project-wide`
- **Laien-Erklärung Pflicht**: jede Regel muss für Nicht-Experten verständlich sein — du bist keiner für jeden Bereich
- **Konkret > abstrakt**: Zahlen (4.5:1 Kontrast, <2.5s LCP), nicht Adjektive
- **Beispiele mit Code**: ✅/❌ Snippets sind oft mehr wert als lange Regeln
- **Pfad-Referenzen**: `.claude/techstack/...`, `.claude/rules/...`, `.claude/skills/...` — **mit** Präfix, keine Wildcards
- **Ausnahmen explizit**: wenn eine Regel nicht überall gilt, lieber dokumentieren als ignorieren

## Anwendung

**Neues Feature beginnt** → `architecture.md` bestimmt Struktur, `coding-standards.md` den Stil, `testing.md` die Test-Strategie.

**UI-Arbeit** → `design-principles.md` + `accessibility.md` + `performance.md` parallel.

**Security-Relevant** (Auth, Payments, User-Daten) → `security.md` + `data-access.md` als Pflichtlektüre.

**Release** → `/ship` läuft Pre-Ship-Checklist gegen alle quality-Rules.

## Weiterentwicklung

Neue Rules nur anlegen, wenn:
1. Das Thema **nicht** in bestehender Rule aufgehoben werden kann
2. Es **mehr** ist als „wie dieses Tool funktioniert" (das ist Techstack)
3. Es ein verbindliches **was/wann/wie** formuliert, keine reine Empfehlung

Vor neuer Rule: erst prüfen, ob es in bestehende als Abschnitt passt.

## Rules vs. Techstack

| Aspekt | Rules | Techstack |
|--------|-------|-----------|
| Fragt | **Was** ist verbindlich? | **Wie** funktioniert das Tool? |
| Beispiel | „RLS ist Pflicht" | „So aktivierst du RLS in Supabase" |
| Inhalt | Normen, Standards | Syntax, Commands, Konfig |
| Lebensdauer | Selten geändert | Aktualisiert mit Tool-Version |

Überschneidungen sind ok — Rules verweisen auf Techstack für das Wie.
