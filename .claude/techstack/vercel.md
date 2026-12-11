---
name: Vercel
category: Hosting & Platform
docs: https://vercel.com/docs
---

# Vercel

## Zweck
Hosting-Plattform für Next.js & andere Frameworks. Preview-Deployments, Edge Network, Fluid Compute, Serverless Functions.

## Wann einsetzen
Default-Hosting für jedes Frontend/Fullstack-Projekt.

## Konventionen
- Projekt-Link: `vercel link` im Repo-Root
- Config: `vercel.ts` bevorzugt (statt `vercel.json`)
- Env-Vars: über Dashboard oder `vercel env`
- **Corepack an**: Env `ENABLE_EXPERIMENTAL_COREPACK=1` setzen, damit Vercel exakt die pnpm-Version aus `packageManager` nutzt (ohne: pnpm 9/10 laut Lockfile — pnpm 9 bricht am `pnpm-workspace.yaml` ab)
- Branch-Deploys: automatisch (Preview) — main → Production

## Features (Standard)
- Fluid Compute (Default)
- Runtime Cache
- Web Analytics + Speed Insights
- AI Gateway (wenn AI-Features)

## Nützliche Commands
```bash
vercel              # Preview-Deploy
vercel --prod       # Production
vercel env pull     # .env.local syncen
vercel logs
```

## Links
- Docs: https://vercel.com/docs
- CLI: https://vercel.com/docs/cli
