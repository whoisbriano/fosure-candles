// Eine Kundenbewertung, wörtlich aus der Quelle übernommen.
export type Review = {
  stars: 1 | 2 | 3 | 4 | 5;
  // Zeilenumbrüche stehen so, wie sie geschrieben wurden.
  text: string;
  // Nur Vorname und Anfangsbuchstabe des Nachnamens, nie der volle Name.
  author: string;
  // Tag der Veröffentlichung, ISO.
  date: string;
  // true: Die Quelle hat bestätigt, dass ein Kauf oder Kontakt stattfand.
  verified: boolean;
  // Produkte, die die Bewertung nennt.
  about?: string;
};

// Woher die Bewertungen stammen, mit der Gesamtnote dort.
export type ReviewSource = {
  name: string;
  url: string;
  score: number;
  count: number;
  // Stand von Note und Anzahl, ISO.
  asOf: string;
  // Was "verifiziert" bei dieser Quelle heißt. Wer Bewertungen zeigt, muss
  // sagen, ob und wie ihre Echtheit geprüft wird (§ 5b Abs. 3 UWG).
  verification: string;
};
