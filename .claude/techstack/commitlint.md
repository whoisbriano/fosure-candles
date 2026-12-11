---
name: commitlint
category: Git / Commits
docs: https://commitlint.js.org
---

# commitlint

## Zweck
Validiert Commit-Messages gegen Konventionen (Conventional Commits). Lesbare History, automatisierte Changelogs.

## Wann einsetzen
In jedem Repo mit mehreren Contributors oder Release-Automation.

## Konventionen (Conventional Commits)
```
<type>(<scope>): <subject>

<body>

<footer>
```
- **type**: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `perf`, `style`, `build`, `ci`
- **scope** (optional): Modul/Bereich (`auth`, `ui`, `db`)
- **subject**: imperativ, klein, kein Punkt

Beispiele:
- `feat(auth): add magic link login`
- `fix: correct rounding in invoice total`

## Setup
```bash
pnpm add -D @commitlint/cli @commitlint/config-conventional
```

`commitlint.config.js`:
```js
export default { extends: ["@commitlint/config-conventional"] };
```

`.husky/commit-msg`:
```bash
pnpm commitlint --edit $1
```

## Integration
- **Husky**: `commit-msg`-Hook ruft commitlint auf
- **Release**: `semantic-release` oder `changesets` nutzen die Typen für Versioning

## Links
- commitlint: https://commitlint.js.org
- Conventional Commits: https://www.conventionalcommits.org
