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
      alt: "Filiz Esen’s availability table: one day per row, one lesson period per column. All periods are closed on Tuesday and Thursday.",
      altyazi: "The days and periods a teacher cannot come, in one table.",
      buyukAlt:
        "The teachers screen: the list on the left, Filiz Esen’s week in the middle, details and rules on the right.",
    },
    kurallar: {
      ad: "Rules screenshot",
      cerceve: "ekran",
      alt: "The rules: the rule for a teacher’s lessons in a row is open and set to 5. Of its three settings (off, if possible, required), required is selected.",
      altyazi:
        "You set a rule to “Off” (not used), “If possible” or, for most rules, “Required”; you also choose the number.",
      buyukAlt:
        "The rules section on the right of the timetable screen: each rule has its name, state and number; one rule is set to required.",
    },
    sigmayinca: {
      ad: "Lesson that does not fit screenshot",
      cerceve: "ekran",
      alt: "The box for lessons that did not fit: 167 of 171 hours are placed, 4 are not. Below are the reason, a button to fix the rule and ways out.",
      altyazi:
        "The reason and suggestions Çizelge could find for a lesson that does not fit, side by side. MÜ: Murat Ünal.",
      buyukAlt:
        "The box for lessons that did not fit: the reason and tested ways out, above the weekly timetable and the 4 hours not placed.",
    },
    bugun: {
      ad: "Today tab screenshot",
      cerceve: "ekran",
      alt: "Hasan Kaya is absent: his four lessons show as uncovered, with suggested teachers in the boxes. A button at the top approves the suggestions.",
      altyazi:
        "The “Today” tab: suggestions come for the uncovered lessons and are written once you approve.",
      buyukAlt:
        "The screen for today: Hasan Kaya ticked on the left, his uncovered lessons and the suggestions in the middle, the people to tell on the right.",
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
      buyukAlt: "The whole weekly sheet of Ayşe Uçar: days in rows, lesson periods in columns.",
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
      alt: "The first screen: it asks the name of the school, offers school, course or tutoring centre, and has buttons to look at a sample school or start.",
      altyazi:
        "The first time you open it: start with your centre’s name or look at the sample school.",
      buyukAlt:
        "The first setup screen: the step names at the top, the kind and name of the centre in the middle, the start button at the bottom.",
    },
    "sihirbaz-ogretmen": {
      ad: "Teachers step screenshot",
      cerceve: "ekran",
      alt: "The setup step asking who teaches what: Ayşe Uçar is entered for Mathematics, Kemal Acar for Geometry, Murat Ünal for Physics.",
      altyazi: "Type a teacher’s name in the subject’s row and press Enter.",
      buyukAlt:
        "The setup step for teachers: one row per subject, with the name of the teacher who gives it.",
    },
  },
};
