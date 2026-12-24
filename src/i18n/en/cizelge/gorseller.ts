// Ekran görüntülerinin İngilizce sözleri (tr/cizelge/gorseller.ts). Görüntüler şimdilik Türkçe arayüzdendir: alt metin
// görüneni İngilizce anlatır, ekranda yazmayan İngilizce düğme adını tırnak içinde vermez.
import type { GorselSozleri } from "../../tr/cizelge/gorseller";

export const gorseller: GorselSozleri = {
  ortakNot: "The names on the screens are examples.",
  dilNotu: "Screenshots show the Turkish interface.",
  yanCevir: "Turn your phone sideways, or enlarge and scroll with your finger.",
  pencere: {
    buyut: "Enlarge",
    tamaminiGor: "Full view",
    kapat: "Close",
    sigdir: "Fit to screen",
    gercekBoy: "Enlarge",
    kaydirSozu: "Scroll with your finger",
  },
  sahneler: {
    hafta: {
      ad: "Weekly timetable screenshot",
      cerceve: "ekran",
      alt: "A finished weekly timetable with one class per row. On Saturday the first class has Biology with Avcı, Mathematics with Uçar and Chemistry with Koç.",
      altyazi: "The weekend of a finished timetable: a lesson in each box, a class in each row.",
      buyukAlt:
        "The timetable screen: the Friday, Saturday and Sunday lessons of seven classes, with a message at the top that the timetable is done.",
    },
    "tasi-neden": {
      ad: "Moving a lesson screenshot",
      cerceve: "ekran",
      alt: "The timetable screen while a History lesson is dragged on Tuesday. The message at the top says that Nuray Eren is with another class in period 5.",
      altyazi: "If a lesson cannot go to that period, Çizelge says why at the top.",
      buyukAlt:
        "The whole timetable screen, Tuesday to Thursday, while a lesson is dragged; the message at the top says that Nuray Eren is with another class on Tuesday in period 5.",
    },
    musaitlik: {
      ad: "Availability table screenshot",
      cerceve: "ekran",
      alt: "The availability table: one teacher per row, one day per column. For example, Tuesday is closed for Ayşe Uçar and Wednesday for Elif Avcı.",
      altyazi: "Which teacher is not available on which day, in one table.",
      buyukAlt:
        "The availability table: six days for 13 teachers. Saturday and Sunday are closed for Murat Ünal; Filiz Esen comes only in the morning on Wednesday.",
    },
    kurallar: {
      ad: "Rules screenshot",
      cerceve: "ekran",
      alt: "The rules: the rule that a teacher takes at most 5 lessons in a row is switched on. Of its three settings (off, if possible, required), required is selected.",
      altyazi:
        "You set a rule to “Off” (not used), “If possible” or, for most rules, “Required”; you also choose the number.",
      buyukAlt:
        "The rules section on the right of the timetable screen: each rule is one sentence; the active rule is set to required.",
    },
    sigmayinca: {
      ad: "Lesson that does not fit screenshot",
      cerceve: "ekran",
      alt: "The panel for lessons that did not fit: 167 of 171 hours are placed, 4 are not. Below are the reason, a suggestion that Murat Ünal come 4 more hours on Thursday, and a button to try it.",
      altyazi:
        "The reason and suggestions Çizelge could find for a lesson that does not fit, side by side. MÜ: Murat Ünal.",
      buyukAlt:
        "The panel for lessons that did not fit: the reason and three tested ways out, above the weekly timetable and the 4 hours not placed.",
    },
    bugun: {
      ad: "Today tab screenshot",
      cerceve: "ekran",
      alt: "The list of uncovered lessons: Sevgi Işık takes lessons 3, 4 and 5 of the absent Hasan Kaya, Nuray Eren takes lesson 6. Under each name it says whether the subject is the same.",
      altyazi: "The “Today” tab: who takes each lesson of the absent teacher.",
      buyukAlt:
        "The screen for today: Hasan Kaya marked absent on the left, the teachers taking his four lessons on the right.",
    },
    "bugun-gonder": {
      ad: "List for the day screenshot",
      cerceve: "ekran",
      alt: "The window for sending the list: lines such as Sevgi Işık instead of Hasan Kaya, and buttons to print, to email and to copy for WhatsApp.",
      altyazi: "You copy the list for the day for WhatsApp, email it or print it.",
      buyukAlt:
        "The window for sending the list, on top of the screen for today: the list of four lessons and the buttons for sending it.",
    },
    "kagit-ogretmen": {
      ad: "Teacher’s sheet screenshot",
      cerceve: "kagit",
      alt: "The weekly timetable of Ayşe Uçar: on Wednesday, one class in room 101 from 10:00 to 11:40 and another in room 102 from 11:50 to 13:30.",
      altyazi: "The sheet a teacher receives: day, time, class and room.",
      buyukAlt:
        "The whole weekly sheet of Ayşe Uçar; a note at the foot asks teachers to be in class 10 minutes before the lesson.",
    },
    "kagit-sinif": {
      ad: "Class sheet screenshot",
      cerceve: "kagit",
      alt: "A class timetable: from 10:00 to 11:40, Turkish on Tuesday, Mathematics on Wednesday and Physics on Thursday. Teachers’ initials are under the subjects.",
      altyazi: "The weekly timetable for the classroom door.",
      buyukAlt:
        "The whole weekly sheet of one class; the teachers’ full names are written at the foot.",
    },
    carsaf: {
      ad: "Noticeboard sheet screenshot",
      cerceve: "kagit",
      alt: "The sheet with all classes: classes in rows, days and lesson hours in columns. On Tuesday the first class has Turkish, History, Physics and Chemistry, each with the teacher’s initials.",
      altyazi: "The week of every class on one page.",
      buyukAlt:
        "The weekly timetable of all classes: the Tuesday to Sunday lessons of seven classes on one page.",
    },
    "kagit-telefon": {
      ad: "PDF on a phone screenshot",
      cerceve: "kagit",
      alt: "The weekly timetable of Ayşe Uçar on a phone: on Wednesday, one class in room 101 from 10:00 to 11:40, another in room 102 from 11:50 to 13:30, then a study period.",
      altyazi: "The PDF a teacher reads on a phone.",
      buyukAlt:
        "The weekly timetable of Ayşe Uçar prepared for a phone: the days one below the other, with time, class and room for each lesson.",
    },
    "ilk-acilis": {
      ad: "First screen screenshot",
      cerceve: "ekran",
      alt: "The first setup screen: two choices, starting from your head or paper, or from a list on the computer. Below are the five setup steps and a button to look at an example school.",
      altyazi:
        "The first time you open it: start entering your data or look at the example school.",
      buyukAlt:
        "The first setup screen: two choices side by side with a sample weekly timetable above. Below are five steps and a button to look at an example school.",
    },
    "sihirbaz-ogretmen": {
      ad: "Teachers step screenshot",
      cerceve: "ekran",
      alt: "The setup step for teachers: Kemal Acar is typed in the name box, with subject buttons such as Mathematics, Geometry and Physics below.",
      altyazi: "Type a teacher’s name and press their subject to add them to the list.",
      buyukAlt:
        "The setup step for teachers: 3 teachers have been added, Ayşe Uçar, Hasan Kaya and Murat Ünal, each marked as coming every day.",
    },
  },
};
