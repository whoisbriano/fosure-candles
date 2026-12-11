import Image from "next/image";

// Weiße Plaketten unabhängig vom Theme: die Marken-Logos sind für hellen Grund
// gezeichnet und wären in einer dunklen Duftwelt unsichtbar.
// Auswahl der im Shop aktiven Zahlarten, für die wir Icons haben. Im Checkout
// stehen zusätzlich u. a. Google Pay, Maestro und Satispay zur Verfügung.
const PAYMENT_METHODS = [
  { file: "paypal", label: "PayPal" },
  { file: "apple-pay", label: "Apple Pay" },
  { file: "visa", label: "Visa" },
  { file: "mastercard", label: "Mastercard" },
  { file: "amex", label: "American Express" },
] as const;

export function PaymentIcons() {
  return (
    <ul
      className="flex flex-wrap items-center gap-2"
      aria-label="Zahlungsarten"
    >
      {PAYMENT_METHODS.map((method) => (
        <li
          key={method.file}
          className="flex h-6 w-10 items-center justify-center rounded-sm border border-black/10 bg-white px-1"
        >
          <Image
            src={`/images/payments/${method.file}.svg`}
            alt={method.label}
            width={48}
            height={32}
            className="h-3 w-auto object-contain"
          />
        </li>
      ))}
    </ul>
  );
}
