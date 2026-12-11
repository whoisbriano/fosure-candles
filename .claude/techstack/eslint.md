---
name: ESLint
category: Linting
docs: https://eslint.org/docs/latest
---

# ESLint

## Zweck
Statischer Code-Linter für JS/TS. Fängt Bugs und enforcet Stil.

## Konventionen
- Config: `eslint.config.mjs` (Flat Config, native Exports von `eslint-config-next` 16 — kein `FlatCompat` mehr)
- Basis: `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript` + `eslint-config-prettier/flat`
- `next lint` gibt es seit Next.js 16 nicht mehr, und `next build` lintet nicht mehr → Lint läuft über `pnpm lint` (= `eslint .`) in CI und lint-staged
- **ESLint 10** (ESLint 9 ist nicht mehr supported). Einige Plugins in `eslint-config-next` (`react`, `import`, `jsx-a11y`) listen ESLint 10 noch nicht als Peer → pnpm zeigt Peer-Warnungen. Laut Next.js-Doku erwartet und unkritisch
- Keine Style-Regeln (macht Prettier) — nur Logik/Bugs
- `pnpm lint` in Scripts
- Teil von pre-commit via lint-staged

## Basis-Config (Next.js)
```js
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
  globalIgnores([".next/**", "next-env.d.ts"]),
]);
```

## Nützliche Commands
```bash
pnpm lint
pnpm lint:fix
```

## Links
- Docs: https://eslint.org/docs/latest
- Next.js Config: https://nextjs.org/docs/app/api-reference/config/eslint
