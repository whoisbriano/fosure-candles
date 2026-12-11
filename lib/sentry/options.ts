import type * as Sentry from "@sentry/nextjs";
import { env } from "@/env";
import { scrubEvent, scrubSpan } from "./scrub-pii";

type SentryInitOptions = Parameters<typeof Sentry.init>[0];

const SENSITIVE_QUERY_PARAMS = [
  "email",
  "token",
  "access_token",
  "refresh_token",
  "id_token",
  "code",
  "password",
  "secret",
  "key",
  "api_key",
  "session",
  "auth",
];

/**
 * Gemeinsame Basis für Client-, Server- und Edge-Init.
 * Ohne DSN bleibt Sentry komplett aus — lokale Entwicklung braucht keinen Account.
 */
export const sharedSentryOptions = {
  dsn: env.NEXT_PUBLIC_SENTRY_DSN,
  enabled: Boolean(env.NEXT_PUBLIC_SENTRY_DSN),
  environment: env.NEXT_PUBLIC_VERCEL_ENV ?? "development",
  tracesSampleRate: env.NEXT_PUBLIC_VERCEL_ENV === "production" ? 0.1 : 1.0,

  // Sentry ≥ 11 sammelt ohne diese Angaben Cookies, Header, Bodies, User-Daten
  // und lokale Variablen. Wir schalten alles ab, was PII enthalten kann
  // (siehe .claude/rules/observability.md).
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: {
      request: { allow: ["content-type", "user-agent"] },
      response: { allow: ["content-type"] },
    },
    httpBodies: [],
    urlQueryParams: { deny: SENSITIVE_QUERY_PARAMS },
    databaseQueryData: false,
    queues: false,
    graphQL: { document: true, variables: false },
    genAI: { inputs: false, outputs: false },
    mcp: { inputs: false, outputs: false },
    stackFrameVariables: false,
  },

  beforeSend: (event) => scrubEvent(event),
  beforeSendSpan: (span) => scrubSpan(span),
} satisfies SentryInitOptions;
