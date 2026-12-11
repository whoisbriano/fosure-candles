# Review

Nutze dieses Playbook für Change-Reviews.

## Ziel

Konkrete Findings zu einem Diff oder Dateiscope liefern, priorisiert nach Severity und mit klarer Fix-Richtung.

## Vorgehen

1. Review-Scope bestimmen.
2. Gegen Korrektheit, Regeln, Tests, Konsistenz und Lesbarkeit prüfen.
3. Bei UI-Scope zusätzlich statische Design- und a11y-Prüfung erwägen.
4. Bei Security-relevanten Änderungen Security explizit mitdenken.
5. Findings priorisieren und knapp formulieren.

## Nicht tun

- Keine Gesamtsystem-Kritik statt Diff-Review.
- Keine Geschmacksurteile ohne Regelbasis.
- Kein Rewrite statt Review.

## Quellen

- `.claude/agents/code-reviewer.md`
- `.claude/agents/design-reviewer.md`
- `.claude/agents/security-auditor.md`
