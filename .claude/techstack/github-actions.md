---
name: GitHub Actions
category: CI/CD
docs: https://docs.github.com/actions
---

# GitHub Actions

## Zweck
CI-Pipelines direkt im GitHub-Repo. Laufen bei Push/PR, validieren Code bevor Vercel deployt.

## Wann einsetzen
Default in jedem Repo. Vercel deployt zwar automatisch, aber GitHub Actions ist der **Gate davor**: Lint, Typecheck, Tests müssen grün sein.

## Konventionen
- Workflows unter `.github/workflows/`
- Ein Workflow pro Zweck: `ci.yml`, `e2e.yml`, `release.yml`
- Auf `pull_request` triggern — Required Checks in Branch-Protection
- pnpm-Store cachen → deutlich schnellere Runs
- Jobs parallel, nicht sequenziell (sofern möglich)
- Secrets in Repo-Settings, nicht in YAML
- Node-Version aus `.nvmrc` oder `package.json` `engines`

## Basis: `ci.yml`
```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: pnpm/action-setup@v6
      - uses: actions/setup-node@v7
        with:
          node-version-file: ".nvmrc"
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm typecheck
      - run: pnpm test
```

## Optional: E2E gegen Preview
```yaml
name: E2E

on:
  deployment_status:

jobs:
  playwright:
    if: github.event.deployment_status.state == 'success'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: pnpm/action-setup@v6
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec playwright install --with-deps
      - run: pnpm exec playwright test
        env:
          PLAYWRIGHT_BASE_URL: ${{ github.event.deployment_status.target_url }}
```

## Branch-Protection (empfohlen)
- Required Checks: `check` (und ggf. `playwright`)
- PR-Reviews: min. 1
- Require branches up to date

## Integration
- **Vercel**: deployed unabhängig; GitHub Actions dient als zusätzlicher Gate
- **Sentry**: Source-Maps Upload im Build-Step
- **Changesets / semantic-release**: Release-Workflow auf `main`
- **commitlint**: optional als PR-Check

## Links
- Docs: https://docs.github.com/actions
- pnpm-Action: https://github.com/pnpm/action-setup
