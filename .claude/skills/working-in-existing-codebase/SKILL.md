---
name: working-in-existing-codebase
description: Use before writing new code in an existing codebase — forces pattern discovery first (grep, glob, similar components) so new code matches conventions instead of starting a parallel implementation.
---

# Working in Existing Codebase

**Bestehende Patterns finden, bevor du neue baust.** In jedem reiferen Repo gibt es schon Utils, Hooks, Komponenten, Konventionen — wer neu anfängt, erzeugt Duplikate und Drift. Dieser Skill ist ein expliziter Stopp-Punkt: erst suchen, dann entscheiden.

## Wann triggern
- Neue Funktion/Komponente/Hook soll geschrieben werden
- Bug-Fix, der scheinbar eine neue Util braucht
- Refactor-Impuls („ich schreib das eben schnell neu")
- Integration eines externen Services, den es vielleicht schon gibt

## Vorbedingungen
- Zugang zum Repo (Glob, Grep, Read)
- Klare Absicht: was genau soll neu entstehen?

## Ablauf

### 1. Absicht in 1–2 Sätzen formulieren
Schreib auf, was du bauen willst. Ohne klare Beschreibung findest du Ähnliches nicht.

> Beispiel: „Brauche einen Date-Formatter, der Datum im deutschen Format mit Wochentag rendert."

### 2. Nach Keywords suchen
```bash
# Nach Funktionsnamen / Verben
grep -rn "format" lib/ --include="*.ts"

# Nach Domänen-Begriffen
grep -rn -iE "(date|time|datum|uhrzeit)" lib/ components/

# Nach ähnlichen Exports
grep -rnE "^export (const|function|class) " lib/ | grep -i "date"
```

### 3. Glob nach Dateien mit verwandten Namen
```bash
find . -path ./node_modules -prune -o -iname "*date*" -print
find . -path ./node_modules -prune -o -iname "*format*" -print
```

### 4. Bestehende Nachbar-Dateien lesen
Wenn du z.B. in `components/forms/` arbeitest, öffne 2–3 andere Dateien dort. Ziel: den lokalen Stil erkennen.
- Welches Pattern für Fehler-Handling?
- Welche Test-Struktur?
- Welche Imports (Named/Default, Pfad-Alias)?

### 5. Entscheiden: erweitern, anpassen oder neu?
| Fund | Aktion |
|------|--------|
| Gibt's schon 1:1 | Vorhandenes nutzen |
| Gibt's ähnlich | Vorhandenes erweitern (neue Option, Variante, Param) |
| Gibt's nur teilweise | Pattern übernehmen, dann neu aber nach gleichem Schema |
| Gibt's gar nicht | Neu — aber in Ordner-Struktur & Stil einfügen |

**Default**: Wenn du unsicher bist → erweitern. Duplikat ist fast immer schlechter.

### 6. Naming-Konvention prüfen
Wie heißen vergleichbare Dinge im Repo? Folge dem, auch wenn du persönlich anders benennen würdest. Siehe `.claude/rules/coding-standards.md`.

```bash
# Wie werden existierende Hooks benannt?
grep -rhE "^export function use[A-Z]" hooks/ | sort -u | head -20

# Welche Utils gibt's schon?
ls lib/
```

### 7. Dependency-Check
Bevor du eine neue Library einbaust: ist sie schon drin?
```bash
grep -E '"[a-z@][^"]+":' package.json | head -50
```

Und: ist ein Alternativ-Paket schon im Stack? Beispiel: `date-fns` ist in `.claude/techstack/date-fns.md` dokumentiert — keinen zweiten Datums-Helper dazu ziehen.

### 8. Test-Patterns übernehmen
```bash
find . -name "*.test.ts" -path "*/lib/*" | head -3 | xargs ls -la
```

Lies 1–2 bestehende Tests, dann schreib neuen Test im gleichen Stil.

## Roter-Faden-Check
Nach Schritt 1–7: kannst du die folgenden Fragen beantworten?
- Gibt es eine vergleichbare Implementierung? (Dateipfad)
- Welcher Stil ist lokal üblich? (Imports, Naming, Test-Struktur)
- Welche Dependency ist kanonisch? (aus `techstack/` geprüft)

Wenn **nein** → Suche war zu oberflächlich, nochmal.
Wenn **ja** → weitermachen mit Implementierung, dann `test-driven-development`-Skill / `code-writer`-Agent.

## Typische Anti-Patterns

- **„schnell eben neu"**: jede neue Util ohne Suche = potenzielles Duplikat
- **Parallele Komponente** statt Variante (siehe `.claude/skills/ui-system-enforcement/SKILL.md`)
- **Neue Library** wo vorhandene reicht — prüfe `package.json` & `.claude/techstack/`
- **Eigener Stil** in einem Ordner, der schon einem Muster folgt
- **Fehlende Nachbar-Datei-Lektüre** vor dem Schreiben

## Werkzeuge
- `.claude/rules/coding-standards.md` — Naming, Imports, TypeScript
- `.claude/rules/architecture.md` — Layer, Datenfluss
- `.claude/techstack/README.md` — Inventar bestehender Tools
- `.claude/skills/ui-system-enforcement/SKILL.md` — Design-Pendant für UI
- Agent `code-planner` — plant Struktur vor Implementierung
- Agent `researcher` — tieferer Kontext wenn Suche nicht reicht

## Ausnahmen
- **Greenfield-Feature ohne Berührungspunkt**: neue Domäne, neuer Ordner, neues Pattern ok — aber dann Ordner-Struktur & Stil früh dokumentieren, damit keiner beim nächsten Feature wieder suchen muss
- **Experiment / Spike**: keine Pattern-Pflicht, solange als Prototyp markiert
- **Externe API-Kopie**: wenn du die Struktur eines Remote-Services spiegelst, folgst du dessen Naming — das ist ok und soll dokumentiert werden
