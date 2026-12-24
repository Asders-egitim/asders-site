// Almanca İletişim sayfası ve formu (tr/iletisim.ts). Hangi dilde yanıt verileceği yazılmaz.
import type { Sozler } from "../tr";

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
    baslik: "Wie wird ASDers Çizelge?",
    metin: [
      "Es ist noch nicht veröffentlicht. Es läuft am Computer: unter Windows installiert oder in einem Browser wie Chrome oder Edge. Es öffnet sich auch im Browser des Smartphones, ist aber nicht für kleine Bildschirme gemacht.",
      "Nach dem Start können Sie es 7 Tage testen. Die Testzeit beginnt an dem Tag, an dem Sie Ihre eigenen Daten eingeben. Sie brauchen kein Konto und keine Karte. Danach brauchen Sie eine kostenpflichtige Lizenz für ein Jahr.",
    ],
  },
  nereyeBag: "Zur Seite Datenschutz",
  betiksiz: {
    baslik: "Das gehört in Ihre E-Mail:",
    maddeler: ["Ihr Name", "Der Name Ihrer Einrichtung (optional)", "Ihre Frage"],
    baglanti: "E-Mail mit Betreff öffnen",
  },
  eposta: "E-Mail",
  telefon: "Telefon",
  whatsapp: "WhatsApp",
  form: {
    konuAdi: "Betreff",
    haberKonusu: "Start von ASDers Çizelge",
    ad: "Ihr Name",
    kurum: "Name Ihrer Einrichtung (optional)",
    adres: "Ihre E-Mail-Adresse oder Telefonnummer",
    adresYardim: "An diese Adresse oder Nummer schicken wir die Antwort.",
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
      "Die Bot-Prüfung ist nicht abgeschlossen. Kreuzen Sie das Kästchen oben an und senden Sie noch einmal.",
    robotYeri: "Hier öffnet sich die Bot-Prüfung.",
    ozet: "Fehlende oder falsche Felder: {sayi}.",
    tesekkur:
      "Vielen Dank, Ihre Nachricht ist angekommen. Wir antworten an die E-Mail-Adresse oder Telefonnummer, die Sie angegeben haben.",
    yedekYol: "Statt des Formulars können Sie auch eine E-Mail schreiben:",
    balKovasi: "Dieses Feld leer lassen",
    epostaKonusu: "Über ASDers",
    jsGerekli:
      "Das Formular lässt sich nicht senden, weil in Ihrem Browser JavaScript ausgeschaltet ist, eine Einstellung, die diese Seite braucht. Schreiben Sie an {eposta}.",
    hata: {
      ad: "Geben Sie Ihren Namen ein.",
      iletisimBos: "Geben Sie eine E-Mail-Adresse oder Telefonnummer ein, damit wir Sie erreichen.",
      iletisimYanlis:
        "Diese E-Mail-Adresse oder Telefonnummer scheint unvollständig. Schreiben Sie die E-Mail-Adresse wie ad@example.com, die Telefonnummer mit Ländervorwahl.",
      mesaj: "Schreiben Sie Ihre Frage in ein, zwei Sätzen.",
      uzun: "Ihre Nachricht ist zu lang. Kürzen Sie sie auf höchstens {sinir} Zeichen.",
      dogrulama:
        "Die Bot-Prüfung ist fehlgeschlagen. Ihre Nachricht wurde nicht gesendet. Klicken Sie noch einmal auf „Senden“.",
      dogrulamaAcilmadi:
        "Die Bot-Prüfung hat sich nicht geöffnet, deshalb lässt sich das Formular nicht senden. Schreiben Sie an {eposta}.",
      gitmedi:
        "Ihre Nachricht konnte nicht gesendet werden. Prüfen Sie Ihre Internetverbindung und klicken Sie noch einmal auf „Senden“.",
      gitmediEposta: "Wenn es weiter nicht klappt, schreiben Sie an {eposta}.",
      cok: "In kurzer Zeit wurden zu viele Nachrichten gesendet. Warten Sie einige Minuten und klicken Sie noch einmal auf „Senden“.",
    },
  },
};
