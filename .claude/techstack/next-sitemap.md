---
name: next-sitemap
category: SEO
docs: https://github.com/iamvishnusankar/next-sitemap
---

# next-sitemap

## Zweck
Generiert `sitemap.xml` und `robots.txt` automatisch beim Build. Unterstützt dynamische Routes, Index-Sitemaps, Excludes.

## Wann einsetzen
Default für öffentliche Websites/Landingpages. Ohne Sitemap erschwerst du Crawlern das Indexieren.

## Konventionen
- Config: `next-sitemap.config.js` im Repo-Root
- `siteUrl` aus Env-Var (`NEXT_PUBLIC_SITE_URL`)
- `robots.txt` auto-generieren lassen
- Dynamische Routes (z.B. Blog-Posts aus Sanity/DB) über `additionalPaths`
- Nach `next build` via `postbuild`-Script ausführen

## Setup
```bash
pnpm add next-sitemap
```

`package.json`:
```json
{
  "scripts": {
    "postbuild": "next-sitemap"
  }
}
```

`next-sitemap.config.js`:
```js
/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  generateRobotsTxt: true,
  exclude: ["/admin/*", "/api/*"],
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: ["/admin", "/api"] },
    ],
  },
};
```

## Dynamische Routen (Beispiel)
```js
additionalPaths: async (config) => {
  const posts = await fetchPostsFromSanity();
  return posts.map((p) => ({
    loc: `/blog/${p.slug}`,
    lastmod: p.updatedAt,
  }));
}
```

## Integration
- **Next.js**: läuft als `postbuild`-Step
- **Vercel**: Sitemap liegt nach Deploy automatisch unter `/sitemap.xml`
- **t3-env**: `NEXT_PUBLIC_SITE_URL` validieren

## Links
- GitHub: https://github.com/iamvishnusankar/next-sitemap
