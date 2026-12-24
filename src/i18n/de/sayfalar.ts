// Almanca künye ("Impressum"), gizlilik ve bulunamayan sayfa (tr/sayfalar.ts). Yalnız Türkçede yazan bilgiler;
// adres, şirket bilgisi ve kanun adı yok (RISKS.md).
import type { Sozler } from "../tr";

const mesajNereye: Sozler["sayfalar"]["mesajNereye"] = {
  baslik: "Wohin geht Ihre Nachricht?",
  metin:
    "Ihre Nachricht kommt in unserem Postfach an. Die Website speichert keine weitere Kopie. Website, Bot-Prüfung und Zustellung der E-Mail laufen über Dienste von Cloudflare. Cloudflare ist ein Unternehmen aus den USA: Ihr Text, Ihre Internetadresse (IP) und Ihre Browserdaten können über Computer im Ausland laufen. Auch der Anbieter unseres Postfachs kann seine Computer im Ausland haben. Cloudflare speichert Anfragen eine Zeit lang, zum Beispiel Seite und Browser.",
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
    not: "ASDers ist eine Marke von Adem Semiz und Alparslan Semiz. Der Name verbindet die Initialen der Gründer mit „ders“, dem türkischen Wort für Unterricht. Alparslan Semiz beantwortet Ihre Nachricht. Auch bei Fragen zu Rechnung und Zahlung schreiben Sie an die E-Mail-Adresse unten.",
    ayrintiBasligi: "Angaben",
    ulasBaslik: "So erreichen Sie uns",
    ulasDugme: "Zum Formular",
    ilgiliBaslik: "Weitere Seiten",
    ilgili: [
      { ad: "Über uns", yol: "#biz", soz: "Wer hinter ASDers steht." },
      { ad: "Datenschutz", yol: "gizlilik/", soz: "Wohin Formular und E-Mail gehen." },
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
    ozet: "Wir zählen Ihre Besuche nicht und legen keine Cookies (kleine Dateien) auf Ihrem Computer ab. Uns erreicht nur, was Sie selbst senden: per Formular oder per E-Mail. Ihre Wahl „Hell“ oder „Dunkel“ bleibt in Ihrem Browser; sie ist kein Cookie und erreicht uns nicht.",
    bolumler: [
      {
        baslik: "Wenn Sie das Formular oder eine E-Mail senden",
        metin:
          "Uns erreicht, was Sie ins Formular schreiben: Ihr Name, auf Wunsch Ihre Einrichtung, Ihre E-Mail-Adresse oder Telefonnummer und Ihre Nachricht. Bei einer E-Mail erreichen uns Ihre Adresse und Ihr Text. Wir verwenden das, um Ihnen zu antworten. Wir verkaufen es nicht und nutzen es nicht für Werbung.",
      },
      mesajNereye,
      {
        baslik: "Bot-Prüfung",
        metin:
          "Damit keine Bots das Formular ausfüllen, verwenden wir Cloudflare Turnstile. Die Prüfung beginnt, wenn Sie auf der Seite Kontakt das Formular berühren, anklicken oder in ein Feld wechseln. Anhand Ihrer Internetadresse und Ihrer Browserdaten versucht sie zu erkennen, ob Sie ein Bot sind. Ihre Internetadresse dient außerdem kurz dazu, viele Sendungen hintereinander zu stoppen.",
      },
      {
        baslik: "Auskunft, Korrektur, Löschung",
        metin:
          "Sie können fragen, welche Daten wir von Ihnen haben, und sie korrigieren oder löschen lassen: Schreiben Sie an {eposta}. Wenn Sie die Löschung wünschen, löschen wir. Ausgenommen sind Rechnungen und Lizenzdaten, die wir aufbewahren müssen.",
      },
      {
        baslik: "ASDers Çizelge",
        metin:
          "Diese Seite beschreibt heute nur diese Website und ihr Formular. Wenn ASDers Çizelge erscheint, ergänzen wir hier die Angaben dazu.",
      },
      {
        baslik: "Wen können Sie fragen?",
        metin:
          "Für diese Daten ist ASDers (Adem Semiz und Alparslan Semiz) verantwortlich. Schreiben Sie mit Ihren Fragen an {eposta}.",
      },
    ],
    tarih: "Zuletzt haben wir diese Seite im Dezember 2026 geändert.",
  },
  yok: {
    seoBaslik: "Seite nicht gefunden",
    seoAciklama:
      "Unter dieser Adresse gibt es keine Seite. Der Link ist vielleicht alt oder die Adresse unvollständig. Gehen Sie zur Startseite oder schreiben Sie uns.",
    baslik: "Seite nicht gefunden",
    metin: "Vielleicht ist der Link alt oder die Adresse unvollständig.",
    urun: "Sie suchen ASDers Çizelge? Sehen Sie auf der Startseite unter Produkte nach.",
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
