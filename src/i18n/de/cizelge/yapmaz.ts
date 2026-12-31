// Ürünün yapmadıkları, Almanca (tr/cizelge/yapmaz.ts): aynı maddeler, aynı sıra.
import type { Madde } from "../../tr/cizelge/madde";

export const okulKapsami =
  "Auch Schulen können es nutzen, wenn sie keine Wahlfächer und keine geteilten Klassen brauchen.";

export const uygunDegil: readonly Madde[] = [
  [
    "Geteilte Klassen und Wahlfächer",
    "Çizelge legt keine Klassen zusammen, teilt keine Klasse in Gruppen und plant keine Wahlfächer. Jede Stunde hat eine Klasse und eine Lehrkraft.",
  ],
  [
    "Zusammenarbeit",
    "Zwei Personen können nicht gleichzeitig daran arbeiten. Standorte erscheinen nicht auf einem Bildschirm; ein Stundenplan wandert als Datei von Ort zu Ort.",
  ],
];

export const siradaOlan: readonly Madde[] = [
  "Standorte und Rechte",
  "Handy-App, Sammel-E-Mail",
  "Geteilte und gemeinsame Klassen, Wahlfächer, Stundenlängen",
  "PDF der Gesamtübersicht, Wunschzeiten",
];

export const dahaSonra: readonly Madde[] = [
  "Einzelunterricht, Lernbetreuung, Probeklausuren",
  "Mehrarbeitsübersicht",
];

export const isiDegil: readonly Madde[] = [
  "Keine Anmeldung, Anwesenheit, Gebühren",
  "Keine Buchhaltung, Gehälter",
];

export const sozYok = "e-Okul prüfen wir, ohne Zusage.";
