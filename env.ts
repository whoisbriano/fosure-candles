import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),

    // Supabase (server-side only)
    SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),

    // Sanity (for writes / drafts)
    SANITY_API_READ_TOKEN: z.string().min(1).optional(),
    SANITY_API_WRITE_TOKEN: z.string().min(1).optional(),

    // AI Gateway (optional)
    AI_GATEWAY_API_KEY: z.string().min(1).optional(),

    // Sentry (optional, nur in CI / Production — für Source-Map-Upload)
    SENTRY_AUTH_TOKEN: z.string().min(1).optional(),
    SENTRY_ORG: z.string().min(1).optional(),
    SENTRY_PROJECT: z.string().min(1).optional(),

    // Nur für `next dev`: Hosts (kommagetrennt), über die der Dev-Server
    // zusätzlich zu localhost erreichbar ist, z. B. eine geteilte Vorschau.
    // Ohne Freigabe liefert Next dort kein JavaScript aus und die Seite
    // bleibt ohne Interaktion.
    DEV_ALLOWED_ORIGINS: z.string().min(1).optional(),
  },

  client: {
    // Site
    NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),

    // Supabase (public — anon key ist öffentlich, RLS schützt)
    NEXT_PUBLIC_SUPABASE_URL: z.url(),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),

    // Sanity (public — Dataset-Konfiguration)
    NEXT_PUBLIC_SANITY_PROJECT_ID: z.string().min(1),
    NEXT_PUBLIC_SANITY_DATASET: z.string().min(1).default("production"),
    NEXT_PUBLIC_SANITY_API_VERSION: z.string().min(1).default("2025-01-01"),

    // Sentry DSN (client-exposed)
    NEXT_PUBLIC_SENTRY_DSN: z.url().optional(),

    // Shopify Storefront API (public — der öffentliche Token ist für den
    // Browser gedacht und darf nur Shop-Daten lesen und Warenkörbe anlegen)
    NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN: z
      .string()
      .min(1)
      .default("fosure-candles.myshopify.com"),
    NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN: z.string().min(1).optional(),

    // Von Vercel automatisch gesetzt (System Env Vars) — lokal leer
    NEXT_PUBLIC_VERCEL_ENV: z
      .enum(["production", "preview", "development"])
      .optional(),
  },

  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    SANITY_API_READ_TOKEN: process.env.SANITY_API_READ_TOKEN,
    SANITY_API_WRITE_TOKEN: process.env.SANITY_API_WRITE_TOKEN,
    AI_GATEWAY_API_KEY: process.env.AI_GATEWAY_API_KEY,
    SENTRY_AUTH_TOKEN: process.env.SENTRY_AUTH_TOKEN,
    SENTRY_ORG: process.env.SENTRY_ORG,
    SENTRY_PROJECT: process.env.SENTRY_PROJECT,
    DEV_ALLOWED_ORIGINS: process.env.DEV_ALLOWED_ORIGINS,

    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    NEXT_PUBLIC_SANITY_DATASET: process.env.NEXT_PUBLIC_SANITY_DATASET,
    NEXT_PUBLIC_SANITY_API_VERSION: process.env.NEXT_PUBLIC_SANITY_API_VERSION,
    NEXT_PUBLIC_SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN,
    NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN:
      process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN,
    NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN:
      process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN,
    NEXT_PUBLIC_VERCEL_ENV: process.env.NEXT_PUBLIC_VERCEL_ENV,
  },

  emptyStringAsUndefined: true,
  skipValidation: process.env.SKIP_ENV_VALIDATION === "true",
});
