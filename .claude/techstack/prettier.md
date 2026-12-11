---
name: Prettier
category: Formatierung
docs: https://prettier.io/docs
---

# Prettier

## Zweck
Opinionated Code-Formatter. Keine Diskussionen über Stil.

## Konventionen
- Config: `.prettierrc` im Repo-Root
- Tailwind-Klassen sortieren: `prettier-plugin-tailwindcss`
- Import-Order: optional `@ianvs/prettier-plugin-sort-imports`
- `.prettierignore` für Generated-Files und Lockfiles

## Basis-Config
```json
{
  "semi": true,
  "singleQuote": false,
  "trailingComma": "all",
  "printWidth": 100,
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

## Nützliche Commands
```bash
npm run format           # prettier --write .
npm run format:check     # prettier --check .
```

## Integration
- **ESLint**: keine Style-Regeln in ESLint doppelt pflegen
- **lint-staged**: bei Commit automatisch formatieren
- **VS Code**: `editor.formatOnSave: true`

## Links
- Docs: https://prettier.io/docs
