import type { ProductContent } from "./types";

export const woodan: ProductContent = {
  handle: "woodan",
  name: "Woodan",
  eyebrow: "Duftkerze · 220 g",
  claim: "Aromatisch. Kräftig. Rauchig.",
  description:
    "Süßer Tabak trifft auf edle Gewürze und einen Hauch von Cognac. Für Abende, die ein bisschen länger dauern dürfen.",
  scentNotes: [
    { label: "Kopf", notes: "Zitrone, Limette, Minze, Cognac" },
    { label: "Herz", notes: "Jasmin, Irisholz, Nelke, Vetiver" },
    { label: "Basis", notes: "Eiche, Weihrauch, Tabak, Moschus" },
  ],
  // Stand Junip (Shopify-Metafeld junip.rating_*), 11.12.2026
  rating: { average: 5, count: 3 },
  images: [
    {
      src: "https://cdn.shopify.com/s/files/1/0473/2616/7207/files/Fosure_Candles_Woodan_Duftkerze_Produktfoto.jpg?v=1748281840",
      alt: "Woodan Duftkerze im Klarglas mit weißem Bogen-Etikett",
      width: 2048,
      height: 2048,
    },
    {
      src: "https://cdn.shopify.com/s/files/1/0473/2616/7207/files/Fosure_Candles_Woodan_Duftkerze_brennend_auf_USM_Haller_TV_Board.jpg?v=1748281867",
      alt: "Brennende Woodan Duftkerze auf einem Mondrian-Bildband auf einem Sideboard",
      width: 2414,
      height: 2414,
    },
  ],
  fallbackPurchase: {
    variantId: "gid://shopify/ProductVariant/40623940567207",
    availableForSale: true,
    price: { amount: 30, currencyCode: "EUR" },
  },
  seo: {
    title: "Woodan Duftkerze",
    description:
      "Duftkerze mit Tabak, Cognac & Eichenholz. Handgegossen in Deutschland, vegan, CMR- & phthalatfrei, ca. 50 Stunden Brenndauer.",
  },
};
