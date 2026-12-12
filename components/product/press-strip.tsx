import Image from "next/image";

// Dieselben Erwähnungen wie im Shop unter „Bekannt aus“.
const PRESS = [
  { file: "gq", name: "GQ", width: 320, height: 320, size: "h-12" },
  {
    file: "the-night-market",
    name: "The Night Market",
    width: 400,
    height: 348,
    size: "h-14",
  },
  {
    file: "giessener-allgemeine",
    name: "Gießener Allgemeine",
    width: 560,
    height: 85,
    size: "h-5",
  },
  // Aus den Shop-Logos (JPG auf Weiß) freigestellt
  { file: "mbcy", name: "MBCY", width: 560, height: 130, size: "h-5" },
  {
    file: "very-special",
    name: "Very Special",
    width: 400,
    height: 302,
    size: "h-10",
  },
  { file: "solebox", name: "solebox", width: 560, height: 130, size: "h-5" },
] as const;

export function PressStrip() {
  return (
    // Volle Breite, ohne eigene Linien: Die Linien zwischen den Sektionen
    // zieht die Seite, und sie sollen bis zum Bildschirmrand laufen.
    <div>
      <div className="container mx-auto flex max-w-7xl flex-col items-center gap-6 py-10 sm:flex-row sm:justify-center sm:gap-12">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Bekannt aus
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 sm:gap-x-12">
          {PRESS.map((entry) => (
            <li key={entry.file}>
              <Image
                src={`/logos/press/${entry.file}.png`}
                alt={entry.name}
                width={entry.width}
                height={entry.height}
                className={`${entry.size} w-auto opacity-80 dark:invert`}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
