---
name: Git Workflow
scope: project-wide
---

# Git Workflow

## Zweck
Einheitlicher Ablauf für Branches, Commits und PRs — damit die History lesbar bleibt und nichts ungeprüft auf `main` landet.

## Regeln

### Branches
- **Haupt-Branch**: `main` (immer deploy-ready)
- **Feature-Branches** vom aktuellen `main` abzweigen, nie direkt auf `main` arbeiten
- **Namens-Schema**: `<type>/<kurzer-slug>` mit `kebab-case`
  - `feat/login-form`
  - `fix/broken-redirect`
  - `chore/update-deps`
  - `docs/readme`
  - `refactor/extract-api`
- Branch **pro Feature/Fix**, nicht Sammel-Branches

### Commits (Conventional Commits)
```
<type>(<scope>): <subject>
```
- **types**: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `perf`, `style`, `build`, `ci`
- **scope** (optional): Modul/Bereich, z.B. `auth`, `ui`, `db`
- **subject**: imperativ, klein, kein Punkt am Ende

Beispiele:
- `feat(auth): add magic link login`
- `fix: correct rounding in invoice total`
- `chore(deps): bump next to 16.0.1`

### Pull Requests
- **Immer** per PR mergen — nie direkt auf `main` pushen
- **PR-Titel**: folgt demselben Commit-Schema (`feat(auth): add magic link login`)
- **PR-Body**: kurz erklären *was* und *warum* (3–5 Zeilen reichen)
- **Review vor Merge**: mindestens
  - Self-Review (Diff selbst durchlesen), **oder**
  - `code-reviewer`-Agent drüber laufen lassen
- CI muss **grün** sein (Lint + Typecheck + Tests)

### Merge
- **Squash-Merge** als Default — ein PR = ein Commit in `main`
- Merge-Commit-Message entspricht dem PR-Titel
- **Kein** Force-Push auf `main`
- **Kein** `git push --force` auf shared Branches

## Erklärung für Laien

**Warum Feature-Branches?**
Du arbeitest an einem neuen Feature, ohne den `main`-Stand zu verändern. Wenn etwas schiefgeht, ist `main` immer noch okay. Du kannst parallel an mehreren Sachen arbeiten, ohne dass sie sich vermischen.

**Warum Conventional Commits?**
Commit-Messages wie „update stuff" oder „fix" helfen niemandem. Das Schema zwingt zu klaren, kategorisierten Messages. Bonus: Tools wie Changelog-Generatoren können daraus automatisch Release-Notes bauen.

**Warum Squash-Merge?**
In deinem Feature-Branch hast du vielleicht 15 kleine Commits („WIP", „fix typo", „try again"). Die willst du nicht in `main` sehen. Squash = aus 15 Commits wird einer, mit einer sauberen Message. History bleibt lesbar, Rollback ist einfach.

**Warum PR-Review auch im Solo-Projekt?**
Direkt auf `main` pushen heißt: Fehler landen sofort live. Ein PR ist ein natürlicher Stopp-Punkt, an dem du (oder ein Agent) den Code nochmal prüfst. Das ist der einfachste Sicherheitsgurt, den du haben kannst.

## Beispiele

✅ **Guter Workflow**
```bash
git checkout main && git pull
git checkout -b feat/login-form

# ... Code schreiben, committen ...
git commit -m "feat(auth): add login form"

git push -u origin feat/login-form
gh pr create --title "feat(auth): add login form"

# → Agent-Review laufen lassen
# → CI muss grün sein
# → Squash-Merge über GitHub
```

❌ **Schlecht**
```bash
git checkout main
# direkt auf main commiten
git commit -m "fix"
git push
```

## Werkzeuge
- `.claude/techstack/github.md` — Hosting + PRs
- `.claude/techstack/github-actions.md` — CI-Gate (Lint, Typecheck, Tests)
- `.claude/techstack/commitlint.md` — validiert Commit-Messages
- `.claude/techstack/husky.md` — Pre-Commit-Hook für Linting
- Agent `code-reviewer` — automatisches Review auf PRs

## Ausnahmen
- **Notfall-Hotfix**: `hotfix/<slug>` Branch, minimaler Diff, schneller PR (Review trotzdem)
- **Dokumentation-Only**: Kleinkram (`docs: fix typo`) darf schneller durch — aber immer noch via PR
- **Erste Initialisierung**: Ein initialer Commit auf `main` ist ok (leeres Repo)
