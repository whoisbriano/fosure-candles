# .codex/

Arbeitsbasis für **Codex** in diesem Projekt. Anders als `.claude/` ist dieser Ordner **agent-neutral** aufgebaut: Einstieg, Regeln und Playbooks statt Claude-spezifischer Commands und Agent-Prompts.

## Struktur

```text
.codex/
  README.md
  start/
    getting-started.md
    workflow.md
    definition-of-done.md
  rules/
    README.md
  playbooks/
    README.md
    planning.md
    build.md
    review.md
    debugging.md
    testing.md
    release.md
```

## Prinzip

- `.claude/` bleibt die Claude-Code-Laufzeitstruktur.
- `.codex/` spiegelt die **inhaltlichen Standards** in Codex-tauglicher Form.
- Regeln und Workflows sollen hier **nicht neu erfunden**, sondern aus `.claude/` abgeleitet werden.

## Wo anfangen?

- `start/getting-started.md` — Einstieg für neue Sessions
- `start/workflow.md` — typischer Arbeitsfluss
- `rules/README.md` — welche Regeln gelten
- `playbooks/README.md` — wie wiederkehrende Aufgaben abgearbeitet werden

## Verhältnis zu `.claude/`

- Nutze `.claude/rules/` als Primärquelle für verbindliche Standards.
- Nutze `.claude/start/` als Primärquelle für Projekt- und Prozesskontext.
- Nutze `.claude/agents/` und `.claude/commands/` als Quelle für gute Task-Zerlegung, aber nicht als Laufzeitmodell.
