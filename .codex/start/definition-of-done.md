# Definition of Done

Ein Change ist erst fertig, wenn er:

- funktional die Akzeptanzkriterien erfüllt,
- die relevanten Tests hat oder bewusst begründet, warum nicht,
- die Projektregeln nicht verletzt,
- verifiziert wurde,
- dokumentiert oder reviewbar ist,
- einen klaren Rollback-Pfad hat, wenn Risiko relevant ist.

## Minimum

- `pnpm typecheck` grün
- `pnpm lint` grün
- passende Tests grün
- keine offensichtlichen Security-, a11y- oder Scope-Verstöße

## Nicht Done

- „sollte funktionieren“ ohne Verifikation
- neue Boundary ohne Validation
- neue Datenbankstruktur ohne Security-Gedanken
- UI ohne Loading/Error/Empty-State, wenn relevant
- Diff mit totem Code, TODO-Flicken oder unbegründeten Workarounds

## Quellen

- `.claude/start/definition-of-done.md`
- `.claude/rules/*.md`
