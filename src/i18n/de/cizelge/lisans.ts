// Almanca Lisans sayfası (tr/cizelge/lisans.ts). Fiyat yazılmaz.
import type { UrunSozleri } from "../../tr/cizelge";

/** Süre bitince ne olduğu tek sözdür: Lisans sayfası ve Yardım aynısını yazar. */
export const sureBitince =
  "Nach Ablauf wird Ihr Stundenplan nicht gelöscht; Sie können ihn weiter ansehen. Bearbeiten, Erstellen, Drucken, PDF- oder Excel-Export und Senden brauchen dann eine Lizenz.";

export const lisans: UrunSozleri["lisans"] = {
  seoBaslik: "Lizenz",
  seoAciklama:
    "Die Lizenz für ASDers Çizelge ist kostenpflichtig und gilt ein Jahr. Testen Sie zuerst 7 Tage, ohne Konto. Ihr Stundenplan bleibt danach erhalten.",
  baslik: "Lizenz",
  giris: "Testen Sie 7 Tage. Die Lizenz gilt ein Jahr; Preis auf Anfrage.",
  yazinDugme: "Lizenz anfragen",
  deneme: {
    baslik: "Wie laufen die 7 Tage ab?",
    metin:
      "Die Testzeit beginnt an dem Tag, an dem Sie zum ersten Mal eigene Daten eingeben oder aus einer Datei übernehmen. Öffnen und Umsehen startet sie nicht. „Beispielschule ansehen“ startet sie nicht, „Beispielschule laden“ schon. 7 Tage lang können Sie alles nutzen. Sie brauchen kein Konto und keine Zahlungskarte.",
    ipucu:
      "Sammeln Sie vorher, an welchen Tagen und Stunden Ihre Lehrkräfte können. So bleiben alle 7 Tage zum Testen.",
  },
  bitince: {
    baslik: "Was passiert nach Ablauf?",
    giris: sureBitince,
    acikBaslik: "Das geht weiterhin",
    acik: [
      "Stundenpläne ansehen und zwischen ihnen wechseln",
      "Alle Stundenpläne in einer Datei speichern",
      "Eine gespeicherte Datei oder einen früheren Stand nur zum Ansehen öffnen",
      "Ihre Lizenzdatei laden",
    ],
    kapaliBaslik: "Dafür brauchen Sie eine Lizenz",
    kapali: [
      "Etwas im Stundenplan ändern",
      "Den Stundenplan erstellen lassen",
      "Drucken",
      "Als PDF oder Excel exportieren",
      "Per WhatsApp oder E-Mail senden",
    ],
    uyari:
      "Die gespeicherte Datei ist keine Excel-Datei und öffnet sich nicht in Excel. Erstellen Sie Ausdrucke, PDF- und Excel-Dateien vor Ablauf.",
  },
  nedir: {
    baslik: "Was ist eine Lizenz?",
    metin:
      "Mit der Lizenz dürfen Sie Çizelge nach der Testzeit nutzen. Sie kommt als Datei; darin stehen der Name Ihrer Einrichtung und das Enddatum. Der Dateiname endet auf .mozaik-lisans: Mozaik ist der frühere Name von Çizelge, „lisans“ heißt auf Türkisch Lizenz.",
    yenileme:
      "Die Lizenz verlängert sich nicht von selbst. Möchten Sie danach weitermachen, fordern Sie bei uns eine neue Lizenzdatei an.",
  },
  yukle: {
    baslik: "Lizenz laden",
    adimlar: [
      "Speichern Sie die Datei mit der Endung .mozaik-lisans auf Ihrem Computer.",
      "Klicken Sie in Çizelge auf „Einstellungen und Hilfe“ und öffnen Sie den Bereich „Lizenz“.",
      "Klicken Sie auf „Lizenzdatei laden…“ und wählen Sie die Datei aus.",
    ],
    bitmisse:
      "Ist Ihre Zeit schon abgelaufen, erscheint beim Öffnen das Fenster „Lizenz nötig“. Dort gibt es dieselbe Schaltfläche.",
    not: "Zum Laden brauchen Sie kein Internet. Laden Sie die Datei auf jedem Computer und in jedem Browser, den Sie nutzen, einzeln.",
  },
  kapsam: {
    baslik: "Für wie viele Computer?",
    metin:
      "Für wie viele Computer und Standorte sie gilt, sagen wir Ihnen zusammen mit dem Preis. Schreiben Sie in der Anfrage, an wie vielen Orten Sie Çizelge nutzen. Die Lizenz wird auf Ihre Einrichtung ausgestellt; die Datei wird auf jedem Computer einzeln geladen.",
  },
  subeler: {
    baslik: "Mehrere Standorte?",
    metin:
      "Çizelge führt Standorte nicht auf einem gemeinsamen Bildschirm zusammen. Jeder Standort hat seinen Stundenplan auf dem eigenen Computer. Zentrale Berichte, Benutzerkonten und Rechte gibt es nicht.",
    ogretmen:
      "Unterrichtet eine Lehrkraft an zwei Standorten, erkennt Çizelge Überschneidungen nicht von selbst. Sie sperren im Stundenplan jedes Standorts die Stunden, die sie am anderen verbringt.",
    dosya:
      "Jeder Standort kann seinen Stundenplan als Datei an die Zentrale senden. Dort fügt „Aus Datei öffnen…“ ihn als eigenen Stundenplan hinzu und überschreibt die anderen nicht. Alle Standorte müssen dieselbe Version von ASDers Çizelge nutzen.",
    sonuc:
      "Macht jeder Standort seinen eigenen Stundenplan, passt Çizelge zu Ihnen. Möchten Sie alles zentral verwalten, passt es nicht.",
  },
  birakirsa: {
    baslik: "Was, wenn ASDers aufhört?",
    metin:
      "Das installierte Çizelge und die Datei „Mozaik.html“ laufen bis zum Ende Ihrer Lizenz ohne Verbindung zu uns; die Lizenz wird offline geprüft. Ihre Stundenpläne liegen auf Ihrem eigenen Computer.",
    tarayici:
      "Die Browserversion kommt von unserer Adresse; wird diese abgeschaltet, können wir nicht versprechen, dass sie läuft. Auch neue Lizenzen gäbe es nicht: Nach Ablauf öffnen sich Stundenplan und gespeicherte Datei nur zum Ansehen. Bearbeiten, Drucken, Senden und der Export als PDF oder Excel gingen nicht mehr.",
  },
  yazinca: {
    baslik: "Was passiert nach Ihrer Anfrage?",
    adimlar: [
      "Alparslan Semiz beantwortet Ihre Nachricht.",
      "Er nennt Ihnen den Preis, für wie viele Computer und Standorte er gilt, und den Zahlungsweg.",
      "Sind wir uns einig, kommt die Lizenzdatei per E-Mail, und Sie laden sie wie oben beschrieben.",
    ],
    sure: "Schreiben Sie vor Ablauf der Testzeit, damit Sie weiterarbeiten können, während Sie auf unsere Antwort warten.",
    resmi:
      "Sind Sie eine öffentliche Einrichtung, bitten Sie im Formular um ein schriftliches Angebot; stellen Sie dort auch Ihre Fragen zur Rechnung. Dauert Ihre Beschaffung länger als 7 Tage, schreiben Sie zuerst und starten Sie die Testzeit später.",
  },
  istek: {
    baslik: "Lizenz anfragen",
    not: "Unverbindlich, keine Bestellung.",
    giris: "Drei Felder genügen.",
    ekle: "Optional: Telefon, Zahl der Lehrkräfte und Computer, Nachricht",
    epostaKonusu: "Lizenz für ASDers Çizelge",
    kurum: "Name Ihrer Einrichtung (sonst Ihr eigener Name)",
    ad: "Ihr Name",
    eposta: "Ihre E-Mail-Adresse",
    epostaYardim: "Hierhin senden wir Antwort und Lizenzdatei.",
    telefon: "Ihre Telefonnummer (optional)",
    telefonYardim: "Falls Sie telefonisch sprechen möchten.",
    ogretmen: "Wie viele Lehrkräfte haben Sie? (optional)",
    ogretmenYardim: "So können wir die Größe Ihrer Einrichtung einschätzen.",
    sube: "Wie viele Standorte? (optional)",
    bilgisayar: "Auf wie vielen Computern? (optional)",
    mesaj: "Ihre Nachricht (optional)",
    mesajYardim: "Schreiben Sie, was Sie wissen möchten.",
    tesekkur:
      "Vielen Dank, Ihre Nachricht ist angekommen. Wir antworten Ihnen an die angegebene E-Mail-Adresse.",
    epostaBos: "Geben Sie Ihre E-Mail-Adresse ein, damit wir Ihnen die Lizenzdatei senden können.",
    epostaYanlis:
      "Diese E-Mail-Adresse scheint unvollständig. Schreiben Sie sie wie name@example.com.",
    telefonYanlis:
      "Diese Telefonnummer scheint unvollständig. Geben Sie sie mit Ländervorwahl ein, oder lassen Sie das Feld leer.",
    sayiYanlis: "Geben Sie eine Zahl von 1 bis 9999 ein, oder lassen Sie das Feld leer.",
  },
};
