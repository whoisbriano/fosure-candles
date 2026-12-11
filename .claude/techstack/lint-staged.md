---
name: lint-staged
category: Git-Hooks
docs: https://github.com/lint-staged/lint-staged
---

# lint-staged

## Zweck
Führt Linter/Formatter **nur auf staged Files** aus — schnell und fokussiert.

## Wann einsetzen
In jedem Repo gemeinsam mit Husky, damit Commits immer sauber sind.

## Konventionen
- Config in `package.json` oder `.lintstagedrc`
- Pre-Commit-Chain: Prettier → ESLint (fix)
- Typecheck **nicht** hier (zu langsam) → lieber in CI oder pre-push

## Basis-Config (package.json)
```json
{
  "lint-staged": {
    "*.{ts,tsx,js,jsx}": ["eslint --fix", "prettier --write"],
    "*.{json,md,css}": ["prettier --write"]
  }
}
```

## Integration
- Wird von `.husky/pre-commit` aufgerufen: `pnpm lint-staged`

## Links
- Docs: https://github.com/lint-staged/lint-staged
