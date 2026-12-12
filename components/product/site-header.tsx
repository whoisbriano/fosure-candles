import Image from "next/image";

// Nur das Logo: Die Landingpage soll auf den Kauf fokussieren und keine
// Absprünge in den Shop anbieten. Versand steht in der Kaufbox,
// "Handgegossen in Deutschland" im Steckbrief (Desktop unter der Galerie).
export function SiteHeader() {
  return (
    <header>
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-center lg:h-20">
        <Image
          src="/logos/fosure-wordmark.svg"
          alt="Fosure Candles"
          width={144}
          height={36}
          priority
          className="h-8 w-auto sm:h-9 dark:invert"
        />
      </div>
    </header>
  );
}
