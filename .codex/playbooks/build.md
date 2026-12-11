# Build

Nutze dieses Playbook für Implementation.

## Ziel

Einen klar umrissenen Task mit minimalem Scope umsetzen und sauber verifizieren.

## Vorgehen

1. Input-Hierarchie prüfen: Plan vor Spec vor direktem Task.
2. Relevante Dateien lesen und an bestehendem Stil orientieren.
3. Wiederverwendung vor Neubau prüfen.
4. Änderung minimal und zielgerichtet implementieren.
5. Passende Tests ergänzen.
6. Verifikation ausführen: `pnpm typecheck`, `pnpm lint`, `pnpm test` je nach Scope.

## Nicht tun

- Kein Scope Creep.
- Keine ungeplanten Refactors.
- Keine Abschlussmeldung ohne echte Verifikation.

## Quellen

- `.claude/agents/code-writer.md`
- `.claude/agents/design-writer.md`
- `.claude/agents/test-writer.md`
- `.claude/skills/verification-before-completion/SKILL.md`
