// Almanca ana sayfa; bütçe ve kurallar Türkçesiyle aynı (tr/ana.ts). Ürünün adının yanında ne olduğu yazar.
import type { Sozler } from "../tr";

export const ana: Sozler["ana"] = {
  seoBaslik: "Software für Schulen und Nachhilfeinstitute",
  seoAciklama:
    "ASDers entwickelt Software für Schulen und Nachhilfeinstitute. Das erste Produkt, ASDers Çizelge, erstellt den Stundenplan. Probieren Sie das Beispiel aus.",
  tanitim: "ASDers entwickelt Software für Schulen und Nachhilfeinstitute.",
  kimlik: "Von Vater und Sohn, Lehrer und Entwickler.",
  urunler: {
    baslik: "Produkte",
    tanim: "Wochenstundenplan",
    kapali: "Noch nicht veröffentlicht.",
    dugmeTani: "Çizelge kennenlernen",
    dugmeHaber: "Info zum Start",
    sirada: "Künftige Produkte",
    durum: "In Entwicklung",
    hazirlanan: ["App für digitale Tafeln", "Aufgaben-Werkstatt"],
    serit: {
      karusel: "Karussell",
      slayt: "Folie",
      secici: "Produkt wählen",
      yol: "Produkte, seitlich scrollen",
    },
    oklar: { sonraki: "Weiter", onceki: "Zurück" },
  },
  biz: {
    baslik: "Über uns",
    kurucular: [
      { ad: "Adem Semiz", gorev: "Lehrer, auch in der Schulverwaltung" },
      { ad: "Alparslan Semiz", gorev: "Softwareentwickler" },
    ],
  },
  iletisim: { soru: "Haben Sie Fragen?", bag: "Schreiben Sie uns" },
};
