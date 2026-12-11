import Link from "next/link";
import { ArrowRight, FileText, Sparkles, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <section className="container mx-auto max-w-5xl py-24">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="size-3.5" aria-hidden />
            Adicts Tech Template 2026
          </span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Claude-Code-First
            <br />
            Next.js + Supabase + Sanity Template
          </h1>
          <p className="max-w-prose text-lg leading-relaxed text-muted-foreground">
            Production-ready Basis für Web-Apps und Landingpages auf dem
            Vercel-Ökosystem. Mit vollständiger `.claude/`-Wissensbasis für
            Agents, Commands, Rules und Skills.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="https://github.com/adicts/Adicts-Tech-Template-2026">
                Repo öffnen
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              {/* Kein Prefetch: würde für jeden Besucher Sanitys bridge.js von
                  core.sanity-cdn.com laden (Drittanbieter-Request ohne Consent). */}
              <Link href="/studio" prefetch={false}>
                Sanity Studio
                <FileText className="size-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={<Sparkles className="size-5" aria-hidden />}
            title="Claude + Codex ready"
            body="Umfangreiche .claude/ und .codex/ Struktur mit Agents, Commands, Skills und Rules."
          />
          <FeatureCard
            icon={<ShieldCheck className="size-5" aria-hidden />}
            title="Security baseline"
            body="Supabase RLS, t3-env, Zod-Boundaries, Rate-Limit-Patterns — eingebaut, nicht Add-on."
          />
          <FeatureCard
            icon={<FileText className="size-5" aria-hidden />}
            title="Content via Sanity"
            body="Eingebettetes Sanity Studio unter /studio. Typed queries via next-sanity."
          />
        </div>

        <footer className="mt-24 border-t pt-8 text-sm text-muted-foreground">
          <p>Copyright © 2026 Adicts. All rights reserved.</p>
        </footer>
      </section>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <article className="flex flex-col gap-3 rounded-lg border bg-card p-6 text-card-foreground">
      <div className="flex size-10 items-center justify-center rounded-md bg-muted">
        {icon}
      </div>
      <h2 className="text-base font-semibold">{title}</h2>
      <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
    </article>
  );
}
