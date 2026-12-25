// İngilizce ana sayfa; bütçe ve kurallar Türkçesiyle aynı (tr/ana.ts). Ürünün adının yanında ne olduğu yazar.
import type { Sozler } from "../tr";

export const ana: Sozler["ana"] = {
  seoBaslik: "Software for schools and tutoring centres",
  seoAciklama:
    "ASDers makes software for schools and tutoring centres. Our first product, ASDers Çizelge, builds the weekly timetable. Try the example on the page.",
  acilis: {
    /** Başlık iki parçadır: ikincisi vurgu rengiyle yazılır. */
    baslik: ["We make software", "for schools."],
    metin:
      "ASDers develops software that makes everyday work easier for schools and tutoring centres.",
    urunler: "See our products",
  },
  urunler: {
    baslik: "Products",
    /** Şeridin düğmeleri: telefonda yan yana sığan kısa adlar. */
    kisa: ["Whiteboard", "Questions"],
    soz: "Let Çizelge build your timetable.",
    metin: "Built to your rules, easy to change by hand.",
    /** Ürün yayımlanana kadar, eylemin yanında; sayfada bir kez. */
    kapali: "Not available yet.",
    dugmeTani: "Explore Çizelge",
    /** İletişim'e konusu seçili gider. */
    dugmeHaber: "Notify me",
    durum: "In development",
    /** Adından başka bilgi yok: açıklama, tarih ve bağlantı yazılmaz. */
    hazirlanan: ["Interactive whiteboard app", "Question-writing tool"],
    /** Tahtanın çizimindeki ipucu, yalnız fareyle. */
    cizin: "Go on, draw on the board.",
    serit: {
      karusel: "carousel",
      slayt: "slide",
      secici: "Choose a product",
      sonraki: "Next product",
      onceki: "Previous product",
      durdur: "Pause slideshow",
      baslat: "Play slideshow",
    },
  },
  /** Uygulamanın gerçek hâli üç cihazda (components/cihaz/Cihazlar.astro); Çizelge sayfası da bunu kullanır. */
  cihazlar: {
    ad: "Live example of Çizelge",
    adBugun: "Live example of the Today page",
    secici: "Choose a device",
    adlar: { ekran: "Computer", tablet: "Tablet", telefon: "Phone" },
    dene: "Try it live",
    aciliyor: "Opening…",
    olmadi: "It could not be opened just now. Try again.",
    not: "Three pages of the app, with a sample school. Nothing you do is saved.",
    resim: "The weekly timetable screen in Çizelge",
  },
  ilkeler: {
    baslik: "What we care about",
    liste: [
      {
        baslik: "Keep it easy",
        metin: "The hard part stays behind the scenes; you press one button.",
      },
      { baslik: "Say why", metin: "When something is not possible, the program tells you why." },
      { baslik: "Easy to undo", metin: "Changed your mind? Undo it and try something else." },
    ],
    diz: { ilk: "Build it", sonra: "Build it again" },
    geri: { tasi: "Move the lesson", geri: "Undo" },
    neden: {
      soru: "Where can Ayşe Uçar’s lesson go?",
      yerler: [
        { ad: "Tue 3", sonuc: "Ayşe Uçar is not in on Tuesday.", olur: false },
        { ad: "Wed 2", sonuc: "Ayşe Uçar is with another class then.", olur: false },
        { ad: "Fri 4", sonuc: "Yes, it fits here.", olur: true },
      ],
      basin: "Choose a period.",
    },
  },
  biz: {
    baslik: "Who we are",
    soz: "Founded by a teacher and his developer son.",
    kurucular: [
      { ad: "Adem Semiz", gorev: "Teacher and school administrator" },
      { ad: "Alparslan Semiz", gorev: "Software developer" },
    ],
  },
  sorular: {
    baslik: "Frequently asked questions",
    /** Ürün yayımlanınca kalkar. */
    neZaman: {
      soru: "When will Çizelge be released?",
      yanit: "There is no date yet. Ask to be notified and we will write to you when it is out.",
    },
    liste: [
      {
        soru: "Who does ASDers make software for?",
        yanit: "For schools, course providers and tutoring centres.",
      },
      {
        soru: "What products do you offer?",
        yanit:
          "The first is Çizelge, which builds the weekly timetable. An interactive whiteboard app and a question-writing tool are in development.",
      },
      {
        soru: "Which languages does Çizelge speak?",
        yanit: "Turkish, English, German, Spanish and French.",
      },
    ],
  },
  kapanis: {
    haber: "We’ll tell you when Çizelge is out.",
    tani: "Take a closer look at Çizelge.",
    yazin: "Get in touch",
  },
};
