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
    headline: "So riecht Woodan",
    intro:
      "Ein Duft in drei Akten: Er beginnt hell und frisch, wird warm und würzig und bleibt als weicher Rauch im Raum.",
    // Die drei Bilder folgen dem Intro als Verlauf von hell nach dunkel, jedes
    // mit eigenem Licht, Untergrund und Blickwinkel; vorher waren sie sich zu
    // ähnlich (Brian, 12.12.2026). KI-generiert mit Nano Banana 3.
    // Neue Motive brauchen neue Dateinamen: Der Bild-Optimierer speichert
    // nach Adresse und liefert sonst die alten Bilder weiter aus.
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
          src: "/images/woodan/duft-kopf-hell.jpg",
          alt: "Halbierte Zitrone mit Zestenlocke, Limettenspalten, frische Minze und ein Glas Cognac auf hellem Eichenholz im Morgenlicht",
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
          src: "/images/woodan/duft-herz-warm.jpg",
          alt: "Jasminblüten, Nelken, Iriswurzel, ein Bündel Vetiver und eine Messingschale mit Gewürz auf rostbraunem Leinen, von oben im warmen Licht",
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
          src: "/images/woodan/duft-basis-dunkel.jpg",
          alt: "Glimmendes Weihrauchharz in einer Messingschale mit aufsteigendem Rauch, ein Eichenscheit, getrocknete Tabakblätter und brauner Samt im Dunkeln",
          width: 1200,
          height: 1500,
        },
      },
    ],
    // Einschätzung aus Duftnoten und Beschreibung, noch von Fosure zu
    // bestätigen: Intensität, Stufen und welche Noten welche Facette tragen.
    intensity: "Kräftig",
    traits: [
      { label: "Holzig", level: 5, notes: ["Eiche", "Irisholz"] },
      { label: "Rauchig", level: 4, notes: ["Weihrauch", "Tabak"] },
      { label: "Würzig", level: 4, notes: ["Nelke", "Vetiver"] },
      { label: "Süß", level: 3, notes: ["Tabak", "Moschus"] },
      { label: "Frisch", level: 2, notes: ["Zitrone", "Limette", "Minze"] },
    ],
    // KI-generiert (Nano Banana 3) und danach neu gesetzt: Kerze exakt in der
    // Mitte, jede Zutatengruppe auf der Achse ihrer Facette, Grund reines
    // Weiß. Die Umrisse sind am fertigen Bild gemessen. Ein neues Bild braucht
    // neue Maße und einen neuen Dateinamen.
    plate: {
      image: {
        src: "/images/woodan/duft-profil-zutaten.jpg",
        alt: "Brennende Woodan Duftkerze von oben auf weißem Grund. Im Kreis um sie liegen Eichenrinde und Holz, Weihrauchharz mit Holzkohle, Nelken mit Vetiverwurzeln, Tabakblätter sowie Zitrone, Limette und Minze.",
        width: 2000,
        height: 2000,
      },
      ingredients: [
        [406, 41, 595, 200],
        [775, 311, 939, 457],
        [639, 738, 822, 917],
        [195, 712, 359, 896],
        [51, 303, 222, 469],
      ],
    },
  },
  // Stand Junip (Shopify-Metafeld junip.rating_*), 11.12.2026
  rating: { average: 5, count: 3 },
  // Nur Motive im Stil des Hauptbilds: dunkel, Kerzenlicht, Holz und
  // Duftzutaten, ohne Text im Bild. Lieber wenige Bilder als beliebige
  // (Brian, 11.12.2026). Nach dem Hauptbild erzählen Kopf-, Herz- und
  // Basisnote den Duft, jeweils mit der Kerze im Hintergrund (Brians Idee vom
  // 12.12.2026, angelehnt an die Bilder der Duftpyramide, aber neu
  // komponiert). Alle KI-generiert (Nano Banana 3), siehe oben.
  images: [
    keyVisual,
    {
      src: "/images/woodan/woodan-note-kopf.jpg",
      alt: "Glas Cognac mit Zitronenzeste, halbierte Zitrone, Limettenspalten und frische Minze auf dunklem Holz, dahinter die brennende Woodan Duftkerze",
      width: 1600,
      height: 2001,
    },
    {
      src: "/images/woodan/woodan-note-herz.jpg",
      alt: "Messingschale mit Nelken, Jasminblüten, Iriswurzel und ein Bündel Vetiver auf dunklem Holz, dahinter die brennende Woodan Duftkerze",
      width: 1600,
      height: 2001,
    },
    {
      src: "/images/woodan/woodan-note-basis.jpg",
      alt: "Glimmendes Weihrauchharz in einer Messingschale, gerollte Tabakblätter und ein Eichenscheit auf dunklem Holz, dahinter die brennende Woodan Duftkerze",
      width: 1600,
      height: 2001,
    },
    {
      src: "/images/woodan/woodan-lifestyle.jpg",
      alt: "Brennende Woodan Duftkerze auf einem Beistelltisch neben einem Ledersessel, daneben ein Buch und ein Glas Cognac",
      width: 1600,
      height: 2001,
    },
    {
      src: "/images/woodan/woodan-top.jpg",
      alt: "Brennende Woodan Duftkerze von oben mit gleichmäßig geschmolzenem Wachs, umgeben von Tabakblättern, Nelken, Rinde und Weihrauch",
      width: 1600,
      height: 2001,
    },
  ],
  fallbackPurchase: {
    variantId: "gid://shopify/ProductVariant/40623940567207",
    availableForSale: true,
    price: { amount: 30, currencyCode: "EUR" },
  },
  // Mini-Bilder: KI-generiert (Nano Banana 3) aus den Shopify-Produktfotos.
  // Die Set-Preise (50 € / 70 €, Brian 12.12.2026) muss Shopify als Rabatt
  // kennen, sonst berechnet der Checkout 2 × bzw. 3 × Einzelpreis.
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
      price: 50,
      inShop: true,
    },
    {
      id: "triple",
      title: "3 Kerzen",
      size: "je 220 g",
      image: offerImage("triple"),
      quantity: 3,
      price: 70,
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
