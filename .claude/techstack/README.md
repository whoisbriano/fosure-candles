# .claude/techstack/

Pro Tool eine MD-Datei mit **Zweck, Konventionen, Setup, Integration, Commands**. Referenz-Layer, auf den Agents, Rules und Commands verweisen.

## Was ist eine Techstack-Datei?
Eine Tool-Doku aus **Projekt-Perspektive**: wann setzen wir das ein, wie integrieren wir es, welche Konventionen gelten hier — **nicht** die offizielle Tool-Doku duplizieren.

**Abgrenzung**:
- **Rules** (`.claude/rules/`) sagen **was verbindlich ist**
- **Techstack** (hier) sagt **wie das Tool funktioniert**
- Beispiel: `.claude/rules/security.md` → „RLS ist Pflicht". `.claude/techstack/supabase.md` → „so aktivierst du RLS".

## Aufbau
```markdown
---
name: <Tool-Name>
category: <Framework | Runtime | UI | DB | AI | Testing | Monitoring | ...>
docs: <offizielle-docs-url>
---

# <Tool>

## Zweck
Ein Absatz: Was macht das Tool, warum nutzen wir es.

## Wann einsetzen
Default oder projektspezifisch?

## Konventionen
Unsere Regeln fürs Tool (Naming, Config, Anti-Patterns).

## Setup / Beispiele
Installation, Config-Snippets, typische Patterns.

## Nützliche Commands
Häufigste CLI-Aufrufe.

## Integration
Wie es mit anderen Tools im Stack spielt.

## Links
Docs, wichtige Referenzen.
```

## Inventar (33 Tools)

### Runtime & Sprache
| Datei | Rolle |
|-------|-------|
| `nodejs.md` | JS-Runtime (20+ LTS) |
| `typescript.md` | Typisierte Sprache, strict Mode |
| `pnpm.md` | Paketmanager + Workspaces |

### Framework & UI
| Datei | Rolle |
|-------|-------|
| `nextjs.md` | App Router, Server Components |
| `tailwind.md` | Utility-CSS |
| `shadcn-ui.md` | Komponenten-Basis (Radix + Tailwind) |
| `lucide-react.md` | Icons |
| `framer-motion.md` | Animation (Paket `motion`) |
| `react-hook-form.md` | Forms |
| `zod.md` | Schema-Validierung |

### Datenbank & Content
| Datei | Rolle |
|-------|-------|
| `supabase.md` | Postgres + Auth + Storage + Realtime |
| `sanity.md` | Headless CMS (optional) |

### AI
| Datei | Rolle |
|-------|-------|
| `vercel-ai-sdk.md` | LLM-SDK (v7) |

### Hosting & CI/CD
| Datei | Rolle |
|-------|-------|
| `vercel.md` | Hosting, Preview, Production |
| `github.md` | Git-Hosting, PRs |
| `github-actions.md` | CI-Gate (Lint, Typecheck, Tests) |

### Testing
| Datei | Rolle |
|-------|-------|
| `vitest.md` | Unit + Integration Tests |
| `testing-library.md` | React-Component-Tests |
| `playwright.md` | E2E-Tests |

### Code-Qualität & Git-Hooks
| Datei | Rolle |
|-------|-------|
| `eslint.md` | Linter |
| `prettier.md` | Formatter |
| `husky.md` | Git-Hooks-Manager |
| `lint-staged.md` | Lint-auf-Staged |
| `commitlint.md` | Conventional Commits enforcen |

### Observability & Operations
| Datei | Rolle |
|-------|-------|
| `sentry.md` | Error- + Performance-Monitoring |
| `vercel-analytics.md` | Traffic + Core Web Vitals |
| `t3-env.md` | Typsichere Env-Variablen |

### SEO & Compliance
| Datei | Rolle |
|-------|-------|
| `next-sitemap.md` | Sitemap + robots.txt |
| `cookie-consent.md` | GDPR-Consent (vanilla-cookieconsent) |

### Utilities
| Datei | Rolle |
|-------|-------|
| `date-fns.md` | Datums-Handling |

### Automation (optional)
| Datei | Rolle |
|-------|-------|
| `n8n.md` | Workflow-Automation (SaaS-Integrationen) |

### AI-Entwicklungs-Tools (meta)
| Datei | Rolle |
|-------|-------|
| `claude-code.md` | Anthropic's CLI (dieses Template basiert darauf) |
| `codex.md` | OpenAI's Agent-CLI (als Alternative/Ergänzung) |

## Abgrenzung zu Rules

| Aspekt | Techstack | Rules |
|--------|-----------|-------|
| Inhalt | Wie das Tool funktioniert | Was verbindlich ist |
| Beispiel | „So konfigurierst du Sentry" | „PII darf nicht in Logs" |
| Lebensdauer | Mit Tool-Version | Selten geändert |
| Konkretheit | Code-Snippets, CLI-Commands | Prinzipien + Beispiele |

Überlappungen sind **bewusst** — Rules verweisen auf Techstack für das „Wie", Techstack verweist auf Rules für das „Warum-verbindlich".

## Konventionen

- **Frontmatter Pflicht**: `name` + `category` + `docs`
- **Aus Projekt-Perspektive**: nicht Tool-Docs kopieren, sondern unsere Nutzung dokumentieren
- **Aktuell halten**: API-Änderungen bei Tool-Version-Bumps nachziehen (v.a. Next.js, AI SDK)
- **Anti-Patterns nennen**: was wir bewusst **nicht** tun ist genauso wichtig — darf implizit in der Konventionen-Sektion stehen oder als eigene „Anti-Patterns"-Sektion (je nach Tool-Umfang)
- **Integration mit anderen Tools** explizit: „mit X via Y"
- **Links am Ende**: offizielle Docs, keine toten Ressourcen

## Wann neuen Techstack-Eintrag anlegen?

Ja:
- Neues Tool wird **regelmäßig** im Projekt genutzt
- Tool hat eigene Commands/Config, die man sich merken muss
- Projekt-Konventionen weichen von Default ab

Nein:
- Einmalige CLI-Nutzung (z.B. `brew install xyz`)
- Library wird nur intern von anderem Tool genutzt (transitive Dep)
- Pure-Utility ohne Konfiguration (z.B. `clsx`)

## Wachstum & Pflege

- Bei Major-Version-Bumps: Datei prüfen, veraltete Patterns entfernen
- Bei Tool-Wechsel (z.B. Supabase → Drizzle): alte Datei löschen oder als „Deprecated" markieren, nicht belassen
- Cross-References updaten, wenn sich Namen/Pfade ändern

## Siehe auch
- `.claude/rules/README.md` — verbindliche Standards, die Techstack-Tools enforcen
- `.claude/agents/README.md` — Agents, die Techstack als Referenz nutzen
- `.claude/start/project-overview.md` — Stack-Überblick auf einer Seite
