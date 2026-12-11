---
name: Node.js
category: Runtime
docs: https://nodejs.org/docs
---

# Node.js

## Zweck
JavaScript-Runtime für Dev-Server, Build, Tests, Scripts, Server-Side-Code in Next.js.

## Wann einsetzen
Default-Runtime für alle JS/TS-Projekte. Auf Vercel läuft der Server-Code im Node-Runtime (Fluid Compute, kein Edge-Zwang).

## Konventionen
- **Version**: Node 24 LTS (Active LTS) — keine ungeraden/EOL-Versionen. Node 20 ist seit 30.04.2026 EOL; Sanity 6 und AI SDK 7 verlangen ≥ 22.12
- **Version pinnen**: via `.nvmrc` oder `package.json` `engines`-Feld:
  ```json
  { "engines": { "node": "24.x", "pnpm": ">=12" } }
  ```
- **CI nutzt `engines`**: GitHub Actions liest `package.json` oder `.nvmrc`
- **Vercel**: Node-Version in Projekt-Settings oder via `engines` gesetzt — synchron halten mit lokal. `24.x` statt `>=24` pinnen: bei `>=` springt Vercel automatisch auf neue Majors
- **Keine Polyfills** für ES2022+ — Node 24 kann das alles nativ

## Was auf Node läuft
- Next.js dev/build/start
- Vitest / Playwright
- Scripts (`scripts/*.ts` via `tsx` oder `node --experimental-strip-types`)
- Server Components, Server Actions, API-Routes
- Background-Jobs (wenn nicht Edge)

## Was **nicht** auf Node
- Browser-UI (React-Client-Komponenten laufen im Browser — aber gebündelt von Node)
- Edge-Functions (eigener Runtime, aber Vercel's Fluid Compute ersetzt die meisten Use-Cases)

## Nützliche Commands
```bash
node -v                        # Version prüfen
node --version
nvm use                        # lädt .nvmrc
node --experimental-strip-types script.ts   # TS direkt (Node 22+)
```

## Typische Fehlerquellen
- **Node-Version-Drift**: lokal 20, CI 18 → unterschiedliches Verhalten. Immer `engines` setzen.
- **Top-Level Await** in CommonJS: geht nicht, ESM nutzen (`"type": "module"`)
- **`__dirname` in ESM**: gibt's nicht — `import.meta.url` oder `import.meta.dirname` (Node 20.11+)
- **Legacy-Dependencies**: manche npm-Pakete brechen auf neueren Node-Versionen — `overrides` in `pnpm-workspace.yaml` nutzen (seit pnpm 11 nicht mehr in `package.json`)

## Runtimes-Übersicht (Vercel-Kontext)
- **Node** (Fluid Compute) — Default, alle npm-Pakete, wenig Restriktionen
- **Edge** — V8-Isolates, nur Web-Standard-APIs, schnellerer Cold-Start
- **Bun** / **Python** — unterstützt, für spezielle Zwecke

Für dieses Template: **Node** ist die Standard-Wahl, Edge nur bei konkretem Bedarf (Globale Latenz-Sensitivität).

## Integration
- `.claude/techstack/pnpm.md` — nutzt Node als Runtime für npm-Scripts
- `.claude/techstack/vercel.md` — deployed Node-Code
- `.claude/techstack/nextjs.md` — läuft auf Node (und optional Edge)

## Links
- Docs: https://nodejs.org/docs
- LTS-Schedule: https://nodejs.org/en/about/previous-releases
