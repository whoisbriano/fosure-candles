import Image from "next/image";
import type { CSSProperties } from "react";
import type {
  PlateBox,
  ProductContent,
  ScentTrait,
} from "@/lib/products/types";
import { cn } from "@/lib/utils";
import { NotePills } from "./note-pills";
import { RevealOnView } from "./reveal-on-view";

// Ein Wort je Stufe trägt den Wert, die Fläche zeigt ihn nur. So muss niemand
// Ringe zählen, und die Aussage hängt nicht an der Grafik.
const LEVEL_WORDS = ["zart", "dezent", "spürbar", "deutlich", "prägend"];
const LEVELS = 5;

// Das Rad im Maß des Fotos (1000 × 1000, Aufbau siehe ScentPlate). Stufe 0
// liegt knapp außerhalb des Kerzenglases, Stufe 5 knapp vor den Zutaten.
const CENTER = 500;
const HUB = 108;
const RING = 276;
// Auf dieser Höhe sitzen die seitlichen Beschriftungen: Mitte der Zutaten.
const AXIS = 385;

type Point = { x: number; y: number };
type Side = "top" | "right" | "left";

function onAxis(index: number, count: number, radius: number): Point {
  const angle = (index / count) * 2 * Math.PI;
  return {
    x: CENTER + radius * Math.sin(angle),
    y: CENTER - radius * Math.cos(angle),
  };
}

const levelRadius = (level: number) => HUB + ((RING - HUB) * level) / LEVELS;

// Die Beschriftung steht auf der Seite, zu der die Achse zeigt. Die erste
// Achse zeigt nach oben.
function sideOf(index: number, count: number): Side {
  if (index === 0) return "top";
  return onAxis(index, count, 1).x > CENTER ? "right" : "left";
}

// Die Tafel am Laptop: 16:9, das quadratische Foto unten mittig, links und
// rechts je eine Spalte für die Beschriftung, darüber Platz für die obere.
// Einheiten wie im SVG darüber (1600 × 900).
const BOARD = {
  width: 1600,
  height: 900,
  stage: 750,
  left: 425,
  top: 150,
  columnLeft: 350,
  columnRight: 1250,
};

const toBoard = (point: Point): Point => ({
  x: BOARD.left + (point.x * BOARD.stage) / 1000,
  y: BOARD.top + (point.y * BOARD.stage) / 1000,
});

const percent = (value: number, total: number) =>
  `${((value / total) * 100).toFixed(3)}%`;

// Beschriftungslinie und Ankerpunkt der Schrift auf der Tafel. Die Linie
// beginnt mit etwas Abstand an der Außenkante der Zutat.
function calloutLayout(side: Side, box: PlateBox, axisY: number) {
  const [left, top, right] = box;
  const gap = 14;
  if (side === "top") {
    const start = toBoard({ x: CENTER, y: top - gap });
    const end = { x: start.x, y: start.y - 34 };
    return { start, end, anchor: { x: end.x, y: end.y - 14 } };
  }
  const direction = side === "right" ? 1 : -1;
  const edge = side === "right" ? right : left;
  const start = toBoard({ x: edge + direction * gap, y: axisY });
  const column = side === "right" ? BOARD.columnRight : BOARD.columnLeft;
  return {
    start,
    end: { x: column - direction * 18, y: start.y },
    anchor: { x: column, y: start.y },
  };
}

// Das Entfalten beim Hineinscrollen (siehe RevealOnView): Linien blenden ein,
// die Fläche wächst aus der Kerze heraus. Zeigt die Leserichtung: von der
// Kerze nach außen zu den Zutaten.
const FADE =
  "transition-opacity duration-500 ease-out group-data-[reveal=armed]/plate:opacity-0";
const BLOOM =
  "origin-center transition delay-150 duration-500 ease-out group-data-[reveal=armed]/plate:scale-50 group-data-[reveal=armed]/plate:opacity-0";

// Das Duftprofil als Dufttafel (Brians Wahl, 12.12.2026): Kerze in der Mitte,
// die Zutaten als Foto im Kreis darum, das Duftrad darüber gezeichnet. Je
// weiter die Fläche zu einer Zutat reicht, desto stärker prägt sie den Duft.
// Am Laptop führen feine Linien zur Beschriftung, am Handy stehen die Facetten
// als Liste darunter. Es ist dieselbe Liste: einmal im Fluss, einmal auf der
// Tafel platziert. Gezeichnet für fünf Facetten.
export function ScentProfile({ scent }: { scent: ProductContent["scent"] }) {
  const { traits, plate } = scent;
  const count = traits.length;
  const facets = traits.flatMap((trait, index) => {
    const box = plate.ingredients[index];
    if (!box) return [];
    const side = sideOf(index, count);
    return [
      {
        trait,
        index,
        box,
        side,
        vertex: onAxis(index, count, levelRadius(trait.level)),
        layout: calloutLayout(side, box, onAxis(index, count, AXIS).y),
      },
    ];
  });

  return (
    <section
      id="duftprofil"
      aria-labelledby="scent-profile-title"
      className="scroll-mt-8 overflow-x-clip"
    >
      <div className="container mx-auto max-w-7xl py-16 lg:py-24">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-widest text-scent uppercase">
            Das Duftprofil
          </p>
          <h2
            id="scent-profile-title"
            className="mt-4 font-heading text-5xl leading-tight text-balance lg:text-6xl"
          >
            Fünf Facetten, ein Duft
          </h2>
          <p className="mx-auto mt-4 max-w-prose leading-relaxed text-pretty text-muted-foreground">
            Je weiter die Fläche zu einer Zutat reicht, desto stärker prägt sie
            den Duft.
          </p>
        </header>

        <RevealOnView className="group/plate relative mt-14 lg:aspect-video">
          {/* Lage und Größe des Fotos auf der Tafel folgen aus BOARD, deshalb
              als Variablen statt als feste Klassen. Am Handy reicht das Foto
              bis an den Bildschirmrand. */}
          <div
            style={
              {
                "--stage-top": percent(BOARD.top, BOARD.height),
                "--stage-left": percent(BOARD.left, BOARD.width),
                "--stage-width": percent(BOARD.stage, BOARD.width),
              } as CSSProperties
            }
            className="relative -mx-6 aspect-square sm:mx-auto sm:max-w-lg lg:absolute lg:top-(--stage-top) lg:left-(--stage-left) lg:mx-0 lg:w-(--stage-width) lg:max-w-none"
          >
            {/* Multipliziert geht der weiße Grund des Fotos in der Seitenfarbe
                auf, das Bild hat keine sichtbare Kante. */}
            <Image
              src={plate.image.src}
              alt={plate.image.alt}
              fill
              sizes="(min-width: 1280px) 578px, (min-width: 1024px) 47vw, (min-width: 640px) 512px, 100vw"
              className="object-contain mix-blend-multiply"
            />
            <PlateFill traits={traits} />
            <PlateLines traits={traits} />
            {/* Am Handy steht der Name direkt an der Zutat; die Liste darunter
                trägt Stufe und Noten. Für Screenreader zählt nur die Liste. */}
            {facets.map(({ trait, box, index }) => {
              const above = onAxis(index, count, 1).y <= CENTER;
              const [left, top, right, bottom] = box;
              return (
                <span
                  key={trait.label}
                  aria-hidden
                  style={
                    {
                      "--x": percent((left + right) / 2, 1000),
                      "--y": percent(above ? top - 14 : bottom + 22, 1000),
                    } as CSSProperties
                  }
                  className={cn(
                    "absolute top-(--y) left-(--x) -translate-x-1/2 rounded-full bg-background/85 px-2 py-0.5 text-xs font-medium whitespace-nowrap lg:hidden",
                    above && "-translate-y-full"
                  )}
                >
                  {trait.label}
                </span>
              );
            })}
          </div>

          <ol className="mt-8 divide-y divide-border border-y border-border sm:mx-auto sm:max-w-lg lg:mt-0 lg:max-w-none lg:divide-y-0 lg:border-0">
            {facets.map(({ trait, index, box, side, vertex, layout }) => {
              const delay = { transitionDelay: `${250 + index * 70}ms` };
              const hub = toBoard(onAxis(index, count, HUB));
              const rim = toBoard(onAxis(index, count, RING));
              const point = toBoard(vertex);
              const [left, top, right, bottom] = box;
              const boxStart = toBoard({ x: left - 20, y: top - 20 });
              const boxEnd = toBoard({ x: right + 20, y: bottom + 20 });
              return (
                <li key={trait.label} className="group/facet py-4 lg:py-0">
                  <div
                    style={
                      {
                        "--x": percent(layout.anchor.x, BOARD.width),
                        "--y": percent(layout.anchor.y, BOARD.height),
                      } as CSSProperties
                    }
                    className={cn(
                      "lg:absolute lg:top-(--y) lg:left-(--x) lg:w-52 xl:w-64",
                      // Die Linie trifft die Mitte der Überschrift (Zeilenhöhe 2rem).
                      side === "right" && "lg:-translate-y-4",
                      side === "left" &&
                        "lg:-translate-x-full lg:-translate-y-4 lg:text-right",
                      side === "top" &&
                        "lg:-translate-x-1/2 lg:-translate-y-full lg:text-center"
                    )}
                  >
                    <div
                      style={delay}
                      className="lg:transition lg:duration-500 lg:ease-out lg:group-data-[reveal=armed]/plate:translate-y-3 lg:group-data-[reveal=armed]/plate:opacity-0"
                    >
                      <div className="flex items-baseline justify-between gap-4 lg:block">
                        <h3 className="font-heading text-2xl leading-8 transition-colors duration-200 lg:group-hover/facet:text-scent xl:text-3xl xl:leading-8">
                          {trait.label}
                        </h3>
                        <p className="text-sm">
                          <span className="font-medium text-scent">
                            {LEVEL_WORDS[trait.level - 1]}
                          </span>
                          <span className="text-muted-foreground">
                            {" "}
                            · {trait.level} von {LEVELS}
                          </span>
                        </p>
                      </div>
                      {/* Dieselben Marken wie in der Duftpyramide, zur
                          Tafel hin ausgerichtet wie die Schrift darüber. */}
                      <NotePills
                        notes={trait.notes}
                        className={cn(
                          "mt-2",
                          side === "left" && "lg:justify-end",
                          side === "top" && "lg:justify-center"
                        )}
                      />
                    </div>
                  </div>
                  {/* Nur am Laptop: Linie von der Zutat zur Schrift. Wer mit
                      der Maus über Schrift oder Zutat fährt, sieht Achse und
                      Messpunkt dieser Facette hervorgehoben. */}
                  <svg
                    viewBox={`0 0 ${BOARD.width} ${BOARD.height}`}
                    aria-hidden
                    focusable="false"
                    fill="none"
                    className="pointer-events-none absolute inset-0 hidden size-full lg:block"
                  >
                    <g style={delay} className={FADE}>
                      <line
                        x1={layout.start.x}
                        y1={layout.start.y}
                        x2={layout.end.x}
                        y2={layout.end.y}
                        strokeWidth={1}
                        vectorEffect="non-scaling-stroke"
                        className="stroke-scent/45 transition-[stroke] duration-200 group-hover/facet:stroke-scent"
                      />
                      <circle
                        cx={layout.start.x}
                        cy={layout.start.y}
                        r={4}
                        className="fill-scent"
                      />
                    </g>
                    <g className="opacity-0 transition-opacity duration-200 group-hover/facet:opacity-100">
                      <line
                        x1={hub.x}
                        y1={hub.y}
                        x2={rim.x}
                        y2={rim.y}
                        strokeWidth={1.5}
                        vectorEffect="non-scaling-stroke"
                        className="stroke-scent"
                      />
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r={13}
                        strokeWidth={1.5}
                        vectorEffect="non-scaling-stroke"
                        className="stroke-scent"
                      />
                    </g>
                    <rect
                      x={boxStart.x}
                      y={boxStart.y}
                      width={boxEnd.x - boxStart.x}
                      height={boxEnd.y - boxStart.y}
                      className="[pointer-events:all]"
                    />
                  </svg>
                </li>
              );
            })}
          </ol>
        </RevealOnView>

        <dl className="mt-10 text-center lg:mt-8">
          <dt className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Intensität
          </dt>
          <dd className="mt-1 font-heading text-3xl text-scent">
            {scent.intensity}
          </dd>
        </dl>
      </div>
    </section>
  );
}

// Die Fläche des Rads als getönte Folie über dem Foto: multipliziert, damit
// Papier, Schatten und Kerzenschein durchscheinen. Die Kerze selbst bleibt
// ausgespart. Der Schatten fällt wie im Foto nach rechts unten.
function PlateFill({ traits }: { traits: ScentTrait[] }) {
  const outline = traits
    .map((trait, index) => {
      const point = onAxis(index, traits.length, levelRadius(trait.level));
      return `${index === 0 ? "M" : "L"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
    })
    .join("");
  const hole = `M${CENTER + HUB} ${CENTER}A${HUB} ${HUB} 0 1 0 ${CENTER - HUB} ${CENTER}A${HUB} ${HUB} 0 1 0 ${CENTER + HUB} ${CENTER}Z`;
  return (
    <svg
      viewBox="0 0 1000 1000"
      aria-hidden
      focusable="false"
      className={cn(
        "pointer-events-none absolute inset-0 size-full text-scent mix-blend-multiply drop-shadow-lg",
        BLOOM
      )}
    >
      <defs>
        {/* currentColor statt der Farbvariable: Die würde in einem Verlauf
            auf die Standard-Duftfarbe zurückfallen, nicht auf die der Seite. */}
        <radialGradient
          id="scent-plate-fill"
          gradientUnits="userSpaceOnUse"
          cx={CENTER}
          cy={CENTER}
          r={RING}
        >
          <stop
            offset={HUB / RING}
            stopColor="currentColor"
            stopOpacity={0.14}
          />
          <stop offset={1} stopColor="currentColor" stopOpacity={0.42} />
        </radialGradient>
      </defs>
      <path
        d={`${outline}Z${hole}`}
        fillRule="evenodd"
        fill="url(#scent-plate-fill)"
      />
    </svg>
  );
}

// Ringe, Zifferblatt, Achsen und die Umrisslinie mit ihren Messpunkten.
// Haarlinien bleiben auf jeder Größe 1 px stark.
function PlateLines({ traits }: { traits: ScentTrait[] }) {
  const count = traits.length;
  const vertices = traits.map((trait, index) =>
    onAxis(index, count, levelRadius(trait.level))
  );
  // 60 Striche wie auf einem Zifferblatt: 72° sind zwölf Striche, jede Achse
  // trifft also genau einen.
  const dialRadius = RING + 9;
  const step = (2 * Math.PI * dialRadius) / 60;
  const dash = step * 0.085;
  return (
    <svg
      viewBox="0 0 1000 1000"
      aria-hidden
      focusable="false"
      fill="none"
      className="pointer-events-none absolute inset-0 size-full"
    >
      <g className={FADE}>
        {Array.from({ length: LEVELS - 1 }, (_, index) => (
          <circle
            key={index}
            cx={CENTER}
            cy={CENTER}
            r={levelRadius(index + 1)}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            className="stroke-scent/20"
          />
        ))}
        <circle
          cx={CENTER}
          cy={CENTER}
          r={HUB}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          className="stroke-scent/35"
        />
        <circle
          cx={CENTER}
          cy={CENTER}
          r={RING}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          className="stroke-scent/50"
        />
        <circle
          cx={CENTER}
          cy={CENTER}
          r={dialRadius}
          strokeWidth={8}
          strokeDasharray={`${dash.toFixed(3)} ${(step - dash).toFixed(3)}`}
          strokeDashoffset={(dash / 2).toFixed(3)}
          className="stroke-scent/40"
        />
        {traits.map((trait, index) => {
          const from = onAxis(index, count, HUB);
          const to = onAxis(index, count, RING + 18);
          return (
            <line
              key={trait.label}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              className="stroke-scent/35"
            />
          );
        })}
      </g>
      <g className={BLOOM}>
        <polygon
          points={vertices
            .map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`)
            .join(" ")}
          strokeWidth={1.75}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="stroke-scent"
        />
        {vertices.map((point, index) => (
          <circle
            key={traits[index]?.label ?? index}
            cx={point.x}
            cy={point.y}
            r={9}
            strokeWidth={1.75}
            vectorEffect="non-scaling-stroke"
            className="fill-background stroke-scent"
          />
        ))}
      </g>
    </svg>
  );
}
