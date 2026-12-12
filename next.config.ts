import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";
import { env } from "./env";
import {
  buildContentSecurityPolicy,
  securityHeaders,
} from "./lib/security/headers";

const allowedDevOrigins = (env.DEV_ALLOWED_ORIGINS ?? "")
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins,
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Sanity Studio lädt Ressourcen von vielen Sanity-Hosts und bekommt
        // deshalb keine eigene CSP (es liegt hinter Sanity-Login).
        source: "/((?!studio).*)",
        headers: [
          {
            // Report-Only: blockiert nichts, meldet Verstöße (an Sentry, falls
            // DSN gesetzt). Nach Prüfung auf "Content-Security-Policy" umstellen.
            key: "Content-Security-Policy-Report-Only",
            value: buildContentSecurityPolicy({
              isDev: env.NODE_ENV === "development",
              sentryDsn: env.NEXT_PUBLIC_SENTRY_DSN,
            }),
          },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/**",
      },
    ],
  },
  typedRoutes: true,
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default withSentryConfig(nextConfig, {
  org: env.SENTRY_ORG,
  project: env.SENTRY_PROJECT,
  // Ohne Token (lokal, Forks ohne Sentry) wird der Source-Map-Upload übersprungen.
  authToken: env.SENTRY_AUTH_TOKEN,
  silent: !process.env.CI,
  widenClientFileUpload: true,
  telemetry: false,
});
