import Image from "next/image";
import { formatPriceShort } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/shipping";
import { SHOP_ORIGIN } from "@/lib/shopify/shop-origin";

// Die Rechtstexte liegen im Shop. Die Landingpage verlinkt sie, statt sie zu
// doppeln: Impressum und Datenschutz müssen von jeder Seite aus erreichbar
// sein. Bewusst keine Links zu Produkten oder Kategorien, die Seite soll auf
// den Kauf von Woodan führen.
const GROUPS = [
  {
    title: "Rechtliches",
    links: [
      { label: "Impressum", href: `${SHOP_ORIGIN}/pages/impressum` },
      { label: "Datenschutz", href: `${SHOP_ORIGIN}/policies/privacy-policy` },
      { label: "AGB", href: `${SHOP_ORIGIN}/pages/agb` },
      {
        label: "Widerrufsbelehrung",
        // Die Adresse ist im Shop mit "ie" geschrieben.
        href: `${SHOP_ORIGIN}/pages/wiederrufsbelehrung`,
      },
    ],
  },
  {
    title: "Service",
    links: [
      { label: "Versand", href: `${SHOP_ORIGIN}/pages/versand` },
      { label: "Kontakt", href: `${SHOP_ORIGIN}/pages/contact` },
    ],
  },
  {
    title: "Folge uns",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/fosurecandles/" },
      { label: "TikTok", href: "https://www.tiktok.com/@fosurecandles" },
    ],
  },
];

export function SiteFooter() {
  const freeShippingFrom = formatPriceShort({
    amount: FREE_SHIPPING_THRESHOLD,
    currencyCode: "EUR",
  });
  return (
    <footer className="border-t border-border">
      <div className="container mx-auto max-w-7xl py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {/* Die Logo-Datei hat links rund 12 px Leerraum. Der negative
                Rand rückt den Schriftzug bündig über den Text darunter. */}
            <Image
              src="/logos/fosure-wordmark.svg"
              alt="Fosure Candles"
              width={144}
              height={36}
              className="-ml-3 h-7 w-auto dark:invert"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Handgegossene Duftkerzen aus Deutschland.
            </p>
          </div>
          <nav
            aria-label="Fußzeile"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:col-start-7"
          >
            {GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                  {group.title}
                </h2>
                <ul className="mt-3 space-y-1 text-sm">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block py-1 underline-offset-4 hover:underline"
                      >
                        {link.label}
                        <span className="sr-only"> (öffnet in neuem Tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:justify-between sm:gap-8">
          <p>© {new Date().getFullYear()} Fosure Candles</p>
          <p>
            Alle Preise inkl. MwSt., zzgl. Versandkosten. Ab {freeShippingFrom}{" "}
            versandkostenfrei innerhalb Deutschlands.
          </p>
        </div>
      </div>
    </footer>
  );
}
