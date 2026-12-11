## Was

<!-- Kurze Beschreibung des Changes — was wurde gemacht? -->

## Warum

<!-- Motivation: Welches Problem löst das? Welcher User-Value? -->

## Wie

<!-- Technischer Ansatz, wichtige Entscheidungen, Trade-offs -->

## Test-Plan

- [ ] `pnpm typecheck` grün
- [ ] `pnpm lint` grün
- [ ] `pnpm test` grün (Unit + Integration)
- [ ] `pnpm test:e2e` grün (falls UI/Flow betroffen)
- [ ] Manuell verifiziert (Browser/Tool — bitte beschreiben)

## Checkliste

- [ ] Code folgt `.claude/rules/coding-standards.md`
- [ ] Tests für neue Funktionalität (siehe `.claude/rules/testing.md`)
- [ ] RLS-Policies aktualisiert (bei Supabase-Schema-Änderungen)
- [ ] Env-Vars in `.env.example` ergänzt (falls neu)
- [ ] Documentation aktualisiert (README, ADRs, JSDoc)
- [ ] Keine Secrets / PII committed
- [ ] A11y geprüft (bei UI-Changes — `.claude/rules/accessibility.md`)
- [ ] Conventional Commit-Title (`feat:`, `fix:`, `chore:`, etc.)

## Screenshots / Demos

<!-- Bei UI-Changes: Vorher/Nachher oder Loom-Link -->

## Linked Issues

<!-- Closes #123 / Refs #456 -->
