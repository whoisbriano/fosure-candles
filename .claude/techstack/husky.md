---
name: Husky
category: Git-Hooks
docs: https://typicode.github.io/husky
---

# Husky

## Zweck
Git-Hooks verwalten (pre-commit, pre-push, commit-msg). Enforcet Qualität vor Commit/Push.

## Wann einsetzen
Standard in jedem Repo: Lint + Format + Typecheck vor Commit.

## Konventionen
- Hooks unter `.husky/`
- `pre-commit`: ruft `lint-staged` auf (nur geänderte Files)
- `commit-msg`: optional `commitlint` für Conventional Commits
- `pre-push`: optional Tests oder Typecheck

## Setup
```bash
pnpm add -D husky
pnpm husky init
```

## Beispiel `.husky/pre-commit`
```bash
pnpm lint-staged
```

## Integration
- **lint-staged** — ruft Prettier/ESLint nur auf staged Files
- **commitlint** — prüft Commit-Messages

## Links
- Docs: https://typicode.github.io/husky
