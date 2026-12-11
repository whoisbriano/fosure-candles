---
name: Sanity
category: Headless CMS
docs: https://www.sanity.io/docs
---

# Sanity

## Zweck
Strukturiertes Content-Management mit GROQ-Queries, Studio-UI, Echtzeit-Kollaboration.

## Wann einsetzen
- Marketing-Seiten, Blogs, redaktioneller Content
- Strukturierter Content mit Beziehungen
- Redakteur:innen brauchen eigene UI

## Konventionen
- Schema: `sanity/schemas/` — eine Datei pro Doc-Type
- Studio: lokal unter `/studio` oder separater Deploy
- Preview: Draft-Mode über Next.js
- GROQ-Queries: in `sanity/queries/` sammeln

## Integration
- Next.js: `next-sanity` + typed queries
- Bilder: `@sanity/image-url` für responsive URLs — seit v2 Named Export: `import { createImageUrlBuilder } from "@sanity/image-url"`
- Env-Vars: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN`

## Nützliche Commands
```bash
sanity init
sanity dev
sanity deploy
sanity typegen generate
```

## Links
- Docs: https://www.sanity.io/docs
- next-sanity: https://github.com/sanity-io/next-sanity
