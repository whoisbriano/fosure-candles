---
name: shadcn/ui
category: UI-Komponenten
docs: https://ui.shadcn.com/docs
---

# shadcn/ui

## Zweck
Copy-paste React-Komponenten auf Basis von Radix + Tailwind. **Kein npm-Package** — Code landet direkt im Projekt.

## Wann einsetzen
Default-Komponenten-Layer. Button, Dialog, Form, Sheet, etc.

## Konventionen
- Komponenten unter `components/ui/`
- Erweiterung: eigene Wrapper in `components/` (nicht in `ui/` editieren, außer bewusst anpassen)
- Theming via CSS-Variablen in `globals.css` (`--primary`, `--background`, …)
- Icons: `lucide-react`
- Forms: `react-hook-form` + `zod` + `@hookform/resolvers/zod`

## Integration
- Init: `pnpm dlx shadcn@latest init`
- Neue Komponente: `pnpm dlx shadcn@latest add button`
- Registry: ggf. eigene unter `registry/` für Team-Komponenten

## Nützliche Commands
```bash
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add dialog form
pnpm dlx shadcn@latest diff button   # Updates prüfen
```

## Links
- Docs: https://ui.shadcn.com/docs
- Components: https://ui.shadcn.com/docs/components
- Themes: https://ui.shadcn.com/themes
