---
name: Testing
scope: project-wide
---

# Testing

## Zweck
Tests geben Sicherheit, dass Änderungen nichts kaputt machen. Die Strategie: TDD als Default, mit bewusst benannten Ausnahmen für Spikes, Generated Code und reine Konfiguration.

## Regeln

### Strategie
- **TDD als Default**: erst failing Test, dann minimale Implementierung, dann Refactor
- **Kritische Pfade immer testen**: Auth, Zahlungen, Datenmutationen, Business-Logik
- **Nicht skippen**: Kein „mach ich später" — später wird nie
- **Verhalten testen, nicht Implementierung**: Tests sollen überleben, wenn Code umgeschrieben wird
- **Exploration ist erlaubt, aber wegwerfbar**: Wenn du Problemraum oder API erst verstehen musst, darfst du kurz explorieren. Produktionscode startet danach wieder bei einem failing Test.

### Test-Pyramide
```
        /\
       /E2E\       ← 3–5 Golden Paths (Playwright)
      /------\
     /Integr.\    ← Server Actions, API-Routes, DB-Layer (Vitest)
    /----------\
   /   Unit     \  ← Pure Functions, Utils, Hooks (Vitest)
  --------------
```

### Unit-Tests (Vitest)
- Für reine Funktionen, Utils, Hooks
- Dateien: `*.test.ts` / `*.test.tsx` **neben** dem Code
- Schnell (< 100ms pro Test)
- Keine Mocks wenn vermeidbar

### Integration-Tests (Vitest)
- Server Actions, API-Routes, DB-Zugriffe
- Gegen echte Test-Datenbank oder lokales Supabase
- **Keine** Full-Mocks der DB — das fängt nichts

### E2E-Tests (Playwright)
- **Scope**: Golden Paths — Login, Signup, Kern-Feature, Checkout
- Nicht jeden Edge-Case (das machen Unit/Integration)
- Gegen Preview-Deploy oder lokalen Dev-Server
- Stabil halten: `data-testid` statt brüchiger Selektoren

### Coverage
- **Keine harte Zahl** (keine 80%-Regel)
- **Regel**: Kritische Pfade = 100%. Rest = pragmatisch.
- Coverage-Tool zeigt *ungetestete* Zeilen — nutz es als Hinweis, nicht als Score

### Wann NICHT testen
- Reine UI-Labels ohne Logik
- Framework-Code (trust Next.js/React)
- Generated Files
- Prototypen/Experimente (vor Stabilisierung)

## Erklärung für Laien

**Warum TDD als Default?**
Ein failing Test beweist zuerst, dass der Test wirklich das gewünschte Verhalten prüft. Danach schreibst du nur so viel Code, wie nötig ist, um ihn grün zu bekommen. Das reduziert Blindflug, Regressionen und „Tests als Nachtrag".

**Wann darf man davon abweichen?**
Bei Spikes, Generated Code oder reiner Konfiguration. Auch dort gilt: Sobald aus Exploration echte Produktänderung wird, wieder zurück in einen Red-Green-Refactor-Zyklus.

**Warum keine Coverage-Zahl?**
Wenn du „80% Coverage" als Regel hast, schreiben Leute Tests nur damit die Zahl stimmt. Die Tests sind dann oft Alibi-Tests, die nichts fangen. Besser: Stell sicher, dass die **wichtigen** Stellen getestet sind. Eine kritische ungetestete Zeile ist schlimmer als 100 unwichtige.

**Warum E2E nur für Golden Paths?**
E2E-Tests sind langsam (Sekunden statt Millisekunden) und brüchig (Browser, Netzwerk, Timing). Wenn du alles damit testest, wird deine CI lahm und du ignorierst sie irgendwann. Kurze, stabile E2E-Suite > breite, flaky Suite.

**Was ist „Verhalten testen, nicht Implementierung"?**
Test schlecht: „useState wird 3× aufgerufen". Test gut: „nach Klick auf Button zeigt der Screen den Erfolgs-Toast". Beim Refactor bricht der erste, der zweite überlebt — weil das Verhalten sich nicht ändert.

## Beispiele

✅ **Guter Unit-Test**
```ts
// lib/format-price.test.ts
import { formatPrice } from "./format-price";

test("formats cents as EUR", () => {
  expect(formatPrice(1999)).toBe("19,99 €");
});
```

✅ **Guter E2E-Test**
```ts
// e2e/login.spec.ts
test("user can log in with magic link", async ({ page }) => {
  await page.goto("/login");
  await page.getByTestId("email").fill("test@example.com");
  await page.getByRole("button", { name: "Anmelden" }).click();
  await expect(page.getByText("E-Mail gesendet")).toBeVisible();
});
```

❌ **Schlecht**
```ts
// testet Implementierung, nicht Verhalten
test("calls setState 3 times", () => {
  const spy = vi.spyOn(React, "useState");
  render(<Counter />);
  expect(spy).toHaveBeenCalledTimes(3);
});
```

## Werkzeuge
- `.claude/techstack/vitest.md` — Unit + Integration
- `.claude/techstack/playwright.md` — E2E
- Agent `test-writer` — schreibt oder ergänzt Tests für TDD, Regressionen und Abdeckung
- Agent `qa-tester` — manuelle Abnahme, Repro-Steps
- `.claude/techstack/github-actions.md` — CI führt Tests aus

## Ausnahmen
- **Spikes / Prototypen**: keine Tests-Pflicht, solange im Branch bleibt
- **UI-nur Änderungen** (nur Styling): Visual Review reicht, kein E2E
- **Externe APIs**: Stubben/mocken ok, sonst testest du deren Uptime
