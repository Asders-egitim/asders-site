// Almanca iletişim formunun ürün açıkken eklenen sözleri ve lisans formu (tr/cizelge/iletisim.ts).
import type { UrunSozleri } from "../../tr/cizelge";
import { iletisim as ortak } from "../iletisim";

export const iletisim: UrunSozleri["iletisim"] = {
  once: "Sie kommen mit Çizelge nicht weiter? Vielleicht steht die Antwort in der Hilfe.",
  onceBaglanti: "Zur Hilfe",
  donus: "Zurück zu ASDers Çizelge",
  konu: "Worum geht es?",
  konular: {
    "": "Bitte wählen",
    lisans: "Lizenz und Preis",
    uyar: "Passt es zu uns?",
    takildim: "Ich komme mit ASDers Çizelge nicht weiter",
    cizelge: "Frage zu ASDers Çizelge",
    tahta: "App für digitale Tafeln oder Aufgaben-Werkstatt",
    baska: "Etwas anderes",
  },
  ipuclari: {
    lisans: "Nennen Sie die Zahl der Lehrkräfte, Standorte und Computer.",
    uyar: "Nennen Sie Ihre Unterrichtstage und die Zahl der Klassen und Lehrkräfte.",
    takildim: "Schreiben Sie, wo Sie es öffnen und was auf dem Bildschirm steht.",
    tahta: "Nennen Sie die Klassenstufen; für die Tafel-App auch die Zahl Ihrer Tafeln.",
  },
  betiksizLisans:
    "Nennen Sie in der E-Mail Ihre Einrichtung, Ihren Namen, die Zahl der Lehrkräfte und die Zahl der Computer.",
  konuHatasi: "Wählen Sie, worum es geht.",
  lisansNotu:
    "Sie können uns auch hier schreiben; wir nennen Ihnen Preis und Zahlungsweg. Das Formular auf der Lizenzseite fragt auch nach der Zahl der Lehrkräfte, Standorte und Computer.",
  lisansBaglantisi: "Zum Lizenzformular",
  takildim: {
    nerede: "Wo öffnen Sie Çizelge? (optional)",
    yerler: {
      "": "Bitte wählen",
      tarayici: "Im Browser",
      windows: "Auf dem Computer installiert",
      kurmadan: "Datei ohne Installation",
      "tek-dosya": "Datei „ASDers-Cizelge.html“",
      linux: "Unter Linux",
      bilmiyorum: "Das weiß ich nicht",
    },
    ekran: "Was stand auf dem Bildschirm? (optional)",
    ekranYardim: "Übernehmen Sie den Text genau so, wie er dort steht.",
    mesajYardim:
      "Was haben Sie gemacht, und was ist passiert? Ein, zwei Sätze genügen. Lassen Sie Angaben wie Telefonnummern von Lehrkräften weg.",
  },
};

export const form: UrunSozleri["form"] = {
  ...ortak.form,
  bilgi:
    "ASDers (Adem und Alparslan Semiz) erhält dies per E-Mail, um Ihnen zu antworten und auf Wunsch Ihre Lizenz vorzubereiten.",
  yedekYol: "Oder per E-Mail:",
  epostaKonusu: "Lizenzanfrage zu ASDers Çizelge",
  kurumHatasi:
    "Geben Sie den Namen Ihrer Einrichtung ein. Haben Sie keine, geben Sie Ihren eigenen Namen ein.",
};
