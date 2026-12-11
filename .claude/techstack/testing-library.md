---
name: React Testing Library
category: Testing
docs: https://testing-library.com/docs/react-testing-library/intro
---

# React Testing Library (RTL)

## Zweck
Component-Tests, die React-Komponenten **aus Nutzer-Sicht** testen — nicht Implementation. Kein Shallow-Rendering, keine Enzyme-Altlasten.

## Wann einsetzen
- Tests für Client-Components mit Interaktion (Forms, Modals, Dropdowns)
- Tests für komplexere Logik in Komponenten (nicht reine UI-Labels)
- Zusammen mit **Vitest** als Test-Runner

Nicht dafür:
- Server-Components: nicht direkt testbar mit RTL (sie rendern server-seitig) — stattdessen Integration- oder E2E-Tests
- Pure Logik: Unit-Test ohne Render ist schneller und klarer

## Konventionen
- **Queries priorisieren** (in dieser Reihenfolge):
  1. `getByRole` — semantisch (Buttons, Links, Headings)
  2. `getByLabelText` — für Form-Inputs
  3. `getByText` — für sichtbaren Text
  4. `getByTestId` — nur als Fallback, wenn semantisch nicht möglich
- **`userEvent` statt `fireEvent`** — realistischere User-Interaktion
- **Arrange-Act-Assert** klar trennen
- **Verhalten testen, nicht Implementation** — „Button zeigt Erfolgs-Toast" statt „setState wurde aufgerufen"
- **Async-Queries**: `findBy*` statt `waitFor(() => getBy*)`

## Setup (mit Vitest)

```bash
pnpm add -D @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom jsdom
# jest-dom 8 braucht vitest ≥ 5 und @testing-library/dom als Peer
```

`vitest.config.ts`:
```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./test/setup.ts"],
  },
});
```

`test/setup.ts`:
```ts
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
});
```

## Beispiel

```tsx
// components/auth/login-form.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./login-form";

test("zeigt Fehler bei leerem Email-Feld", async () => {
  const user = userEvent.setup();
  render(<LoginForm onSubmit={() => {}} />);

  await user.click(screen.getByRole("button", { name: /anmelden/i }));

  expect(screen.getByText(/email ist erforderlich/i)).toBeVisible();
});

test("ruft onSubmit mit validen Daten", async () => {
  const onSubmit = vi.fn();
  const user = userEvent.setup();
  render(<LoginForm onSubmit={onSubmit} />);

  await user.type(screen.getByLabelText(/email/i), "test@example.com");
  await user.click(screen.getByRole("button", { name: /anmelden/i }));

  expect(onSubmit).toHaveBeenCalledWith({ email: "test@example.com" });
});
```

## Anti-Patterns
❌ `container.querySelector(".login-button")` — nutzt Klassen (fragil)
❌ `wrapper.find("Button")` — Enzyme-Style, RTL hat keinen `find`
❌ `expect(component.state.email).toBe(...)` — testet Implementation
❌ `fireEvent.click()` wenn `userEvent.click()` reicht — weniger realistisch
❌ Tests, die nur rendern und nichts asserten

## Abgrenzung
- **Vitest** — Test-Runner + Unit-Tests für Logik (siehe `.claude/techstack/vitest.md`)
- **Playwright** — E2E im echten Browser (siehe `.claude/techstack/playwright.md`)
- **RTL** — Component-Tests dazwischen: echter Render, aber in JSDOM

Faustregel: Pure Logik → Vitest ohne RTL. Komponente mit Interaktion → Vitest + RTL. Full User Flow → Playwright.

## Integration
- `.claude/techstack/vitest.md` — Runner
- `.claude/rules/testing.md` — Test-Strategie und Pyramide
- Agent `test-writer` — schreibt RTL-Tests

## Links
- Docs: https://testing-library.com/docs/react-testing-library/intro
- Queries-Guide: https://testing-library.com/docs/queries/about
- Common Mistakes: https://kentcdodds.com/blog/common-mistakes-with-react-testing-library
