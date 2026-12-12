import type { PurchaseData } from "@/lib/shopify/purchase-data";

export type ProductVideo = { mp4: string; webm?: string };

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  // Stummer Loop, der über dem Bild läuft (z. B. eine flackernde Flamme). Das
  // Bild bleibt Poster und Fallback und muss denselben Ausschnitt zeigen.
  video?: ProductVideo;
  // "close": in der Galerie enger zuschneiden (Zoom von unten), wenn über
  // dem Motiv zu viel leere Fläche steht. Vorschaubild bleibt unbeschnitten.
  framing?: "close";
};

export type ProductFact = { label: string; value: string };

// Symbol für die Kurzfassung der Duftpyramide in der Kaufbox. Als Name statt
// als Icon-Komponente, damit die Produktdaten frei von UI-Code bleiben.
export type ScentIcon = "citrus" | "flower" | "wood";

export type ScentTier = {
  id: "kopf" | "herz" | "basis";
  icon: ScentIcon;
  label: string;
  role: string;
  title: string;
  notes: string[];
  description: string;
  image: ProductImage;
};

// Eine Facette des Duftprofils: wie stark sie ist und welche Noten der
// Duftpyramide sie tragen.
export type ScentTrait = {
  label: string;
  level: 1 | 2 | 3 | 4 | 5;
  notes: string[];
};

// Umriss einer Zutatengruppe im Foto der Dufttafel, in Tausendsteln der
// Bildkante.
export type PlateBox = [
  left: number,
  top: number,
  right: number,
  bottom: number,
];

// Foto zur Dufttafel. Die Zeichnung darüber verlässt sich auf diesen Aufbau:
// quadratisch, Grund reines Weiß, die Kerze von oben exakt in der Mitte
// (Glasradius höchstens 100 ‰), die Zutaten im Kreis darum ab Radius 300 ‰.
// Je Facette eine Gruppe, in der Reihenfolge von `traits`: die erste oben,
// dann im Uhrzeigersinn.
export type ScentPlate = { image: ProductImage; ingredients: PlateBox[] };

// Ein Angebot in der Kaufbox, z. B. „2 Kerzen". Alle Angebote einer Seite
// beziehen sich auf die Kerze dieser Seite.
export type ProductOfferPlan = {
  id: string;
  title: string;
  size: string;
  // Kurzer Zusatz unter dem Titel. Angebote mit Rabatt oder Gratis-Versand
  // zeigen an dieser Stelle stattdessen diese Vorteile.
  hint?: string;
  image: ProductImage;
  quantity: number;
  // Fester Preis fürs ganze Angebot. Ohne Angabe: Menge × aktueller Einzelpreis.
  // Shopify muss denselben Preis berechnen (Rabatt im Shop), sonst weicht der
  // Checkout von der Seite ab.
  price?: number;
  // false: Diesen Artikel gibt es im Shop noch nicht. Das Angebot wird gezeigt,
  // lässt sich aber nicht bestellen (dann ist `price` Pflicht).
  inShop: boolean;
};

export type ProductContent = {
  handle: string;
  name: string;
  claim: string;
  story: string;
  facts: ProductFact[];
  scent: {
    headline: string;
    intro: string;
    tiers: ScentTier[];
    intensity: string;
    traits: ScentTrait[];
    plate: ScentPlate;
  };
  rating: { average: number; count: number };
  images: ProductImage[];
  // Greift, wenn Shopify nicht erreichbar oder kein Token gesetzt ist.
  fallbackPurchase: PurchaseData;
  offers: ProductOfferPlan[];
  // Welches Angebot beim Laden ausgewählt ist.
  defaultOfferId: string;
  seo: { title: string; description: string; image: ProductImage };
};
