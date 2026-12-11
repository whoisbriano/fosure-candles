import Image from "next/image";

// Bewusst ohne Navigation: Die Landingpage soll auf den Kauf fokussieren und
// keine Absprünge in den Shop anbieten.
export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-center">
        <Image
          src="/logos/fosure-wordmark.svg"
          alt="Fosure Candles"
          width={160}
          height={40}
          priority
        />
      </div>
    </header>
  );
}
