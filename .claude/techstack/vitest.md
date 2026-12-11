---
name: Vitest
category: Testing
docs: https://vitest.dev
---

# Vitest

## Zweck
Schneller Unit-/Integration-Test-Runner mit Jest-kompatibler API, nativer ESM- und TS-Support.

## Wann einsetzen
- Unit-Tests (Utils, Pure Functions)
- Integration-Tests (API, DB-Layer)
- Component-Tests (mit `@testing-library/react`)

## Konventionen
- Test-Dateien: `*.test.ts` / `*.test.tsx` neben dem Code
- Setup: `vitest.config.ts`
- Globale Setups: `test/setup.ts`
- E2E **nicht** hier (dafür Playwright)

## Basis-Config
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

## Nützliche Commands
```bash
pnpm test
pnpm test --watch
pnpm test --coverage
```

## Links
- Docs: https://vitest.dev
