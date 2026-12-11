# config/

Projekt-Grundlagen für das Template. Wird beim ersten Claude-Code-Start automatisch per Wizard befüllt.

## Der Wizard

Beim ersten Öffnen eines Forks dieses Templates (wenn `status: unconfigured` in `project.md` steht) meldet sich Claude direkt mit einem Setup-Interview und fragt:

1. **Projektname** — z.B. "Acme Shop"
2. **Domain** — z.B. `acme.com` (ohne `https://`)
3. **Headline-Font** — Name + Quelle (Google Font oder self-hosted in `/public/fonts/`)
4. **Body-Font** — dito
5. **Primary Color** — Hex, z.B. `#1a73e8`
6. **Secondary Color** — Hex, z.B. `#f5a524`
7. **Theme-Default** — Light oder Dark Mode
8. **Scope** — Software, E-Com, Website, Landingpage, Multistep-Formular oder eigene Beschreibung

Danach schreibt der Wizard die Werte in:

- `config/project.md` + `config/brand.md` (dokumentierter Stand)
- `CLAUDE.md` / `CODEX.md` (Projekt-Identität für KI-Kontext)
- `app/layout.tsx` (Fonts, Metadata)
- `app/globals.css` (Farb-Tokens als HSL)
- `tailwind.config.ts` (Font-Familien)
- `package.json` (Name, Description)
- `.env.local.example` (Site-URL)

## Manuell starten oder ändern

In Claude Code: **`/setup`** eingeben. Der Wizard liest bestehende Werte als Defaults — du kannst einzelne Felder ändern, ohne alles neu zu beantworten.

## Für Entwickler

Die eigentliche Wizard-Logik liegt in `.claude/commands/setup.md`. Der Trigger bei Session-Start ist `.claude/hooks/setup-gate.sh`.
