# Testing

Nutze dieses Playbook für automatisierte Tests.

## Ziel

Verhalten absichern, nicht Implementierungsdetails.

## Vorgehen

1. Geeigneten Testtyp wählen: Unit, Integration, E2E, Regression.
2. Risiko und Verhalten benennen, das abgesichert werden soll.
3. Test klein und klar formulieren.
4. Nur minimal mocken.
5. Edge Cases bewusst auswählen.
6. Testlauf wirklich ausführen.

## Nicht tun

- Keine Alibi-Tests für Coverage.
- Keine fragilen Timing- oder Text-Selektoren ohne Not.
- Keine Implementierungsdetails testen, wenn Verhalten testbar ist.

## Quellen

- `.claude/agents/test-writer.md`
- `.claude/rules/testing.md`
- `.claude/techstack/vitest.md`
- `.claude/techstack/playwright.md`
