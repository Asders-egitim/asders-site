// Almanca ürün ana sayfası; bölümler ve sözcük bütçesi Türkçesiyle aynı (tr/cizelge/ana.ts).
import type { UrunSozleri } from "../../tr/cizelge";
import { yapmazKisa } from "./yapmaz";

export const ana: UrunSozleri["ana"] = {
  seoBaslik: "Stundenplan-Software für Schule und Kurs",
  seoAciklama:
    "ASDers Çizelge erstellt den Stundenplan für Nachhilfeinstitute und Schulen. Keine Lehrkraft wird doppelt verplant. 7 Tage testen, ohne Konto.",
  ilkEkran: {
    baslik: "Çizelge erstellt Ihren Stundenplan.",
    deneme: "7 Tage testen, danach kostenpflichtige Lizenz.",
    gorselAdi: "Bild des Stundenplans",
  },
  adimlar: {
    baslik: "In drei Schritten zum Stundenplan",
    liste: [
      {
        ad: "sihirbaz-ogretmen",
        baslik: "Eingeben",
        metin: "Lehrkräfte, Klassen und Stunden eingeben oder aus Excel übernehmen.",
      },
      {
        ad: "hafta",
        baslik: "Erstellen",
        metin:
          "Auf „Stundenplan erstellen“ klicken. Ihre Regeln gelten; niemand wird doppelt verplant.",
      },
      {
        ad: "kagit-telefon",
        baslik: "Senden",
        metin: "Drucken oder jeder Lehrkraft ihr PDF senden.",
      },
    ],
  },
  gelmedi: {
    baslik: "Eine Lehrkraft fehlt",
    cumleler: [
      "Klicken Sie unter „Heute“ auf den Namen. Für jede offene Stunde schlägt Çizelge Lehrkräfte vor, die dann keinen Unterricht haben.",
      "Sie entscheiden; der Wochenstundenplan bleibt unverändert.",
    ],
    hepsi: "Alle Funktionen",
  },
  kagit: {
    baslik: "Ein Plan für alle",
    metin: "Alle drei stammen aus derselben Woche.",
    ciktilar: [
      { ad: "carsaf", baslik: "Aushang" },
      { ad: "kagit-sinif", baslik: "Klasse" },
      { ad: "kagit-ogretmen", baslik: "Lehrkraft" },
    ],
  },
  sorular: {
    baslik: "Fragen",
    sirayla: ["ogretmen-degisti", "hepsi-yerlesir-mi", "deneme", "fiyat"],
    hepsi: "Alle Fragen",
    yapmaz: yapmazKisa,
    uyar: "Passt es zu Ihnen?",
    obur: "Weitere Seiten zu Çizelge",
  },
};
