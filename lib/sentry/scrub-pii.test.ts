import type { ErrorEvent } from "@sentry/nextjs";
import { describe, expect, test } from "vitest";
import {
  scrubEvent,
  scrubPii,
  scrubSpan,
  type StreamedSpan,
} from "./scrub-pii";

describe("scrubPii", () => {
  test("ersetzt E-Mail-Adressen im Text", () => {
    expect(scrubPii("Login failed for jane.doe+test@example.co.uk")).toBe(
      "Login failed for [email]"
    );
  });

  test("redigiert sensible Query-Parameter in URLs", () => {
    expect(
      scrubPii(
        "https://app.test/auth/callback?code=abc123&next=%2Fdashboard&token=xyz&email=a%40b.de"
      )
    ).toBe(
      "https://app.test/auth/callback?code=[redacted]&next=%2Fdashboard&token=[redacted]&email=[redacted]"
    );
  });

  test("lässt harmlosen Text unverändert", () => {
    expect(scrubPii("TypeError: x is undefined")).toBe(
      "TypeError: x is undefined"
    );
  });
});

describe("scrubEvent", () => {
  test("bereinigt Message, Exceptions, Request-URL und Breadcrumbs", () => {
    const event = {
      type: undefined,
      message: "Mail an max@example.com fehlgeschlagen",
      exception: {
        values: [{ type: "Error", value: "User max@example.com not found" }],
      },
      request: {
        url: "https://app.test/reset?token=secret",
        query_string: "token=secret&page=2",
      },
      breadcrumbs: [
        {
          message: "fetch max@example.com",
          data: { url: "https://api.test/u?email=max%40example.com" },
        },
      ],
      user: { id: "user-123", email: "max@example.com", ip_address: "1.2.3.4" },
    } satisfies ErrorEvent;

    const result = scrubEvent(event);

    expect(result.message).toBe("Mail an [email] fehlgeschlagen");
    expect(result.exception?.values?.[0]?.value).toBe("User [email] not found");
    expect(result.request?.url).toBe("https://app.test/reset?token=[redacted]");
    expect(result.request?.query_string).toBe("token=[redacted]&page=2");
    expect(result.breadcrumbs?.[0]?.message).toBe("fetch [email]");
    expect(result.breadcrumbs?.[0]?.data?.url).toBe(
      "https://api.test/u?email=[redacted]"
    );
    expect(result.user).toEqual({ id: "user-123" });
  });
});

describe("scrubSpan", () => {
  test("bereinigt Span-Namen und String-Attribute (roh und als Objekt)", () => {
    const span: StreamedSpan = {
      trace_id: "t",
      span_id: "s",
      name: "GET /callback?code=abc&next=%2F",
      start_timestamp: 0,
      status: "error",
      is_segment: true,
      attributes: {
        "http.target": "/callback?code=abc&next=%2F",
        "sentry.status.message": {
          value: "Lookup failed for max@example.com",
        },
        "http.status_code": 500,
      },
    };

    const result = scrubSpan(span);

    expect(result.name).toBe("GET /callback?code=[redacted]&next=%2F");
    expect(result.attributes["http.target"]).toBe(
      "/callback?code=[redacted]&next=%2F"
    );
    expect(result.attributes["sentry.status.message"]).toEqual({
      value: "Lookup failed for [email]",
    });
    expect(result.attributes["http.status_code"]).toBe(500);
  });
});
