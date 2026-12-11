---
name: Playwright
category: Testing (E2E)
docs: https://playwright.dev/docs/intro
---

# Playwright

## Zweck
End-to-End-Tests im echten Browser (Chromium, Firefox, WebKit). Cross-Browser, Netzwerk-Mocks, Screenshots/Videos.

## Wann einsetzen
- Kritische User-Flows (Login, Checkout, Onboarding)
- Smoke-Tests gegen Preview/Production
- Visual-Regression (mit Snapshots)

## Konventionen
- Tests unter `e2e/` (nicht mit Vitest mischen)
- Config: `playwright.config.ts`
- Base-URL via Env: `PLAYWRIGHT_BASE_URL`
- `test.describe` pro Feature/Flow
- Page Objects für komplexe Flows (wenn nötig)
- `data-testid` an UI-Elementen für stabile Selektoren

## Basis-Config
```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000",
    trace: "on-first-retry",
  },
  webServer: {
    command: "pnpm dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  ],
});
```

## Nützliche Commands
```bash
pnpm dlx playwright install
pnpm exec playwright test
pnpm exec playwright test --ui
pnpm exec playwright codegen
```

## Links
- Docs: https://playwright.dev/docs/intro
