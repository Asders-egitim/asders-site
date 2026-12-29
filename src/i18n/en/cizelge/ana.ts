// İngilizce ürün ana sayfası; bölümler Türkçesiyle aynı (tr/cizelge/ana.ts).

import type { UrunSozleri } from "../../tr/cizelge";
import { denemeSozu } from "../iletisim";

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
    indir: "Download",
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
        gorsel: "sigmayinca",
        baslik: "It suggests a fix",
        metin:
          "Çizelge says how many hours are unplaced. Where possible, it suggests what to change; preview it, and undo it if you don’t like it.",
      },
      {
        gorsel: "tasi-neden",
        baslik: "It tells you why not",
        metin:
          "Drag a lesson and the periods that work are marked. Where it cannot go, you see why: the teacher may be with another class, for example.",
      },
      {
        gorsel: "bugun",
        baslik: "Who covers an absence?",
        metin:
          "Click the absent teacher’s name in the “Today” tab. For each uncovered lesson, Çizelge suggests teachers who have no class then; the weekly timetable stays the same.",
      },
      {
        gorsel: "kurallar",
        baslik: "You set the rules",
        metin:
          "A “Required” rule is never broken. With “If possible”, Çizelge tries to keep it and relaxes it only when it has to.",
      },
    ],
    hepsi: "All features",
  },
  kagit: {
    baslik: "A timetable for everyone",
    metin: "All three come from the same timetable.",
    ciktilar: [
      { ad: "carsaf", baslik: "Noticeboard" },
      { ad: "kagit-sinif", baslik: "Class" },
      { ad: "kagit-ogretmen", baslik: "Teacher" },
    ],
  },
  dahasi: {
    baslik: "And there’s more",
    liste: [
      {
        baslik: "433 lessons",
        metin: "Our sample school, 25 teachers and 20 classes, took a few seconds.",
      },
      { baslik: "Bells", metin: "Bell times for each day, holidays and half days." },
      {
        baslik: "Rules",
        metin: "Limit lessons a day and days a week, for everyone or one teacher.",
      },
      {
        baslik: "Availability",
        metin: "If a teacher’s days change, you move only the affected lessons.",
      },
      {
        baslik: "Rooms",
        metin: "Pick a room type, such as a laboratory, and see how full rooms are.",
      },
      {
        baslik: "Month end",
        metin: "See who covered lessons and who was absent.",
      },
    ],
    kisa: [
      "5 languages",
      "Excel export",
      "Works offline",
      "Keyboard control",
      "Dark mode",
      "Logo and signature",
    ],
  },
  /** Yol haritası (ADR 0026): tarih ve sürüm numarası yazılmaz, her madde sözdür. "Şimdi" tek iştir, "Sonra" sıralıdır. */
  sirada: {
    baslik: "What’s next?",
    metin: "None of this exists yet. We will build it in this order, without dates.",
    simdi: {
      ad: "Now",
      baslik: "Cloud backup",
      rozet: "In progress",
      metin:
        "A backup will also be kept online. If your computer breaks, you will restore it from there.",
    },
    sonra: {
      ad: "Later",
      liste: [
        {
          baslik: "Account and licence",
          metin:
            "You will be able to sign in by e-mail; your licence will come automatically. One screen will show your devices and last backup.",
        },
        {
          baslik: "Sync",
          metin:
            "Changes made at home will reach work. Two people will not be able to edit at once.",
        },
        {
          baslik: "On teachers’ phones",
          metin: "Teachers will see their week through a link. You will e-mail everyone in one go.",
        },
        {
          baslik: "Branches and roles",
          metin: "Head office will see every branch together. You will choose who sees what.",
        },
        {
          baslik: "Large schools",
          metin: "You will split a class, join two classes and place option subjects.",
        },
      ],
    },
    dahaSonra: {
      ad: "Further ahead",
      metin: "One-to-one, study sessions, mock exams, overtime.",
    },
    degismez: {
      baslik: "What will not change",
      liste: [
        "Çizelge will keep working offline.",
        "The cloud will be optional.",
        "The backup will be encrypted on your device; we will not see the teachers’ names in it.",
      ],
    },
  },
  indirme: {
    baslik: "Download it or open it in your browser",
    metin: "Çizelge is made for computers. Choose what suits you.",
    bekliyor:
      "Çizelge is made for computers. You cannot download it yet; we are preparing the files.",
    sizin: "Your computer",
    windows: {
      baslik: "Windows",
      metin: "Installs on your computer and works offline.",
    },
    linux: { baslik: "Linux", metin: "A single file to download; no installation." },
    tarayici: {
      baslik: "Browser and Mac",
      metin: "Opens in Chrome or Edge; no installation.",
    },
    ayrinti: "Installation steps and other files",
  },
  /** Ürün kapalıyken sorular: Yardım yayımlanmadığı için yanıtları burada yazar. */
  kapaliSorular: [
    {
      soru: "Is it right for us?",
      yanit:
        "It suits course providers and tutoring centres with fixed weekly class lessons. Schools can also use it if they do not need option subjects or split classes. If you enter your duty places, it also deals out the duties.",
    },
    {
      soru: "Do I have to pay for it?",
      yanit: denemeSozu,
    },
    {
      soru: "Are all lessons placed automatically?",
      yanit:
        "Usually, but we cannot promise it. In a very tight week some lessons may be left over; Çizelge then tells you how many hours remain.",
    },
    {
      soru: "Can I change the finished timetable by hand?",
      yanit: "Yes. Drag a lesson to another period; the periods that work are marked.",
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
