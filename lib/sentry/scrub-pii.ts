import type * as Sentry from "@sentry/nextjs";
import type { ErrorEvent } from "@sentry/nextjs";

// `StreamedSpanJSON` wird von @sentry/nextjs nicht re-exportiert.
export type StreamedSpan = Parameters<
  NonNullable<Parameters<typeof Sentry.init>[0]["beforeSendSpan"]>
>[0];

const EMAIL_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

// OAuth-/Magic-Link-Callbacks tragen Codes und Tokens in der URL.
const SENSITIVE_PARAM_PATTERN =
  /(^|[?&\s])((?:email|token|access_token|refresh_token|id_token|code|password|secret|api_?key|key|auth|session)=)[^&#\s]*/gi;

export function scrubPii(text: string): string {
  return text
    .replace(SENSITIVE_PARAM_PATTERN, "$1$2[redacted]")
    .replace(EMAIL_PATTERN, "[email]");
}

function scrubOptional(text: string | undefined): string | undefined {
  return text === undefined ? undefined : scrubPii(text);
}

/**
 * Letzte Verteidigungslinie vor dem Versand an Sentry: `dataCollection`
 * filtert strukturierte Felder, aber nicht PII in Freitext (Fehlermeldungen, URLs).
 */
export function scrubEvent<T extends ErrorEvent>(event: T): T {
  const { request, user } = event;

  return {
    ...event,
    message: scrubOptional(event.message),
    exception: event.exception && {
      ...event.exception,
      values: event.exception.values?.map((value) => ({
        ...value,
        value: scrubOptional(value.value),
      })),
    },
    request: request && {
      ...request,
      url: scrubOptional(request.url),
      query_string:
        typeof request.query_string === "string"
          ? scrubPii(request.query_string)
          : request.query_string,
    },
    breadcrumbs: event.breadcrumbs?.map((breadcrumb) => ({
      ...breadcrumb,
      message: scrubOptional(breadcrumb.message),
      data:
        breadcrumb.data && typeof breadcrumb.data.url === "string"
          ? { ...breadcrumb.data, url: scrubPii(breadcrumb.data.url) }
          : breadcrumb.data,
    })),
    user: user?.id === undefined ? undefined : { id: user.id },
  };
}

function scrubAttribute(value: unknown): unknown {
  if (typeof value === "string") return scrubPii(value);
  if (
    typeof value === "object" &&
    value !== null &&
    "value" in value &&
    typeof value.value === "string"
  ) {
    return { ...value, value: scrubPii(value.value) };
  }
  return value;
}

/**
 * Performance-Spans tragen die volle URL inkl. Query-String (z. B. `http.target`)
 * und Fehlermeldungen — `beforeSend` greift dort nicht.
 */
export function scrubSpan(span: StreamedSpan): StreamedSpan {
  return {
    ...span,
    name: scrubPii(span.name),
    attributes: Object.fromEntries(
      Object.entries(span.attributes).map(([key, value]) => [
        key,
        scrubAttribute(value),
      ])
    ),
  };
}
