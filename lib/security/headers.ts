type Header = { key: string; value: string };

export const securityHeaders: Header[] = [
  // Kein `preload`: das ist eine Zusage an Browser-Hersteller, die sich nur schwer
  // zurücknehmen lässt — pro Projekt bewusst entscheiden.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // SAMEORIGIN statt DENY: das eingebettete Sanity Studio darf eigene Seiten
  // als Vorschau im iframe anzeigen.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    // Nur von Chrome erkannte Features — unbekannte erzeugen Konsolen-Fehler.
    value: "camera=(), microphone=(), geolocation=()",
  },
];

function parseSentryDsn(dsn: string | undefined) {
  if (!dsn) return undefined;
  try {
    const url = new URL(dsn);
    const projectId = url.pathname.replace(/^\//, "");
    if (!url.username || !projectId) return undefined;
    return {
      origin: url.origin,
      reportUri: `${url.origin}/api/${projectId}/security/?sentry_key=${url.username}`,
    };
  } catch {
    return undefined;
  }
}

/**
 * CSP für alle Seiten außer /studio. Wird als Report-Only ausgeliefert, bis
 * ein Projekt die gemeldeten Verstöße geprüft hat.
 * `'unsafe-inline'` bei Scripts ist nötig, solange statische Seiten ohne Nonce
 * gerendert werden (Next.js-Inline-Bootstrap).
 */
export function buildContentSecurityPolicy({
  isDev,
  sentryDsn,
}: {
  isDev: boolean;
  sentryDsn?: string;
}): string {
  const sentry = parseSentryDsn(sentryDsn);

  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    "script-src": [
      "'self'",
      "'unsafe-inline'",
      ...(isDev ? ["'unsafe-eval'"] : []),
      // Vercel Analytics lädt im Debug-/Dev-Modus von hier
      "https://va.vercel-scripts.com",
    ],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": [
      "'self'",
      "data:",
      "blob:",
      "https://cdn.sanity.io",
      "https://*.supabase.co",
    ],
    "font-src": ["'self'", "data:"],
    "connect-src": [
      "'self'",
      "https://*.supabase.co",
      "wss://*.supabase.co",
      "https://*.sanity.io",
      ...(sentry ? [sentry.origin] : []),
      ...(isDev ? ["ws:"] : []),
    ],
    "frame-ancestors": ["'self'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "object-src": ["'none'"],
    ...(sentry ? { "report-uri": [sentry.reportUri] } : {}),
  };

  return Object.entries(directives)
    .map(([name, values]) => `${name} ${values.join(" ")}`)
    .join("; ");
}
