// Almanca Yardım sayfası (tr/cizelge/yardim.ts): aynı konular, aynı çapalar. Türkçe rehber yazılarına bağlanmaz.
import type { UrunSozleri } from "../../tr/cizelge";
import { surumNotu } from "./surum-sozu";
import { dizme, lisansVeOdeme, yazdirmaVeGonderme } from "./yardim-islem";
import { kurulumVeTarayici, listeyiGirmek } from "./yardim-kurulum";
import { uyarMi } from "./yardim-uyar";
import { veriVeYedek } from "./yardim-veri";

type Yardim = UrunSozleri["yardim"];

const kilavuz: Yardim["kilavuz"] = {
  kimlik: "baslangic",
  baslik: "Schritt für Schritt beginnen",
  adimlar: [
    {
      baslik: "ASDers Çizelge öffnen",
      metin:
        "Beim ersten Mal fragt Çizelge: „Wie heißt Ihre Schule?“. Möchten Sie sich erst umsehen, klicken Sie auf „Beispielschule ansehen“; Sie sehen eine Beispielschule mit fertigem Stundenplan. Mit Ihren Daten vermischt sie sich nicht.",
      dene: true,
      gorsel: "ilk-acilis",
    },
    {
      baslik: "Haben Sie eine Liste?",
      satirlar: [
        [
          "Auf dem Computer",
          "Bei der Einrichtung geben Sie die Klassen mit „Meine Klassenliste ist in Excel“ und die Lehrkräfte mit „Aus Excel einfügen“ an.",
        ],
        [
          "Noch nicht",
          "Beantworten Sie die Fragen nacheinander: Name der Einrichtung, Unterrichtstage, Uhrzeiten, Klassen.",
        ],
      ],
    },
    {
      baslik: "Listen eingeben",
      satirlar: [
        "Geben Sie die Klassen und ihre Wochenstunden ein.",
        "Geben Sie ein, wer welches Fach unterrichtet.",
        "Markieren Sie die Stunden, in denen Lehrkräfte nicht können.",
      ],
      metin: "Müssen Sie unterbrechen, klicken Sie auf „Später weitermachen“.",
      gorsel: "sihirbaz-ogretmen",
    },
    {
      baslik: "Stundenplan erstellen lassen",
      metin:
        "Klicken Sie auf „Stundenplan erstellen“. Gefällt Ihnen der Platz einer Stunde nicht, ziehen Sie sie auf eine andere Zeit.",
    },
    {
      baslik: "Drucken, senden und sichern",
      satirlar: [
        ["Papier", "Drucken Sie unter „Drucken und senden“."],
        ["Lehrkräfte", "Das PDF senden Sie selbst, per WhatsApp oder E-Mail."],
        ["Sicherung", "Klicken Sie im Menü „Datei“ auf „Sicherung erstellen…“."],
      ],
    },
  ],
};

export const yardim: Yardim = {
  seoBaslik: "Hilfe",
  seoAciklama:
    "Passt ASDers Çizelge zu Ihnen, erste Schritte, Sicherung, verlorene Stundenpläne, Drucken und Lizenz: Fragen und kurze Antworten.",
  baslik: "Hilfe",
  giris: `Suchen Sie Ihre Frage oder öffnen Sie das Thema.${surumNotu()}`,
  soruSayisi: "{n} Fragen",
  suz: {
    etiket: "In den Fragen suchen",
    sonuclar: "Suchergebnisse",
    bulundu: "Gefundene Fragen: {n}.",
    yok: "Zu diesen Wörtern gibt es keine Frage. Versuchen Sie ein anderes Wort oder fragen Sie uns:",
  },
  kilavuz,
  bolumler: [
    uyarMi,
    kurulumVeTarayici,
    listeyiGirmek,
    veriVeYedek,
    dizme,
    yazdirmaVeGonderme,
    lisansVeOdeme,
  ],
  olmuyorsa: {
    kimlik: "olmuyorsa",
    baslik: "Etwas funktioniert nicht",
    adimlar: [
      "Löschen Sie weder Browserverlauf noch Websitedaten; sonst kann auch Ihr Stundenplan weg sein.",
      "Speichern Sie Ihren Stundenplan in eine Datei.",
      "Laden Sie die Seite neu, oder schließen und öffnen Sie Çizelge.",
      "Wenn Sie Firefox oder Safari nutzen, öffnen Sie die gespeicherte Datei in Chrome oder Edge.",
      "Hilft das nicht, schreiben Sie uns: wo Sie Çizelge öffnen, was Sie gemacht haben und was genau auf dem Bildschirm steht.",
    ],
    program:
      "Sie können auch aus ASDers Çizelge schreiben: Öffnen Sie unter „Einstellungen und Hilfe“ den Bereich „Hilfe“ und klicken Sie auf „Schreiben Sie uns…“. Stundenplan und Namen der Lehrkräfte werden der Nachricht nicht beigefügt.",
  },
  kapanis: "Nichts gefunden?",
};
