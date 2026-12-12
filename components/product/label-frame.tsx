// Der Zierrahmen des Fosure-Etiketts. Bildfenster, Ornamente und Ecken stammen
// 1:1 aus der Druckvorlage (fc_label_60x70mm); Band, Ornamente und Linien sind
// gemeinsam auf 60 % verkleinert, damit der Rahmen neben dem Foto nicht wuchtig
// wirkt. Die Zeichnung liegt als eigene Datei vor: So wird sie gecacht und
// färbt sich trotzdem über `currentColor`.
//
// Das Bildfenster (innere Linie) sitzt 1/15 der Breite und 1/17 der Höhe
// innerhalb des Rahmens. Sein Bogen ist flacher als ein Halbkreis, siehe
// `--radius-label-arch` in app/globals.css.
export const LABEL_FRAME = {
  src: "/images/brand/label-frame.svg",
  symbolId: "frame",
  width: 600,
  height: 710,
} as const;

type LabelFrameProps = { className?: string };

export function LabelFrame({ className }: LabelFrameProps) {
  return (
    <svg
      viewBox={`0 0 ${LABEL_FRAME.width} ${LABEL_FRAME.height}`}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <use href={`${LABEL_FRAME.src}#${LABEL_FRAME.symbolId}`} />
    </svg>
  );
}
