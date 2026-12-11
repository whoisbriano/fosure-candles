import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <div className="space-y-3">
        <p className="text-sm font-medium tracking-wider text-muted-foreground uppercase">
          404
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Seite nicht gefunden
        </h1>
        <p className="mx-auto max-w-prose text-muted-foreground">
          Die angeforderte Seite existiert nicht oder wurde verschoben.
        </p>
      </div>

      <Button asChild size="lg">
        <Link href="/">Zur Startseite</Link>
      </Button>
    </main>
  );
}
