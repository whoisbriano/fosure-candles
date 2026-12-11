import Image from "next/image";

// Bewusst ohne Navigation: Die Landingpage soll auf den Kauf fokussieren und
// keine Absprünge in den Shop anbieten.
export function SiteHeader() {
  return (
    <header>
      <div className="container mx-auto flex h-14 max-w-7xl items-center justify-center">
        <Image
          src="/logos/fosure-wordmark.svg"
          alt="Fosure Candles"
          width={144}
          height={36}
          priority
          className="dark:invert"
        />
      </div>
    </header>
  );
}
