# Debugging

Nutze dieses Playbook für Bugs, Testfehler und unerwartetes Verhalten.

## Ziel

Root Cause isolieren, minimal fixen und mit einem Regression-Test absichern.

## Vorgehen

1. Bug reproduzieren.
2. Erwartung und Realität trennen.
3. Wahrscheinlichste Hypothese formulieren.
4. Genau diese Hypothese testen.
5. Iterieren, bis die Root Cause isoliert ist.
6. Minimalen Fix umsetzen.
7. Regression-Test ergänzen.

## Nicht tun

- Kein Shotgun-Debugging.
- Kein Symptom-Fix ohne Ursache.
- Keine großen Umbauten während des Debuggings.

## Quellen

- `.claude/agents/debugger.md`
- `.claude/skills/systematic-debugging/SKILL.md`
- `.claude/agents/test-writer.md`
