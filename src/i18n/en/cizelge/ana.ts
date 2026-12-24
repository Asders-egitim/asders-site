// İngilizce ürün ana sayfası; bölümler ve sözcük bütçesi Türkçesiyle aynı (tr/cizelge/ana.ts).
import type { UrunSozleri } from "../../tr/cizelge";
import { yapmazKisa } from "./yapmaz";

export const ana: UrunSozleri["ana"] = {
  seoBaslik: "Timetabling for schools and centres",
  seoAciklama:
    "ASDers Çizelge builds the weekly timetable for tutoring centres and schools. It never puts a teacher in two classes at once. 7-day trial, no account needed.",
  ilkEkran: {
    baslik: "Çizelge builds your class timetable.",
    deneme: "7-day trial, then a paid licence.",
    gorselAdi: "Screenshot of the timetable",
  },
  adimlar: {
    baslik: "In three steps",
    liste: [
      {
        ad: "sihirbaz-ogretmen",
        baslik: "Enter",
        metin: "Enter teachers, classes and lessons, or import from Excel.",
      },
      {
        ad: "hafta",
        baslik: "Build",
        metin:
          "Press “Build the timetable”. It follows your rules and never double-books a teacher.",
      },
      {
        ad: "kagit-telefon",
        baslik: "Send",
        metin: "Print it or send each teacher’s PDF.",
      },
    ],
  },
  gelmedi: {
    baslik: "When a teacher is absent",
    cumleler: [
      "Press their name in the “Today” tab. For each uncovered lesson, Çizelge suggests teachers who have no class then.",
      "You choose; the weekly timetable stays the same.",
    ],
    hepsi: "All features",
  },
  kagit: {
    baslik: "A sheet for everyone",
    metin: "All three come from the same week.",
    ciktilar: [
      { ad: "carsaf", baslik: "Noticeboard" },
      { ad: "kagit-sinif", baslik: "Class" },
      { ad: "kagit-ogretmen", baslik: "Teacher" },
    ],
  },
  sorular: {
    baslik: "Questions",
    sirayla: ["ogretmen-degisti", "hepsi-yerlesir-mi", "deneme", "fiyat"],
    hepsi: "All questions",
    yapmaz: yapmazKisa,
    uyar: "Does it suit you?",
    obur: "Other Çizelge pages",
  },
};
