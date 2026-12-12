export type DeliveryDays = { min: number; max: number };

// Laut Shop: Lieferung in der Regel 1–3 Werktage nach Bestelleingang.
export const DELIVERY_DAYS: DeliveryDays = { min: 1, max: 3 };

// Laut Brian (11.12.2026) verschickt Fosure mit DHL. Im Shop steht das bisher
// nirgends, die Versandseite dort ist leer.
export const CARRIER = "DHL";
// Vektor-Logo aus Wikimedia Commons (DHL_Logo.svg, als Schriftlogo
// gemeinfrei, Markenrechte bei DHL), auf Rechteck und Schriftzug reduziert.
export const CARRIER_LOGO = {
  src: "/images/shipping/dhl.svg",
  width: 176,
  height: 39,
};

const WEEKDAY_LABELS = ["So.", "Mo.", "Di.", "Mi.", "Do.", "Fr.", "Sa."];
const MONTH_LABELS = [
  "Jan.",
  "Feb.",
  "März",
  "Apr.",
  "Mai",
  "Juni",
  "Juli",
  "Aug.",
  "Sept.",
  "Okt.",
  "Nov.",
  "Dez.",
];

// Kalendertage statt 24-h-Schritte, sonst verrutscht das Datum um die
// Zeitumstellung. Feiertage sind nicht berücksichtigt, deshalb heißt es in der
// Anzeige „voraussichtlich“.
function addWorkingDays(date: Date, days: number): Date {
  let current = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  let remaining = days;
  while (remaining > 0) {
    current = new Date(
      current.getFullYear(),
      current.getMonth(),
      current.getDate() + 1
    );
    const weekday = current.getDay();
    if (weekday !== 0 && weekday !== 6) remaining -= 1;
  }
  return current;
}

// Geschütztes Leerzeichen, damit „16. Dez.“ nie über zwei Zeilen umbricht.
function formatDay(date: Date, withMonth: boolean): string {
  const day = `${WEEKDAY_LABELS[date.getDay()]}, ${date.getDate()}.`;
  return withMonth ? `${day} ${MONTH_LABELS[date.getMonth()]}` : day;
}

export function formatDeliveryWindow(
  orderDate: Date,
  days: DeliveryDays = DELIVERY_DAYS
): string {
  const earliest = addWorkingDays(orderDate, days.min);
  const latest = addWorkingDays(orderDate, days.max);
  const sameMonth = earliest.getMonth() === latest.getMonth();
  return `${formatDay(earliest, !sameMonth)} – ${formatDay(latest, true)}`;
}
