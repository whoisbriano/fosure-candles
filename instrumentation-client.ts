import * as Sentry from "@sentry/nextjs";
import { sharedSentryOptions } from "@/lib/sentry/options";

Sentry.init({
  ...sharedSentryOptions,
  // Session Replay bewusst nicht aktiviert: zeichnet Bildschirminhalte auf und
  // braucht Cookie-Consent + Masking-Konzept. Bei Bedarf pro Projekt ergänzen.
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
