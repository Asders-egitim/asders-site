// Ürünün yapmadıkları, Almanca (tr/cizelge/yapmaz.ts): aynı maddeler, aynı sıra.
import type { Madde } from "../../tr/cizelge/madde";

export const okulKapsami =
  "Auch Schulen können es nutzen, wenn sie keine Wahlfächer, keine geteilten Klassen und keinen Aufsichtsplan brauchen.";

export const yapmazKisa = "Wahlfächer, geteilte Klassen und Aufsichtspläne plant Çizelge nicht.";

export const uygunDegil: readonly Madde[] = [
  [
    "Geteilte Klassen und Wahlfächer",
    "Çizelge legt keine Klassen zusammen, teilt keine Klasse in Gruppen und plant keine Wahlfächer. Jede Stunde hat eine Klasse und eine Lehrkraft.",
  ],
  ["Aufsichtsplan", "wird nicht erstellt."],
  [
    "Zusammenarbeit",
    "Zwei Personen können nicht gleichzeitig daran arbeiten. Standorte erscheinen nicht auf einem Bildschirm; ein Stundenplan wandert als Datei von Ort zu Ort.",
  ],
];

export const yapmaz: readonly Madde[] = [
  ["Einzelunterricht und Nachholstunden", "kein Bereich."],
  ["Stundenlänge", "für alle Klassen gleich."],
  ["Lernbetreuung und Probeklausuren", "werden nicht geplant."],
  ["Schülerverwaltung", "keine Anmeldung, Anwesenheit oder Gebühren."],
  ["Mehrarbeitsvergütung", "wird nicht berechnet."],
  ["Andere Programme", "keine Verbindung, auch nicht zu e-Okul (Schulverwaltung der Türkei)."],
  ["Nachrichten", "werden nicht automatisch gesendet."],
  ["Handy-App", "gibt es nicht."],
];
