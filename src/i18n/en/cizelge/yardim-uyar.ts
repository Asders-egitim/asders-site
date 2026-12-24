// İngilizce Yardım: "ASDers Çizelge kurumuma uyar mı?" (tr/cizelge/yardim-uyar.ts).
import type { YardimBolumu } from "../../tr/cizelge/yardim-tip";
import { okulKapsami, uygunDegil, yapmaz } from "./yapmaz";

const MUSAITLIK = { ad: "The “Availability” table", yol: "cizelge/ozellikler/#musaitlik" };

export const uyarMi: YardimBolumu = {
  kimlik: "uyar-mi",
  baslik: "Does ASDers Çizelge suit us?",
  giris: `It suits tutoring and study centres with fixed weekly classes. ${okulKapsami} Weekend lessons and teachers who also work elsewhere are not a problem.`,
  uymaz: { baslik: "If you need any of these, it does not suit you", maddeler: uygunDegil },
  sorular: [
    {
      kimlik: "okul",
      soru: "Can a school use it?",
      acik: true,
      yanit: [
        "Yes, if you do not need elective subjects, split classes or a duty rota. You choose the teaching days. There are ready-made times for “High school” and “Middle school”, based on common hours in Türkiye.",
        "It does not merge classes or arrange lessons with two teachers. If your week depends on these, it does not suit you.",
      ],
    },
    {
      kimlik: "neyi-yapmaz",
      soru: "What does ASDers Çizelge not do?",
      yanit: ["No split classes, elective subjects, duty rota or working together. Also:"],
      sirasiz: true,
      maddeler: yapmaz,
    },
    {
      kimlik: "karma",
      soru: "We offer classes, one-to-one lessons and workshops.",
      yanit: [
        "It suits your class lessons. There is no separate section for one-to-one lessons. A workshop held in one room at fixed hours is entered like a class. Try it with your class lessons during the 7-day trial; for one-to-one lessons, write to us and we will look at it together.",
      ],
      baglanti: { ad: "Write to us", yol: "iletisim/?konu=baska" },
      ara: "mixed group one-to-one private lessons art workshop music",
    },
    {
      kimlik: "iki-sube",
      soru: "We have two branches. Does it suit us?",
      yanit: [
        "Yes, if each branch makes its own timetable on its own computer. No, if you want to manage them all from one place: there is no shared screen, and no reports, accounts or permissions.",
        "It cannot see a clash for a teacher who works at both; you close those periods yourself in each timetable.",
      ],
      baglanti: { ad: "More than one branch?", yol: "cizelge/lisans/#subeler" },
      ara: "two branches sites locations campuses",
    },
    {
      kimlik: "buyuk-okul",
      soru: "I have a large school. Can ASDers Çizelge cope?",
      yanit: [
        "If you need elective subjects, split classes or a duty rota, no; it does not suit you. If not, try it with your own lists; our largest test had 40 teachers and 24 classes.",
      ],
      ara: "big school secondary",
    },
    {
      kimlik: "kucuk-kurum",
      soru: "We are small. Is it too much for us?",
      yanit: [
        "A study centre with 5 teachers can use it too. With few teachers, your lists are short; you can leave rules and rooms blank. The 7-day trial with your own lists will show whether it is useful to you.",
      ],
      ara: "small centre few teachers",
    },
    {
      kimlik: "etut",
      soru: "We are a study centre. Does it suit us?",
      yanit: [
        "For your classes, yes; for booking one-to-one study sessions for students, no. Çizelge places fixed weekly class lessons and sets aside a teacher’s study periods.",
      ],
      ara: "homework club after school",
    },
    {
      kimlik: "birebir",
      soru: "We teach one-to-one. Does it suit us?",
      yanit: [
        "Çizelge is made for class lessons; it has no separate section for one-to-one lessons and does not enter a one-off catch-up lesson on another day.",
      ],
      baglanti: {
        ad: "If you also teach classes, look here",
        yol: "cizelge/yardim/#karma",
      },
      ara: "private tuition tutor individual",
    },
    {
      kimlik: "tek-basina",
      soru: "I give private lessons on my own. Does it suit me?",
      yanit: [
        "Çizelge is made for schools and centres; if you teach on your own, you will not find student, fee or catch-up tracking.",
        "A licence is made out to a school or centre. If you have none, write to us and we will look at it together.",
      ],
      ara: "private tutor freelance self-employed",
    },
    {
      kimlik: "muzik-resim",
      soru: "We are a music or art school. Does it suit us?",
      yanit: [
        "A workshop held in one room at fixed hours is entered like a class. If “Art” is not among the subject buttons, add it with “Other…”.",
        "If a lesson takes place in a certain room, such as a piano room, choose it as the lesson’s place. A lesson cannot use two rooms at once.",
      ],
      ara: "art studio music school piano dance",
    },
    {
      kimlik: "aksam-hafta-sonu",
      soru: "We teach evenings and weekends. Does it suit us?",
      yanit: [
        "Yes. You enter the teaching days and hours yourself; evenings are fine, and weekends can have their own times.",
        "For students who are at school during the day, close the daytime periods in the “Availability” table in the “Classes” tab; no lessons go there.",
      ],
      baglanti: MUSAITLIK,
      ara: "evening course weekday evening saturday sunday after school",
    },
    {
      kimlik: "dil-kursu",
      soru: "We are a language school. Does it suit us?",
      yanit: [
        "Çizelge places your evening and weekend classes and teachers who also work elsewhere. You cannot give each class its own lesson length; you can only change the length day by day.",
      ],
      ara: "part-time evening group english language course weekend",
    },
    {
      kimlik: "halk-egitim",
      soru: "We are a council or adult education centre. Does it suit us?",
      yanit: [
        "Yes, for courses at fixed weekly hours, evenings included. Each group is a class in Çizelge; a lesson that needs a workshop is tied to it. If an instructor changes, you hand the lesson over.",
        "No, if you need to merge or split classes or make a duty rota. Travel time between buildings is not counted.",
      ],
      baglanti: { ad: "Request a licence", yol: "cizelge/lisans/#yaz" },
      ara: "community college municipal vocational craft course evening public purchasing invoice",
    },
    {
      kimlik: "yurt-disi",
      soru: "Can it be used outside Türkiye?",
      yanit: [
        "Yes. Çizelge works in Turkish, English, German, Spanish and French, and sheets are printed in that language. You choose the teaching days. The ready-made holiday list covers only Türkiye and appears only in Turkish; you enter other holidays by hand.",
      ],
      ara: "abroad country international england germany language english",
    },
    {
      kimlik: "kac-ogretmen",
      soru: "Up to how many teachers can it handle?",
      yanit: [
        "Çizelge has no set limit. Our largest test (Çizelge 5.0, data for a made-up centre) had 40 teachers, 24 classes and 864 lesson hours; all were placed. We have not measured anything larger; if you are bigger, try your own lists first.",
      ],
      ara: "how many teachers classes limit maximum",
    },
  ],
};
