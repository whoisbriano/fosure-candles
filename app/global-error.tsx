"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import "@/app/globals.css";

// Greift nur, wenn das Root-Layout selbst crasht — ersetzt dann die ganze Seite.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="de">
      <body className="font-sans">
        <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-16 text-center">
          <div className="space-y-3">
            <p className="text-sm font-medium tracking-wider text-destructive uppercase">
              Fehler
            </p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Etwas ist schiefgelaufen
            </h1>
            <p className="mx-auto max-w-prose text-muted-foreground">
              Die Seite konnte nicht geladen werden. Bitte versuche es erneut.
            </p>
            {error.digest ? (
              <p className="text-xs text-muted-foreground">
                Fehler-ID: <code className="font-mono">{error.digest}</code>
              </p>
            ) : null}
          </div>

          <Button onClick={reset} size="lg">
            Erneut versuchen
          </Button>
        </main>
      </body>
    </html>
  );
}
