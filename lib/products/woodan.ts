import type { ProductContent, ProductImage } from "./types";

// Alle Galerie- und Duftnoten-Motive sind KI-generiert (Nano Banana 3) auf
// Basis der Original-Produktfotos aus dem Shop. Die alten Shop-Fotos selbst
// zeigt die Seite nicht mehr (Brians Wunsch vom 11.12.2026).
const keyVisual: ProductImage = {
  src: "/images/woodan/woodan-hero.jpg",
  alt: "Brennende Woodan Duftkerze auf dunklem Holz, umgeben von Tabakblättern, einem Glas Cognac, Nelken und Weihrauch",
  width: 1600,
  height: 2001,
  // Dasselbe Motiv als Loop: Kamera steht, nur die Flamme bewegt sich.
  video: {
    mp4: "/videos/woodan/woodan-flame.mp4",
    webm: "/videos/woodan/woodan-flame.webm",
  },
  // Über der Kerze ist viel dunkler Hintergrund (Brian: "bisschen viel
  // nichts"), deshalb in der Galerie enger zugeschnitten.
  framing: "close",
};

// Dekorative Mini-Bilder der Kaufbox; der Angebotstitel steht daneben.
const offerImage = (name: string): ProductImage => ({
  src: `/images/woodan/offer-${name}.jpg`,
  alt: "",
  width: 320,
  height: 320,
});

export const woodan: ProductContent = {
  handle: "woodan",
  name: "Woodan",
  claim: "Aromatisch. Kräftig. Rauchig.",
  story:
    "Süßer Tabak trifft auf edle Gewürze und einen Hauch Cognac. Woodan riecht nach Ledersessel, Kaminholz und dem letzten Glas des Abends.",
  facts: [
    { label: "Brenndauer", value: "ca. 50 Std." },
    { label: "Inhalt", value: "220 g" },
    { label: "Herkunft", value: "Deutschland" },
  ],
  scent: {
    headline: "So riecht Woodan.",
    intro:
      "Ein Duft in drei Akten: Er beginnt hell und frisch, wird warm und würzig und bleibt als weicher Rauch im Raum.",
    tiers: [
      {
        id: "kopf",
        icon: "citrus",
        label: "Kopfnote",
        role: "Der erste Eindruck",
        title: "Zitrus & Cognac",
        notes: ["Zitrone", "Limette", "Minze", "Cognac"],
        description:
          "Ein heller, frischer Auftakt, abgerundet mit einem Schuss Cognac.",
        image: {
          src: "/images/woodan/duft-kopf.jpg",
          alt: "Halbierte Zitrone, Limettenspalten, frische Minze und ein Glas Cognac auf dunklem Holz",
          width: 1200,
          height: 1500,
        },
      },
      {
        id: "herz",
        icon: "flower",
        label: "Herznote",
        role: "Der Charakter",
        title: "Blüten & Gewürz",
        notes: ["Jasmin", "Irisholz", "Nelke", "Vetiver"],
        description:
          "Jetzt wird es warm und würzig: Nelke und Vetiver treffen auf Jasmin.",
        image: {
          src: "/images/woodan/duft-herz.jpg",
          alt: "Jasminblüten, Iriswurzel, Nelken auf einem Messinglöffel und ein Bündel Vetiver auf dunklem Holz",
          width: 1200,
          height: 1500,
        },
      },
      {
        id: "basis",
        icon: "wood",
        label: "Basisnote",
        role: "Was im Raum bleibt",
        title: "Rauch & Holz",
        notes: ["Eiche", "Weihrauch", "Tabak", "Moschus"],
        description:
          "Süßer Tabak, Eichenholz und Weihrauch, weich gebettet auf Moschus.",
        image: {
          src: "/images/woodan/duft-basis.jpg",
          alt: "Eichenholzscheit, glimmender Weihrauch in einer Messingschale und Tabakblätter auf dunklem Holz",
          width: 1200,
          height: 1500,
        },
      },
    ],
    // Einschätzung aus Duftnoten und Beschreibung, noch von Fosure zu bestätigen.
    intensity: "Kräftig",
    traits: [
      { label: "Holzig", level: 5 },
      { label: "Rauchig", level: 4 },
      { label: "Würzig", level: 4 },
      { label: "Süß", level: 3 },
      { label: "Frisch", level: 2 },
    ],
  },
  // Stand Junip (Shopify-Metafeld junip.rating_*), 11.12.2026
  rating: { average: 5, count: 3 },
  // Jedes Bild beantwortet eine Frage vor dem Kauf: Wie wirkt sie, wie sieht
  // sie aus, wie groß ist sie, wie riecht sie, wie lange brennt sie, was
  // steckt drin, wo passt sie hin. Ab Bild 3 mit kurzem Text (Brians Freigabe
  // vom 11.12.2026). Alle Motive KI-generiert (Nano Banana 3), siehe oben.
  images: [
    keyVisual,
    {
      src: "/images/woodan/woodan-packshot.jpg",
      alt: "Woodan Duftkerze unangezündet im Klarglas mit weißem Bogen-Etikett auf einer hellen Travertinplatte",
      width: 1600,
      height: 2001,
    },
    {
      src: "/images/woodan/woodan-size.jpg",
      alt: "Woodan Duftkerze frontal vor hellem Hintergrund mit Maßlinien: 9 cm hoch, 7,7 cm Durchmesser",
      width: 1600,
      height: 2001,
      overlay: {
        caption: "Inhalt: 220 g",
        tone: "light",
        // Maße laut Shop (90 mm hoch, 77 mm Ø). Die Positionen sind am Glas
        // im Foto ausgemessen: Randoberkante bis Boden, Außenkanten des Rands.
        measures: [
          { label: "9 cm", axis: "y", at: 25.4, from: 33.7, to: 76.7 },
          { label: "Ø 7,7 cm", axis: "x", at: 30.4, from: 29.8, to: 69.9 },
        ],
      },
    },
    {
      src: "/images/woodan/woodan-scent.jpg",
      alt: "Brennende Woodan Duftkerze auf hellem Kalkstein, umgeben von ihren Duftzutaten: Zitrone, Limette, Minze, Cognac, Jasmin, Iriswurzel, Nelken, Vetiver, Eichenholz, Weihrauch und Tabakblätter",
      width: 1600,
      height: 2001,
      overlay: {
        caption: "Zitrus & Cognac · Blüten & Gewürz · Rauch & Holz",
        tone: "light",
      },
    },
    {
      src: "/images/woodan/woodan-top.jpg",
      alt: "Brennende Woodan Duftkerze von oben mit gleichmäßig geschmolzenem Wachs, umgeben von Tabakblättern, Nelken, Rinde und Weihrauch",
      width: 1600,
      height: 2001,
      overlay: { caption: "Ca. 50 Stunden Brenndauer", tone: "dark" },
    },
    {
      src: "/images/woodan/woodan-material.jpg",
      alt: "Nahaufnahme des unbenutzten Baumwolldochts in der glatten, cremeweißen Wachsoberfläche der Woodan Duftkerze",
      width: 1600,
      height: 2001,
      overlay: {
        caption: "Natürliche Wachsmischung · Baumwolldocht · vegan",
        tone: "light",
      },
    },
    {
      src: "/images/woodan/woodan-lifestyle.jpg",
      alt: "Brennende Woodan Duftkerze auf einem Beistelltisch neben einem Ledersessel, daneben ein Buch und ein Glas Cognac",
      width: 1600,
      height: 2001,
      overlay: { caption: "Ideal für mittelgroße Räume", tone: "dark" },
    },
  ],
  fallbackPurchase: {
    variantId: "gid://shopify/ProductVariant/40623940567207",
    availableForSale: true,
    price: { amount: 30, currencyCode: "EUR" },
  },
  // Mini-Bilder: KI-generiert (Nano Banana 3) aus den Shopify-Produktfotos.
  // Die Set-Preise (55 € / 75 €) muss Shopify als Rabatt kennen, sonst
  // berechnet der Checkout 2 × bzw. 3 × Einzelpreis.
  offers: [
    {
      id: "mini",
      title: "Mini-Kerze",
      size: "65 g",
      hint: "Zum Kennenlernen",
      image: offerImage("mini"),
      quantity: 1,
      price: 15,
      // Woodan gibt es im Shop bisher nicht als einzelne Mini-Kerze.
      inShop: false,
    },
    {
      id: "single",
      title: "1 Kerze",
      size: "220 g",
      hint: "Ca. 50 Stunden Brenndauer",
      image: offerImage("single"),
      quantity: 1,
      inShop: true,
    },
    {
      id: "double",
      title: "2 Kerzen",
      size: "je 220 g",
      image: offerImage("double"),
      quantity: 2,
      price: 55,
      inShop: true,
    },
    {
      id: "triple",
      title: "3 Kerzen",
      size: "je 220 g",
      image: offerImage("triple"),
      quantity: 3,
      price: 75,
      inShop: true,
    },
  ],
  defaultOfferId: "single",
  seo: {
    title: "Woodan Duftkerze",
    description:
      "Duftkerze mit Tabak, Cognac & Eichenholz. Handgegossen in Deutschland, vegan, CMR- & phthalatfrei, ca. 50 Stunden Brenndauer.",
    image: keyVisual,
  },
};
