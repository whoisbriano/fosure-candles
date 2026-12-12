import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Onest } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@/app/globals.css";

// Serife wie auf dem Kerzen-Etikett ("Fragrance: Woodan").
const fontHeading = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-family-heading",
  display: "swap",
});

const fontSans = Onest({
  subsets: ["latin"],
  variable: "--font-family-sans",
  display: "swap",
});

// Nur noch für die Fehler-ID auf den Fehlerseiten. Ohne Vorladen kostet die
// Schrift auf den Landingpages keine Anfrage.
const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-family-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "Fosure Candles",
    template: "%s | Fosure Candles",
  },
  description:
    "Landingpages für Fosure Candles, ein junges Dufthaus aus Deutschland mit handgefertigten Duftkerzen in minimalistischem Design.",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${fontHeading.variable} ${fontSans.variable} ${fontMono.variable} font-sans`}
      >
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
