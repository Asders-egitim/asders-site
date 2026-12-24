// Almanca Yenilikler sayfası (tr/cizelge/yenilikler.ts).
import type { UrunSozleri } from "../../tr/cizelge";

export const yenilikler: UrunSozleri["yenilikler"] = {
  seoBaslik: "Neuigkeiten",
  seoAciklama:
    "Was sich in den Versionen 7.0, 6.0 und 5.0 von ASDers Çizelge geändert hat: Listen aus Excel, Einrichtung, „Heute“, „Meine Stundenpläne“ und Drucken.",
  baslik: "Neuigkeiten",
  giris: "Was sich in jeder Version von ASDers Çizelge für Ihre Arbeit ändert.",
  surum: "Version",
  bekliyor: "noch nicht veröffentlicht",
  bekleyenNot:
    "Die Installationsdateien sind noch nicht verfügbar; derzeit läuft Çizelge im Browser.",
  surumler: [
    {
      surum: "7.0",
      maddeler: [
        "Neuer Name: ASDers Çizelge, früher Mozaik. Der alte Name steht noch bei heruntergeladenen Dateien, am Symbol auf dem Desktop und in der Lizenzdatei (.mozaik-lisans).",
        "Beim ersten Öffnen führt Çizelge Sie durch Tage, Stunden, Lehrkräfte, Klassen und Unterricht. Kommt Ihre Liste aus Excel, fragt es Tage und Stunden einmal am Ende ab. Dann klicken Sie auf „Stundenplan erstellen“.",
        "Neu ist „Aus Excel übernehmen“: Listen von Lehrkräften, Klassen, Unterricht und nicht verfügbaren Tagen kommen aus einer Datei. Eine Excel-Vorlage gibt es auch.",
        "Beim Drucken gibt es vier Ansichten und drei Farbvarianten. Leere Tage und Stunden lassen sich ausblenden, eine Fußnote lässt sich ergänzen.",
        "Sie können die Druckvorschau vergrößern. Die Uhrzeit jeder Stunde steht im eigenen Kästchen.",
        "Passt eine Stunde nicht, zeigt Çizelge auf einem Bildschirm den gefundenen Grund und Ihre Möglichkeiten. Vorschläge können Sie zuerst ausprobieren.",
        "Der „Monatsbericht“ zählt auch, an wie vielen Tagen eine Lehrkraft gefehlt hat.",
        "Eine mit dieser Version gespeicherte Datei öffnet sich nicht in älteren Versionen.",
      ],
    },
    {
      surum: "6.0",
      maddeler: [
        "Neu ist „Heute“: Klicken Sie auf den Namen der fehlenden Lehrkraft, und Çizelge schlägt vor, wer die offenen Stunden übernehmen kann.",
        "Neu ist „Meine Stundenpläne“: alle Stundenpläne, ihre früheren Stände und alles, was in den letzten 30 Tagen gelöscht wurde, an einem Ort.",
        "Sie verschieben eine Stunde ohne Ziehen: Klicken Sie auf die Stunde, dann auf die neue Zeit.",
        "Werden beim neuen Erstellen weniger Unterrichtsstunden verteilt, bleibt Ihr alter Stundenplan erhalten.",
      ],
    },
    {
      surum: "5.0",
      maddeler: [
        "Diese Version erschien unter dem Namen Mozaik.",
        "Jeder Tag kann eigene Uhrzeiten und eine eigene Stundenzahl haben. Es gibt fertige Unterrichtszeiten für Nachhilfeschule, Gymnasium und Mittelschule.",
        "Alle Klassen oder alle Lehrkräfte passen auf ein Blatt (A3 oder A4). Raumplan, Logo und Platz für eine Unterschrift kamen dazu.",
        "Der Export als Excel- und CSV-Datei kam dazu.",
        "Unter „Senden“ sehen Sie, für wen Sie wann eine Nachricht geöffnet haben; Sie können nur an die senden, deren Stundenplan sich geändert hat.",
        "Ein gelöschter Stundenplan lässt sich 30 Tage lang zurückholen.",
      ],
    },
  ],
  guncellemeBaglanti: "Wie kommt eine neue Version?",
};
