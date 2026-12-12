import Image from "next/image";

// Dieselben Zahlarten und Icons wie im Footer des Shops (Shopify-Zahlarten-
// Icons, 38 × 24, mit eigenem Rahmen). Ändert der Shop seine Zahlarten, hier
// mitziehen: Die Icons stammen aus dem Footer von fosurecandles.com. Klarna
// fehlt dort, der Shop bietet es aber an (Laufband "zahle später mit
// Klarna"); das Icon stammt aus derselben Quelle wie Shopifys Footer-Icons
// (activemerchant/payment_icons).
export const PAYMENT_METHODS = [
  { file: "paypal", label: "PayPal" },
  { file: "klarna", label: "Klarna" },
  { file: "apple-pay", label: "Apple Pay" },
  { file: "google-pay", label: "Google Pay" },
  { file: "visa", label: "Visa" },
  { file: "mastercard", label: "Mastercard" },
  { file: "maestro", label: "Maestro" },
  { file: "amex", label: "American Express" },
  { file: "satispay", label: "Satispay" },
] as const;

export function PaymentIcons() {
  return (
    // Am Handy etwas kleiner, damit alle neun auch bei 360 px in eine Zeile
    // passen.
    <ul
      className="flex flex-wrap items-center justify-center gap-1.5"
      aria-label="Zahlungsarten"
    >
      {PAYMENT_METHODS.map((method) => (
        <li key={method.file}>
          <Image
            src={`/images/payments/${method.file}.svg`}
            alt={method.label}
            width={38}
            height={24}
            className="h-4.5 w-auto sm:h-6"
          />
        </li>
      ))}
    </ul>
  );
}
