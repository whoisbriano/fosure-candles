import { describe, expect, test } from "vitest";
import { buildContentSecurityPolicy, securityHeaders } from "./headers";

function directive(csp: string, name: string) {
  return csp.split("; ").find((part) => part.startsWith(`${name} `));
}

describe("securityHeaders", () => {
  test("setzt die Basis-Header", () => {
    const headers = Object.fromEntries(
      securityHeaders.map(({ key, value }) => [key, value])
    );

    expect(headers["Strict-Transport-Security"]).toBe(
      "max-age=63072000; includeSubDomains"
    );
    expect(headers["X-Content-Type-Options"]).toBe("nosniff");
    expect(headers["X-Frame-Options"]).toBe("SAMEORIGIN");
    expect(headers["Referrer-Policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["Permissions-Policy"]).toContain("camera=()");
  });
});

describe("buildContentSecurityPolicy", () => {
  test("restriktive Defaults", () => {
    const csp = buildContentSecurityPolicy({ isDev: false });

    expect(directive(csp, "default-src")).toBe("default-src 'self'");
    expect(directive(csp, "object-src")).toBe("object-src 'none'");
    expect(directive(csp, "frame-ancestors")).toBe("frame-ancestors 'self'");
    expect(directive(csp, "script-src")).not.toContain("'unsafe-eval'");
    expect(directive(csp, "report-uri")).toBeUndefined();
  });

  test("erlaubt in Dev 'unsafe-eval' (React Refresh)", () => {
    const csp = buildContentSecurityPolicy({ isDev: true });

    expect(directive(csp, "script-src")).toContain("'unsafe-eval'");
  });

  test("leitet Sentry-Ingest und Report-URI aus der DSN ab", () => {
    const csp = buildContentSecurityPolicy({
      isDev: false,
      sentryDsn: "https://abc123@o42.ingest.de.sentry.io/4507",
    });

    expect(directive(csp, "connect-src")).toContain(
      "https://o42.ingest.de.sentry.io"
    );
    expect(directive(csp, "report-uri")).toBe(
      "report-uri https://o42.ingest.de.sentry.io/api/4507/security/?sentry_key=abc123"
    );
  });

  test("ignoriert eine ungültige DSN", () => {
    const csp = buildContentSecurityPolicy({
      isDev: false,
      sentryDsn: "not-a-url",
    });

    expect(directive(csp, "report-uri")).toBeUndefined();
  });
});
