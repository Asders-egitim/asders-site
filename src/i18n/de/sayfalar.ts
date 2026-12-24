// Almanca künye ("Impressum"), gizlilik ve bulunamayan sayfa (tr/sayfalar.ts). Yalnız Türkçede yazan bilgiler;
// adres, şirket bilgisi ve kanun adı yok (RISKS.md).
import type { Sozler } from "../tr";

type Bolum = Sozler["sayfalar"]["mesajNereye"];

/** Gizliliğin ürün açıkken de aynı kalan bölümleri (cizelge/yasal.ts yeniden kullanır). */
export const mesajNereye: Bolum = {
  baslik: "Wohin geht Ihre Nachricht?",
  metin:
    "Ihre Nachricht kommt in unserem Postfach an. Die Website speichert keine weitere Kopie. Website, Bot-Prüfung und Zustellung der E-Mail laufen über Dienste von Cloudflare. Cloudflare ist ein Unternehmen aus den USA: Ihr Text, Ihre Internetadresse (IP) und Ihre Browserdaten können über Server außerhalb der Türkei laufen. Auch die Server unseres E-Mail-Anbieters können außerhalb der Türkei stehen. Cloudflare speichert eine Zeit lang Angaben zu den Anfragen, zum Beispiel zur Seite und zum Browser.",
};

export const gorunumSecimi =
  "Ihre Auswahl (helle oder dunkle Darstellung) wird nur in Ihrem Browser gespeichert; sie ist kein Cookie und erreicht uns nicht.";
export const silme: Bolum = {
  baslik: "Auskunft, Korrektur, Löschung",
  metin:
    "Sie können fragen, welche Daten wir von Ihnen haben, und sie korrigieren oder löschen lassen: Schreiben Sie an {eposta}. Auf Ihren Wunsch löschen wir die Daten. Ausgenommen sind Rechnungen und Lizenzdaten, die wir aufbewahren müssen.",
};
export const kime: Bolum = {
  baslik: "Wer ist verantwortlich?",
  metin:
    "Für diese Daten ist ASDers (Adem Semiz und Alparslan Semiz) verantwortlich. Richten Sie Ihre Fragen an {eposta}.",
};

export const sayfalar: Sozler["sayfalar"] = {
  mesajNereye,
  kunye: {
    seoBaslik: "Impressum",
    seoAciklama:
      "Wer ASDers gegründet hat, wer für diese Website verantwortlich ist und wie Sie uns erreichen: Namen, Land und E-Mail-Adresse.",
    baslik: "Impressum",
    sunan: "Verantwortlich für diese Website und ihre Inhalte",
    sunanDeger: "ASDers: Adem Semiz und Alparslan Semiz",
    ulke: "Land",
    eposta: "E-Mail",
    not: "ASDers ist eine Marke von Adem Semiz und Alparslan Semiz. Der Name verbindet die Initialen der Gründer mit „ders“, dem türkischen Wort für Unterricht. Alparslan Semiz beantwortet Ihre Nachricht. Auch Fragen zu Rechnung und Zahlung können Sie an die E-Mail-Adresse unten senden.",
    ayrintiBasligi: "Angaben",
    ulasBaslik: "So erreichen Sie uns",
    ulasDugme: "Zum Formular",
    ilgiliBaslik: "Weitere Seiten",
    ilgili: [
      { ad: "Über uns", yol: "#biz", soz: "Wer hinter ASDers steht." },
      {
        ad: "Datenschutz",
        yol: "gizlilik/",
        soz: "Wohin Ihre Angaben aus Formular und E-Mail gehen.",
      },
      { ad: "Kontakt", yol: "iletisim/", soz: "Stellen Sie Ihre Frage." },
    ],
  },
  gizlilik: {
    seoBaslik: "Datenschutz",
    seoAciklama:
      "Diese Website setzt keine Cookies und zählt keine Besuche. Uns erreicht nur, was Sie selbst senden. Hier steht, wohin es geht.",
    icindekiler: "Auf dieser Seite",
    bolumlerBasligi: "Abschnitte",
    soru: "Bei Fragen:",
    baslik: "Datenschutz",
    ozet: `Wir zählen Ihre Besuche nicht und legen keine Cookies (kleine Dateien) auf Ihrem Computer ab. Uns erreicht nur, was Sie selbst senden: per Formular oder per E-Mail. ${gorunumSecimi}`,
    bolumler: [
      {
        baslik: "Wenn Sie das Formular oder eine E-Mail senden",
        metin:
          "Uns erreicht, was Sie ins Formular schreiben: Ihr Name, Ihre Einrichtung (falls angegeben), Ihre E-Mail-Adresse oder Telefonnummer und Ihre Nachricht. Bei einer E-Mail erreichen uns Ihre Adresse und Ihr Text. Diese Angaben verwenden wir, um Ihnen zu antworten. Wir verkaufen sie nicht und nutzen sie nicht für Werbung.",
      },
      mesajNereye,
      {
        baslik: "Bot-Prüfung",
        metin:
          "Damit keine Bots das Formular ausfüllen, verwenden wir Cloudflare Turnstile. Die Prüfung beginnt, wenn Sie auf der Seite Kontakt das Formular berühren, anklicken oder in ein Feld wechseln. Anhand Ihrer Internetadresse und Ihrer Browserdaten versucht sie zu erkennen, ob Sie ein Bot sind. Außerdem wird Ihre Internetadresse kurz geprüft, damit niemand viele Nachrichten hintereinander senden kann.",
      },
      silme,
      {
        baslik: "ASDers Çizelge",
        metin:
          "Diese Seite beschreibt derzeit nur diese Website und ihr Formular. Wenn ASDers Çizelge erscheint, ergänzen wir hier die Angaben dazu.",
      },
      kime,
    ],
    tarih: "Zuletzt haben wir diese Seite im Dezember 2026 geändert.",
  },
  yok: {
    seoBaslik: "Seite nicht gefunden",
    seoAciklama:
      "Unter dieser Adresse gibt es keine Seite. Der Link ist vielleicht alt oder die Adresse unvollständig. Gehen Sie zur Startseite oder schreiben Sie uns.",
    baslik: "Seite nicht gefunden",
    metin: "Vielleicht ist der Link alt oder die Adresse unvollständig.",
    urun: "Sie suchen ASDers Çizelge? Sehen Sie auf der Startseite unter „Produkte“ nach.",
    sayfalarBaslik: "Seiten dieser Website",
    sayfalar: [
      { ad: "Über uns", yol: "#biz", soz: "Wer hinter ASDers steht." },
      { ad: "Kontakt", yol: "iletisim/", soz: "Schreiben Sie uns, wenn Sie etwas nicht finden." },
      { ad: "Impressum", yol: "kunye/", soz: "Wer für die Website verantwortlich ist." },
      { ad: "Datenschutz", yol: "gizlilik/", soz: "Wohin Ihre Nachrichten gehen." },
    ],
    anaSayfa: "Zur Startseite",
    yaz: "Schreiben Sie uns",
  },
};
