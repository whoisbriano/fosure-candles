import Image from "next/image";
import type { ProductContent } from "@/lib/products/types";
import { ScentProfile } from "./scent-profile";

// Kopf → Herz → Basis stufen sich nach unten ab, wie die Schichten einer
// Duftpyramide.
const STEP_OFFSET = ["", "lg:mt-12", "lg:mt-24"];

export function ScentPyramid({ scent }: { scent: ProductContent["scent"] }) {
  return (
    <section
      id="duft"
      aria-labelledby="scent-title"
      className="scroll-mt-8 border-t border-border"
    >
      <div className="container mx-auto grid max-w-7xl gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs tracking-widest text-scent uppercase">
            Die Duftpyramide
          </p>
          <h2
            id="scent-title"
            className="mt-4 font-heading text-5xl leading-tight lg:text-6xl"
          >
            {scent.headline}
          </h2>
          <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">
            {scent.intro}
          </p>
          <div className="mt-8">
            <ScentProfile intensity={scent.intensity} traits={scent.traits} />
          </div>
        </div>

        <ol className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
          {scent.tiers.map((tier, index) => (
            <li
              key={tier.id}
              className={`flex gap-6 sm:block ${STEP_OFFSET[index] ?? ""}`}
            >
              <div className="w-28 shrink-0 self-start rounded-t-full border border-scent/40 p-1.5 sm:w-auto sm:p-2">
                <div className="relative aspect-4/5 overflow-hidden rounded-t-full bg-secondary">
                  <Image
                    src={tier.image.src}
                    alt={tier.image.alt}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 112px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="sm:mt-6">
                <p className="font-mono text-xs tracking-widest text-scent uppercase">
                  0{index + 1} · {tier.label}
                </p>
                <h3 className="mt-2 font-heading text-3xl leading-tight">
                  {tier.title}
                </h3>
                <p className="font-heading text-lg text-muted-foreground italic">
                  {tier.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tier.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {tier.notes.map((note) => (
                    <li
                      key={note}
                      className="rounded-full border border-border px-3 py-1 font-mono text-xs"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
