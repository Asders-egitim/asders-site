// Almanca İletişim sayfası ve formu (tr/iletisim.ts). Hangi dilde yanıt verileceği yazılmaz.
import type { Sozler } from "../tr";

/** Deneme ve ücret, ürün kapalıyken: İletişim ile Çizelge sayfası aynı sözü yazar. */
export const denemeSozu =
  "Nach der Veröffentlichung können Sie es 7 Tage testen. Die Testzeit beginnt an dem Tag, an dem Sie zum ersten Mal eigene Daten eingeben. Sie brauchen kein Konto und keine Zahlungskarte. Danach brauchen Sie eine kostenpflichtige Jahreslizenz.";

export const iletisim: Sozler["iletisim"] = {
  seoBaslik: "Kontakt",
  seoAciklama:
    "Stellen Sie ASDers eine Frage oder beschreiben Sie eine Aufgabe, die bei Ihnen zu viel Zeit kostet. Alparslan Semiz beantwortet Ihre Nachricht.",
  baslik: "Kontakt",
  giris: "Alparslan Semiz beantwortet Ihre Nachricht.",
  cizelge: "Auch zu ASDers Çizelge können Sie uns hier schreiben.",
  bilgiBasligi: "Bevor Sie schreiben",
  yanBaslik: "Weitere Kontaktwege",
  ne: {
    baslik: "Was gehört in Ihre Nachricht?",
    genel: [
      "Art und Name Ihrer Einrichtung",
      "Wie wir antworten sollen: per E-Mail oder per Telefon",
      "Ihre Frage in ein, zwei Sätzen",
    ],
  },
  hazirlanan: {
    baslik: "Wann kommen die anderen Produkte?",
    metin:
      "Zur App für digitale Tafeln und zur Aufgaben-Werkstatt nennen wir noch keine Einzelheiten und keinen Termin. Wenn Sie so etwas brauchen, schreiben Sie uns.",
  },
  acilinca: {
    baslik: "Was erwartet Sie bei ASDers Çizelge?",
    metin: [
      "Das Programm ist noch nicht veröffentlicht. Es läuft am Computer: unter Windows installiert oder in einem Browser wie Chrome oder Edge. Es öffnet sich auch im Browser des Smartphones, ist aber nicht für kleine Bildschirme gemacht.",
      denemeSozu,
    ],
  },
  nereyeBag: "Zur Datenschutzseite",
  betiksiz: {
    baslik: "Das gehört in Ihre E-Mail:",
    maddeler: [
      "Ihr Name",
      "Der Name Ihrer Einrichtung (optional)",
      "Ihre Frage; für eine Lizenz auch die Zahl der Lehrkräfte, Standorte und Computer",
    ],
    baglanti: "E-Mail mit Betreff öffnen",
  },
  eposta: "E-Mail",
  telefon: "Smartphone",
  whatsapp: "WhatsApp",
  form: {
    konuAdi: "Betreff",
    haberKonusu: "Veröffentlichung von ASDers Çizelge",
    ad: "Ihr Name",
    kurum: "Name Ihrer Einrichtung (optional)",
    adres: "Ihre E-Mail-Adresse oder Telefonnummer",
    adresYardim: "Über diese Adresse oder Nummer antworten wir Ihnen.",
    mesaj: "Ihre Nachricht",
    mesajIstegeBagli: "Ihre Nachricht (optional)",
    sinir: "Mehr als 5000 Zeichen sind nicht möglich.",
    bilgi:
      "Was Sie schreiben, erreicht ASDers (Adem und Alparslan Semiz) per E-Mail. Wir verwenden es, um Ihnen zu antworten.",
    gizlilik: "Wohin gehen Ihre Daten?",
    dugme: "Senden",
    gonderiliyor: "Wird gesendet",
    denetimBekleniyor: "Die Bot-Prüfung wird vorbereitet…",
    denetimTamamlanmadi:
      "Die Bot-Prüfung ist nicht abgeschlossen. Kreuzen Sie das Kästchen oben an und klicken Sie noch einmal auf „Senden“.",
    robotYeri: "Hier erscheint die Bot-Prüfung.",
    ozet: "Leere oder falsch ausgefüllte Felder: {sayi}.",
    tesekkur:
      "Vielen Dank, Ihre Nachricht ist angekommen. Wir antworten Ihnen über die angegebene E-Mail-Adresse oder Telefonnummer.",
    yedekYol: "Statt des Formulars können Sie auch eine E-Mail schreiben:",
    balKovasi: "Dieses Feld leer lassen",
    epostaKonusu: "Anfrage zu ASDers",
    jsGerekli:
      "Das Formular lässt sich nicht senden, weil JavaScript in Ihrem Browser ausgeschaltet ist. Diese Seite braucht JavaScript. Schreiben Sie an {eposta}.",
    hata: {
      ad: "Geben Sie Ihren Namen ein.",
      iletisimBos: "Geben Sie eine E-Mail-Adresse oder Telefonnummer ein, damit wir Sie erreichen.",
      iletisimYanlis:
        "Diese E-Mail-Adresse oder Telefonnummer scheint unvollständig. Schreiben Sie die E-Mail-Adresse wie name@example.com, die Telefonnummer mit Ländervorwahl.",
      mesaj: "Schreiben Sie Ihre Frage in ein, zwei Sätzen.",
      uzun: "Ihre Nachricht ist zu lang. Kürzen Sie sie auf höchstens {sinir} Zeichen.",
      dogrulama:
        "Die Bot-Prüfung ist fehlgeschlagen. Ihre Nachricht wurde nicht gesendet. Klicken Sie noch einmal auf „Senden“.",
      dogrulamaAcilmadi:
        "Die Bot-Prüfung konnte nicht geladen werden, deshalb lässt sich das Formular nicht senden. Schreiben Sie an {eposta}.",
      gitmedi:
        "Ihre Nachricht konnte nicht gesendet werden. Prüfen Sie Ihre Internetverbindung und klicken Sie noch einmal auf „Senden“.",
      gitmediEposta: "Wenn es weiter nicht klappt, schreiben Sie an {eposta}.",
      cok: "In kurzer Zeit wurden zu viele Nachrichten gesendet. Warten Sie einige Minuten und klicken Sie noch einmal auf „Senden“.",
    },
  },
};
