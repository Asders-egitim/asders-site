// İngilizce ürün ana sayfası; bölümler Türkçesiyle aynı (tr/cizelge/ana.ts).
import type { UrunSozleri } from "../../tr/cizelge";

export const ana: UrunSozleri["ana"] = {
  seoBaslik: "Timetables for schools and centres",
  seoAciklama:
    "ASDers Çizelge builds the weekly timetable for tutoring centres. It never puts a teacher in two classes at once. 7-day trial, no account needed.",
  /** Ürün kapalıyken: indirme ve deneme süresi sözü vermez. */
  seoKapali:
    "ASDers Çizelge builds the weekly timetable for tutoring centres. It never puts a teacher in two classes at once. Try the live example on the page.",
  ilkEkran: {
    baslik: "Çizelge builds your class timetable.",
    metin:
      "Enter teachers, classes and rules. Çizelge builds the week, and you have the last word.",
    nasil: "How does it work?",
    deneme: "7-day trial, then a paid licence.",
    gorselAdi: "Screenshot of the timetable",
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
    /** İkinci çizimdeki düğme: uygulamada yazdığı gibi. */
    diz: "Build the timetable",
  },
  /** Çizelge'yi ayıran beş iş; her biri uygulamanın kendi görüntüsüyle. Ayrıntısı Özellikler'dedir. */
  ayrilan: {
    baslik: "What makes it different?",
    metin:
      "Building the timetable is half the job. Çizelge also helps with everything that changes afterwards.",
    liste: [
      {
        gorsel: "tasi-neden",
        baslik: "It tells you why not",
        metin:
          "Drag a lesson and the periods that work are marked. Where it cannot go, you see why: the teacher may be with another class, for example.",
      },
      {
        gorsel: "sigmayinca",
        baslik: "It shows a way out",
        metin:
          "Çizelge says how many hours are unplaced. Where possible, it suggests what to change; preview it, and undo it if you don’t like it.",
      },
      {
        gorsel: "bugun",
        baslik: "Who covers an absence?",
        metin:
          "Click the absent teacher’s name in the “Today” tab. For each uncovered lesson, Çizelge suggests teachers who have no class then; the weekly timetable stays the same.",
      },
      {
        gorsel: "musaitlik",
        baslik: "New availability, no rebuild",
        metin:
          "Mark the periods a teacher can no longer do. Only the lessons in those periods move; the ones you pinned stay put.",
      },
      {
        gorsel: "kurallar",
        baslik: "You set the rules",
        metin:
          "A “Required” rule is never broken. With “If possible”, Çizelge tries to keep it and bends it when it must.",
      },
    ],
    hepsi: "All features",
  },
  kagit: {
    baslik: "Everyone gets their own sheet",
    metin: "All three come from the same timetable.",
    ciktilar: [
      { ad: "carsaf", baslik: "Noticeboard" },
      { ad: "kagit-sinif", baslik: "Class" },
      { ad: "kagit-ogretmen", baslik: "Teacher" },
    ],
  },
  dahasi: {
    baslik: "There is more",
    liste: [
      {
        baslik: "Excel",
        metin: "It imports your lists of teachers, classes and lessons from Excel.",
      },
      { baslik: "5 languages", metin: "It works in Turkish, English, German, Spanish and French." },
      {
        baslik: "864 hours",
        metin:
          "Our largest test had 40 teachers, 24 classes and 864 lesson hours; all were placed.",
      },
      { baslik: "30 steps", metin: "While Çizelge is open, you can undo your last 30 actions." },
      { baslik: "Offline", metin: "After the first start, it works without the internet." },
      {
        baslik: "Keyboard",
        metin: "You do not need a mouse to move a lesson, and text enlarges to 150%.",
      },
    ],
  },
  yapmadik: {
    baslik: "What does it not do?",
    metin: "Better to know from the start.",
    liste: [
      "It does not plan option subjects or split classes into groups.",
      "It does not make duty rotas.",
      "Two people cannot work on it at the same time.",
      "It keeps no enrolment, attendance or fee records.",
      "There is no phone app.",
    ],
  },
  /** Ürün kapalıyken sorular: Yardım yayımlanmadığı için yanıtları burada yazar. */
  kapaliSorular: [
    {
      soru: "Are all lessons placed automatically?",
      yanit:
        "Usually, but we cannot promise it. In a very tight week some lessons may be left over; Çizelge then tells you how many hours remain.",
    },
    {
      soru: "Can I change the finished timetable by hand?",
      yanit: "Yes. Drag a lesson to another period; the periods that work are marked.",
    },
    {
      soru: "Where is my data kept?",
      yanit:
        "On your own computer. Your timetable, teachers’ names and phone numbers never reach us.",
    },
    {
      soru: "Is it right for us?",
      yanit:
        "It suits courses and tutoring centres with fixed weekly class lessons. Schools can also use it if they do not need option subjects, split classes or a duty rota.",
    },
  ],
  sorular: {
    baslik: "Questions",
    sirayla: ["ogretmen-degisti", "hepsi-yerlesir-mi", "deneme", "fiyat"],
    hepsi: "All questions",
    uyar: "Right for you?",
    obur: "Other Çizelge pages",
  },
};
