// Almanca ana sayfa; bütçe ve kurallar Türkçesiyle aynı (tr/ana.ts). Ürünün adının yanında ne olduğu yazar.
import type { Sozler } from "../tr";

export const ana: Sozler["ana"] = {
  seoBaslik: "Software für Schulen und Nachhilfeinstitute",
  seoAciklama:
    "ASDers entwickelt Software für Schulen und Nachhilfeinstitute. Das erste Produkt, ASDers Çizelge, erstellt den Stundenplan. Probieren Sie das Beispiel aus.",
  acilis: {
    /** Başlık iki parçadır: ikincisi vurgu rengiyle yazılır. */
    baslik: ["Wir entwickeln Software", "für Schulen."],
    metin:
      "ASDers entwickelt Programme, die Schulen und Nachhilfeinstituten die Arbeit erleichtern.",
    urunler: "Produkte ansehen",
  },
  urunler: {
    baslik: "Produkte",
    /** Şeridin düğmeleri: telefonda yan yana sığan kısa adlar. */
    kisa: ["Tafel", "Aufgaben"],
    soz: "Çizelge erstellt den Stundenplan.",
    metin: "Nach Ihren Regeln und jederzeit von Hand änderbar.",
    /** Ürün yayımlanana kadar, eylemin yanında; sayfada bir kez. */
    kapali: "Noch nicht veröffentlicht.",
    dugmeTani: "Çizelge kennenlernen",
    /** İletişim'e konusu seçili gider. */
    dugmeHaber: "Start-Info erhalten",
    durum: "In Entwicklung",
    /** Adından başka bilgi yok: açıklama, tarih ve bağlantı yazılmaz. */
    hazirlanan: ["App für digitale Tafeln", "Aufgaben-Werkstatt"],
    /** Tahtanın çizimindeki ipucu, yalnız fareyle. */
    cizin: "Zeichnen Sie auf der Tafel.",
    serit: {
      karusel: "Karussell",
      slayt: "Folie",
      secici: "Produkt wählen",
      sonraki: "Nächstes Produkt",
      onceki: "Vorheriges Produkt",
      durdur: "Wechsel anhalten",
      baslat: "Automatisch wechseln",
    },
  },
  /** Uygulamanın gerçek hâli üç cihazda (components/cihaz/Cihazlar.astro); Çizelge sayfası da bunu kullanır. */
  cihazlar: {
    ad: "Live-Beispiel von Çizelge",
    adBugun: "Live-Beispiel der Seite „Heute“",
    secici: "Gerät wählen",
    adlar: { ekran: "Computer", tablet: "Tablet", telefon: "Smartphone" },
    dene: "Live ausprobieren",
    aciliyor: "Wird geöffnet…",
    olmadi: "Gerade nicht erreichbar. Bitte noch einmal versuchen.",
    not: "Drei Seiten der Anwendung mit einer Beispielschule. Nichts wird gespeichert.",
    resim: "Der Wochenstundenplan in Çizelge",
  },
  ilkeler: {
    baslik: "Worauf wir achten",
    liste: [
      {
        baslik: "Einfach zu bedienen",
        metin: "Das Schwierige läuft im Hintergrund. Ihnen genügt ein Klick.",
      },
      { baslik: "Es sagt Ihnen, warum", metin: "Geht etwas nicht, zeigt das Programm den Grund." },
      {
        baslik: "Einfach rückgängig",
        metin: "Ein Schritt gefällt Ihnen nicht? Machen Sie ihn rückgängig.",
      },
    ],
    diz: { ilk: "Erstellen", sonra: "Noch einmal" },
    geri: { tasi: "Stunde verschieben", geri: "Rückgängig" },
    neden: {
      soru: "Wohin passt die Stunde von Ayşe Uçar?",
      yerler: [
        { ad: "Di 3", sonuc: "Ayşe Uçar kommt dienstags nicht.", olur: false },
        { ad: "Mi 2", sonuc: "Ayşe Uçar ist dann in einer anderen Klasse.", olur: false },
        { ad: "Fr 4", sonuc: "Ja, hier passt sie.", olur: true },
      ],
      basin: "Klicken Sie auf eine Stunde.",
    },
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
    /** Ürün yayımlanınca kalkar. */
    neZaman: {
      soru: "Wann erscheint Çizelge?",
      yanit: "Einen Termin gibt es noch nicht. Auf Wunsch schreiben wir Ihnen zum Start.",
    },
    liste: [
      {
        soru: "Für wen entwickelt ASDers Software?",
        yanit: "Für Schulen, Kursanbieter und Nachhilfeinstitute.",
      },
      {
        soru: "Welche Produkte gibt es?",
        yanit:
          "Das erste ist Çizelge, das den Wochenstundenplan erstellt. Eine App für digitale Tafeln und eine Aufgaben-Werkstatt sind in Entwicklung.",
      },
      {
        soru: "In welchen Sprachen gibt es Çizelge?",
        yanit: "Auf Türkisch, Englisch, Deutsch, Spanisch und Französisch.",
      },
    ],
  },
  kapanis: {
    haber: "Wir melden uns, sobald Çizelge erscheint.",
    tani: "Sehen Sie sich Çizelge genauer an.",
    yazin: "Schreiben Sie uns",
  },
};
