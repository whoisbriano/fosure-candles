# Workflow

Standardablauf für Codex in diesem Projekt.

## Feature

1. Problem und Ziel klären.
2. Spec oder Akzeptanzkriterien festziehen.
3. Implementierungsplan schreiben.
4. Code und Tests umsetzen.
5. Review durchführen.
6. Manuelle QA oder Abnahme gegen Kriterien.
7. Release-Readiness prüfen.

## Bug-Fix

1. Reproduktion herstellen.
2. Root Cause isolieren.
3. Minimalen Fix implementieren.
4. Regression-Test ergänzen.
5. Review und Verifikation durchführen.

## Refactor

1. Safety-Net prüfen oder zuerst Tests ergänzen.
2. Verhaltensneutral refactoren.
3. Typecheck und Tests laufen lassen.
4. Review auf Gleichverhalten durchführen.

## UI-Arbeit

1. Flows, Screens und States klären.
2. Bestehende UI-Primitives und Tokens prüfen.
3. UI umsetzen.
4. Statisches Review machen.
5. Runtime-Checks als manuelle Liste ausgeben, wenn keine Browser-Tools genutzt werden.

## Regel

Nicht mehrere Phasen gleichzeitig vermischen, wenn dadurch Scope oder Verifikation unscharf wird.
