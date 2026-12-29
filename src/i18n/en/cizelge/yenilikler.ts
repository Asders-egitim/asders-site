// İngilizce Yenilikler sayfası (tr/cizelge/yenilikler.ts).
import type { UrunSozleri } from "../../tr/cizelge";

export const yenilikler: UrunSozleri["yenilikler"] = {
  seoBaslik: "What’s new",
  seoAciklama:
    "What changed in versions 7.1, 7.0, 6.0 and 5.0 of ASDers Çizelge: lists from Excel, step-by-step setup, the Today tab, My timetables and printing.",
  baslik: "What’s new",
  giris: "The changes in each version of ASDers Çizelge that affect your work.",
  surum: "Version",
  bekliyor: "not released yet",
  bekleyenNot: "The installation files are not available yet; for now, Çizelge runs in a browser.",
  surumler: [
    {
      surum: "7.1",
      maddeler: [
        "Tight weeks are laid out completely more often. Teachers wait fewer hours between lessons.",
        "When a timetable cannot be built, the real problem is named. “Try longer” is new.",
        "Printed timetables look better. You can choose the “Dark” colour with white text.",
        "When printing, you drag the sheet with the mouse, and you can print only the days you choose.",
        "Moving between tabs and sections is smooth. You can turn motion off in Settings.",
        "In “Today”, a busy teacher stays in the list with the reason. When a lesson’s time changes, one press moves the substitute’s entry too.",
        "Files saved with this version also open in 7.0.",
      ],
    },
    {
      surum: "7.0",
      maddeler: [
        "New name: ASDers Çizelge.",
        "The first setup is new: you choose school, course or tutoring centre; days, hours and subjects come ready.",
        "You enter the duty places; Çizelge deals out the duties.",
        "You add question hours, study periods, clubs or your own name to a teacher’s free hours.",
        "Rules change with − and +. You can also set how many lessons a class has at most per day.",
        "In the “Today” tab, the stand-in is suggested first and written once you approve.",
        "Official holidays are ready in “Calendar”.",
        "The program opens faster and the tabs change more quickly.",
        "“Take from Excel” is new: lists of teachers, classes, lessons and unavailable days come from a file. An Excel template is there too.",
        "Printing has four looks and three colour choices. You can hide empty days and periods and add a note at the foot of the sheet.",
        "When a lesson does not fit, Çizelge shows any reason it finds and what you can do, on one screen. Try a suggestion first and see how the week would look.",
        "For the first 7 days everything is open; after that a licence file is needed. Your data is never locked.",
        "A file saved with this version does not open in older versions.",
      ],
    },
    {
      surum: "6.0",
      maddeler: [
        "The “Today” tab is new. Click the name of an absent teacher and Çizelge suggests who could take each uncovered lesson.",
        "The “My timetables” screen is new. All your timetables, their earlier states and anything deleted in the last 30 days are in one place.",
        "You can move a lesson without dragging: click the lesson, then its new period.",
        "If building again places fewer lesson hours, your old timetable is kept.",
      ],
    },
    {
      surum: "5.0",
      maddeler: [
        "Each day can have its own times and number of lessons. Ready-made lesson times were added for tutoring centres, high schools and middle schools.",
        "All classes or all teachers print on a single sheet (A3 or A4). A room timetable, a logo and a space for a signature were added.",
        "Export to Excel and CSV files was added.",
        "“Send” shows whose message you opened and when; you can send only to people whose timetable changed.",
        "A deleted timetable can be brought back for 30 days.",
      ],
    },
  ],
  guncellemeBaglanti: "Getting a new version",
};
