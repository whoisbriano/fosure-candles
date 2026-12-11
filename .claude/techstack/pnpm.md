---
name: pnpm
category: Paketmanager
docs: https://pnpm.io
---

# pnpm

## Zweck
Schneller, Festplatten-effizienter Paketmanager mit strengem Dependency-Management und nativem Workspace-Support.

## Wann einsetzen
Default für alle Projekte. Statt npm oder yarn.

## Vorteile
- Deutlich schneller als npm
- Content-addressable Store (keine doppelten Pakete auf Disk)
- Strikter: keine Phantom-Dependencies
- Monorepo-First via Workspaces

## Konventionen
- **Version**: pnpm 12, exakt gepinnt über `packageManager` in `package.json` — lokal via `corepack enable`, in CI liest `pnpm/action-setup` das Feld, auf Vercel über `ENABLE_EXPERIMENTAL_COREPACK=1` (siehe `.claude/techstack/vercel.md`)
- Lockfile (`pnpm-lock.yaml`) committen. Seit pnpm 12 beginnt es mit einem eigenen YAML-Dokument, das das pnpm-Binary selbst per Prüfsumme pinnt — das ist gewollt
- **Einstellungen nur in `pnpm-workspace.yaml`** (camelCase). `.npmrc` nur noch für Registry/Auth, `package.json#pnpm` wird ignoriert
- Scripts in `package.json`:
  - `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `format`
- Engines setzen: `"engines": { "node": "24.x", "pnpm": ">=12" }`

## Supply-Chain-Schutz (Defaults seit pnpm 11)
- **`minimumReleaseAge: 1440`** — neue Versionen werden erst nach 24 h installiert. Lockfile-Einträge, die jünger sind, lassen den Install abbrechen (auch in CI). Kompromittierte Releases werden meist binnen Stunden zurückgezogen
- **Dringender Security-Patch** (z. B. Next.js-Advisory): exakte Version in `minimumReleaseAgeExclude` eintragen (`"next@16.5.2"`), nach 24 h wieder entfernen. Keine Namens-Ausnahmen ohne Version
- **Build-Skripte nur mit Freigabe** (`strictDepBuilds`): unbekannte Install-Skripte lassen den Install fehlschlagen → `pnpm approve <paket>` bzw. `pnpm approve '!<paket>'` schreibt die Entscheidung nach `allowBuilds`
- **`permissions`**: Pakete können Agent-Skills mitbringen (`skills`). Im Template abgelehnt (`ai.skills: false`), weil `.claude/skills/` kuratiert ist
- **`blockExoticSubdeps`**: transitive Git-/Tarball-Abhängigkeiten sind blockiert

## Security-Overrides (`overrides` in `pnpm-workspace.yaml`)
Wenn `pnpm audit` eine Lücke in einer **transitiven** Dependency meldet und das Eltern-Paket sie nicht selbst anhebt, kann Dependabot keinen PR bauen. Dann per Override erzwingen:
- **Gleiche Major-Version** → Versions-Selektor auf den verwundbaren Bereich: `"js-yaml@>=3.0.0 <3.15.2": "^3.15.2"`
- **Major-Sprung** → nur für das eine Eltern-Paket: `"skills>tar": "^8.0.2"` — vorher prüfen, dass das Eltern-Paket die neue API verträgt (Changelog, `peerDependencies`, Aufrufstellen)
- Danach `pnpm audit` (muss sauber sein) und die betroffenen Tools einmal ausführen (z. B. `pnpm exec sanity build` bei Sanity-CLI-Dependencies)
- **Aufräumen**: Override entfernen, sobald `pnpm why <paket>` auch ohne ihn nur gepatchte Versionen zeigt
- Jede Override-Änderung löst die Lockfile komplett neu auf → großer Lockfile-Diff ist normal, vor allem bei optionalen Peer-Dependencies

## Monorepo
```yaml
# pnpm-workspace.yaml
packages:
  - "apps/*"
  - "packages/*"
```

## Links
- Docs: https://pnpm.io
- Workspaces: https://pnpm.io/workspaces
