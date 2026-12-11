# Getting Started

Dieses Dokument ist der Einstieg für Codex in diesem Repo.

## Reihenfolge

1. Lies `CLAUDE.md` für Projektidentität und Kurzindex.
2. Lies `.codex/README.md` für die Codex-spezifische Struktur.
3. Lies `.claude/start/project-overview.md` für Stack und Template-Ziel.
4. Lies `.claude/start/workflow.md` für den Standardablauf im Projekt.
5. Ziehe bei Code-Arbeit immer die passenden Regeln aus `.claude/rules/` heran.

## Arbeitsannahmen

- Projektsprache ist Deutsch.
- Code-Identifier bleiben englisch.
- Nicht-triviale Änderungen sollen geplant werden, bevor implementiert wird.
- Verifikation vor Abschluss ist Pflicht: mindestens `pnpm typecheck`, `pnpm lint`, `pnpm test` je nach Scope.

## Wenn du neu in einen Task einsteigst

1. Scope präzisieren.
2. Relevante Dateien lesen.
3. Relevante Regeln identifizieren.
4. Entscheiden: planen, bauen, reviewen, debuggen, testen oder releasen.
5. Passendes Playbook aus `.codex/playbooks/` verwenden.
