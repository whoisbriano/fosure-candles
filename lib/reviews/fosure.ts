import type { Review, ReviewSource } from "./types";

// Fosure sammelt Bewertungen bei Trustpilot. Note, Anzahl und Texte sind von
// der öffentlichen Profilseite übernommen und müssen von Hand nachgezogen
// werden. Trustpilot erlaubt Note, Sterne und Zitate auf der eigenen Seite
// laut seinen Richtlinien nur mit bezahltem Tarif: vor dem Launch klären.
export const fosureReviewSource: ReviewSource = {
  name: "Trustpilot",
  url: "https://de.trustpilot.com/review/fosurecandles.com",
  score: 4.8,
  count: 60,
  asOf: "2026-12-12",
  verification:
    "„Verifiziert“ heißt: Trustpilot konnte bestätigen, dass ein Kauf oder Kontakt mit Fosure stattgefunden hat. Die übrigen Bewertungen sind nicht geprüft.",
};

// Eine Auswahl, Wort für Wort wie bei Trustpilot, Namen auf Vorname und
// Anfangsbuchstabe gekürzt.
export const fosureReviews: Review[] = [
  {
    stars: 5,
    // Vorerst nur die Überschrift der Bewertung. Ihr voller Text (160 Zeichen)
    // fehlt noch und soll sie ersetzen.
    text: "Meine Erwartungen wurden übertroffen",
    author: "Milena-Luisa R.",
    date: "2026-12-03",
    verified: true,
    about: "Woodan und Superb Trauma",
  },
  {
    stars: 5,
    text: "Super Kerzen in Top Qualität, problemlose Lieferung! Auf jeden Fall zu empfehlen!",
    author: "Jakob",
    date: "2022-11-15",
    verified: true,
  },
  {
    stars: 5,
    text: "Freundliche Kommunikation, rasche Lieferung, Ware wie beschrieben.",
    author: "Thomas",
    date: "2024-04-22",
    verified: true,
  },
  {
    stars: 5,
    text: "Die Kerze kam super schnell an und riecht traumhaft! Cool aussehen tut sie auch! :)\nKann ich nur weiterempfehlen!",
    author: "Schukur H.",
    date: "2022-10-05",
    verified: false,
  },
  {
    stars: 5,
    text: "Alles in allem sehr gut ! Schöner Duft und tolles design",
    author: "Eric H.",
    date: "2022-11-24",
    verified: true,
  },
  {
    stars: 5,
    text: "Großartige Produkte, toller Service und Ansprechpartner sowie zügiger Versand.",
    author: "Jona",
    date: "2022-11-11",
    verified: false,
  },
];
