import Image from "next/image";

// Bewusst ohne Navigation: Die Landingpage soll auf den Kauf fokussieren und
// keine Absprünge in den Shop anbieten. Die zwei Versprechen stehen hell in
// der Logo-Zeile statt in einem eigenen dunklen Balken. "Vegan" fehlt hier,
// weil es schon in den Vorteilen unter dem Bestell-Button steht.
export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 text-xs text-muted-foreground sm:text-sm lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
        <p className="hidden lg:block">Handgegossen in Deutschland</p>
        <Image
          src="/logos/fosure-wordmark.svg"
          alt="Fosure Candles"
          width={144}
          height={36}
          priority
          className="h-7 w-auto sm:h-9 dark:invert"
        />
        <p className="text-right">
          <span className="sm:hidden">Gratis-Versand ab 50&nbsp;€ (DE)</span>
          <span className="hidden sm:inline">
            Kostenloser Versand ab 50&nbsp;€ (DE)
          </span>
        </p>
      </div>
    </header>
  );
}
