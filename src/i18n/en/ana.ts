// İngilizce ana sayfa; bütçe ve kurallar Türkçesiyle aynı (tr/ana.ts). Ürünün adının yanında ne olduğu yazar.
import type { Sozler } from "../tr";

export const ana: Sozler["ana"] = {
  seoBaslik: "Software for schools and tutoring centres",
  seoAciklama:
    "ASDers makes software for schools and tutoring centres. Our first product, ASDers Çizelge, builds the weekly timetable. Try the example on the page.",
  acilis: {
    baslik: ["We make software", "for schools."],
    metin: "ASDers builds programs that make everyday work easier in schools and tutoring centres.",
    urunler: "See our products",
  },
  urunler: {
    baslik: "Products",
    kisa: ["Whiteboard", "Questions"],
    soz: "Let Çizelge build your timetable.",
    metin: "The week follows your rules, and you can still change it by hand.",
    kapali: "Not released yet.",
    dugmeTani: "Explore Çizelge",
    dugmeHaber: "Notify me",
    durum: "In development",
    hazirlanan: ["Interactive whiteboard app", "Question-writing tool"],
    serit: {
      karusel: "carousel",
      slayt: "slide",
      secici: "Choose a product",
      yol: "Products, scroll sideways",
    },
    oklar: { sonraki: "Next product", onceki: "Previous product" },
  },
  adimlar: {
    baslik: "A timetable in three steps",
    liste: [
      {
        baslik: "Enter",
        metin: "Type in your teachers, classes and lessons, or import them from Excel.",
      },
      { baslik: "Generate", metin: "Press one button and the week is built to your rules." },
      { baslik: "Share", metin: "Print it, or send each teacher their own PDF." },
    ],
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
    baslik: "Common questions",
    neZaman: {
      soru: "When will Çizelge be released?",
      yanit: "There is no date yet. Ask to be notified and we will write to you when it is out.",
    },
    liste: [
      {
        soru: "Who is Çizelge for?",
        yanit: "Schools, courses and tutoring centres.",
      },
      {
        soru: "Are all lessons placed automatically?",
        yanit:
          "Usually, but we cannot promise it. If a very tight week leaves lessons unplaced, Çizelge tells you how many hours remain.",
      },
      {
        soru: "Can I change the finished timetable by hand?",
        yanit: "Yes. Drag a lesson to another period; the periods that work are marked.",
      },
    ],
  },
  kapanis: {
    haber: "We’ll tell you when Çizelge is out.",
    tani: "Take a closer look at Çizelge.",
    yazin: "Write to us",
  },
};
