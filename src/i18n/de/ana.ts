// Almanca ana sayfa; bütçe ve kurallar Türkçesiyle aynı (tr/ana.ts). Ürünün adının yanında ne olduğu yazar.
import type { Sozler } from "../tr";

export const ana: Sozler["ana"] = {
  seoBaslik: "Software für Schulen und Nachhilfeinstitute",
  seoAciklama:
    "ASDers entwickelt Software für Schulen und Nachhilfeinstitute. Das erste Produkt, ASDers Çizelge, erstellt den Stundenplan. Probieren Sie das Beispiel aus.",
  acilis: {
    baslik: ["Wir entwickeln Software", "für Schulen."],
    metin:
      "ASDers entwickelt Programme, die Schulen und Nachhilfeinstituten die Arbeit erleichtern.",
    urunler: "Produkte ansehen",
  },
  urunler: {
    baslik: "Produkte",
    kisa: ["Tafel", "Aufgaben"],
    soz: "Den Stundenplan erstellt Çizelge.",
    metin: "Die Woche folgt Ihren Regeln. Ändern können Sie sie trotzdem von Hand.",
    kapali: "Noch nicht veröffentlicht.",
    dugmeTani: "Çizelge kennenlernen",
    dugmeHaber: "Info zum Start",
    durum: "In Entwicklung",
    hazirlanan: ["App für digitale Tafeln", "Aufgaben-Werkstatt"],
    serit: {
      karusel: "Karussell",
      slayt: "Folie",
      secici: "Produkt wählen",
      yol: "Produkte, seitlich scrollen",
    },
    oklar: { sonraki: "Nächstes Produkt", onceki: "Vorheriges Produkt" },
  },
  adimlar: {
    baslik: "In drei Schritten zum Plan",
    liste: [
      {
        baslik: "Eingeben",
        metin: "Lehrkräfte, Klassen und Stunden eintragen oder aus Excel übernehmen.",
      },
      { baslik: "Erstellen", metin: "Ein Klick, und die Woche wird nach Ihren Regeln geplant." },
      { baslik: "Weitergeben", metin: "Drucken oder jeder Lehrkraft ihr PDF schicken." },
    ],
  },
  biz: {
    baslik: "Über uns",
    soz: "Gegründet von einem Lehrer und seinem Sohn, einem Entwickler.",
    kurucular: [
      { ad: "Adem Semiz", gorev: "Lehrer, auch in der Schulverwaltung" },
      { ad: "Alparslan Semiz", gorev: "Softwareentwickler" },
    ],
  },
  sorular: {
    baslik: "Häufige Fragen",
    neZaman: {
      soru: "Wann erscheint Çizelge?",
      yanit: "Einen Termin gibt es noch nicht. Auf Wunsch schreiben wir Ihnen zum Start.",
    },
    liste: [
      {
        soru: "Für wen ist Çizelge?",
        yanit: "Für Schulen, Kurse und Nachhilfeinstitute.",
      },
      {
        soru: "Werden alle Stunden automatisch verplant?",
        yanit:
          "Meistens ja, versprechen können wir es nicht. Bleiben in einer sehr engen Woche Stunden übrig, zeigt Çizelge, wie viele es sind.",
      },
      {
        soru: "Kann ich den fertigen Plan von Hand ändern?",
        yanit: "Ja. Sie ziehen eine Stunde an einen anderen Platz; passende Plätze sind markiert.",
      },
    ],
  },
  kapanis: {
    haber: "Wir melden uns, sobald Çizelge erscheint.",
    tani: "Sehen Sie sich Çizelge genauer an.",
    yazin: "Schreiben Sie uns",
  },
};
