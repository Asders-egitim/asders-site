// İngilizce ana sayfa; bütçe ve kurallar Türkçesiyle aynı (tr/ana.ts). Ürünün adının yanında ne olduğu yazar.
import type { Sozler } from "../tr";

export const ana: Sozler["ana"] = {
  seoBaslik: "Software for schools and tutoring centres",
  seoAciklama:
    "ASDers makes software for schools and tutoring centres. Our first product, ASDers Çizelge, builds the weekly timetable. Try the example on the page.",
  tanitim: "ASDers makes software for schools and tutoring centres.",
  urunler: {
    baslik: "Products",
    tanim: "Weekly timetable",
    kapali: "Not released yet.",
    dugmeTani: "See what Çizelge does",
    dugmeHaber: "Notify me",
    sirada: "Coming next",
    durum: "In development",
    hazirlanan: ["Interactive whiteboard app", "Question-writing tool"],
    serit: {
      karusel: "carousel",
      slayt: "slide",
      secici: "Choose a product",
      yol: "Products, scroll sideways",
    },
  },
  biz: {
    baslik: "Who we are",
    cumle: "We are father and son.",
    kurucular: [
      { ad: "Adem Semiz", gorev: "Teacher and school administrator" },
      { ad: "Alparslan Semiz", gorev: "Software developer" },
    ],
  },
  iletisim: { soru: "Any questions?", bag: "Write to us" },
};
