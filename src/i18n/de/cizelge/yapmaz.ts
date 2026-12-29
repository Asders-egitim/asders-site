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
  "Cloud-Sicherung",
  "Konto und Abgleich",
  "Handy-Link für Lehrkräfte, Sammel-E-Mail",
  "Geteilte und zusammengelegte Klassen, Wahlfächer",
  "Nachholen an anderen Tagen, PDF der Gesamtübersicht, Wunschzeiten",
];

export const alanDisi: readonly Madde[] = [
  "Anmeldung, Anwesenheit, Gebühren",
  "Gehalt, Mehrarbeitsvergütung",
];

export const sozYok =
  "Nicht zugesagt: Einzelunterricht, Stundenlänge je Klasse, e-Okul, Probeklausuren, Handy-App.";
