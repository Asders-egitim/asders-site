// İngilizce Yenilikler sayfası (tr/cizelge/yenilikler.ts).
import type { UrunSozleri } from "../../tr/cizelge";

export const yenilikler: UrunSozleri["yenilikler"] = {
  seoBaslik: "What’s new",
  seoAciklama:
    "What changed in versions 7.0, 6.0 and 5.0 of ASDers Çizelge: lists from Excel, step-by-step setup, the Today tab, My timetables and printing.",
  baslik: "What’s new",
  giris: "The changes in each version of ASDers Çizelge that affect your work.",
  surum: "Version",
  bekliyor: "not released yet",
  bekleyenNot: "The installation files are not available yet; for now, Çizelge runs in a browser.",
  surumler: [
    {
      surum: "7.0",
      maddeler: [
        "New name: ASDers Çizelge, formerly Mozaik. You will see the old name on downloaded files, on the desktop icon and at the end of the licence file name (.mozaik-lisans).",
        "The first time you open it, Çizelge takes you through setup: days, hours, teachers, classes, lessons. If you take your list from Excel, it asks about days and hours once, at the end. Then you press “Build the timetable”.",
        "“Take from Excel” is new: lists of teachers, classes, lessons and unavailable days come from a file. An Excel template is there too.",
        "Printing has four looks and three colour choices. You can hide empty days and periods and add a note at the foot of the sheet.",
        "You can zoom in on the print preview. Each lesson’s time is in its own box.",
        "When a lesson does not fit, Çizelge shows any reason it finds and what you can do, on one screen. Try a suggestion first and see how the week would look.",
        "The “Monthly report” also counts how many days a teacher was absent.",
        "A file saved with this version does not open in older versions.",
      ],
    },
    {
      surum: "6.0",
      maddeler: [
        "The “Today” tab is new. Press the name of an absent teacher and Çizelge suggests who could take each uncovered lesson.",
        "The “My timetables” screen is new. All your timetables, their earlier states and anything deleted in the last 30 days are in one place.",
        "You can move a lesson without dragging: press the lesson, then its new period.",
        "If building again places fewer lesson hours, your old timetable is kept.",
      ],
    },
    {
      surum: "5.0",
      maddeler: [
        "This version was released under the name Mozaik.",
        "Each day can have its own times and number of lessons. Ready-made lesson times were added for tutoring centres, high schools and middle schools.",
        "All classes or all teachers print on a single sheet (A3 or A4). A room timetable, a logo and a space for a signature were added.",
        "Export to Excel and CSV files was added.",
        "“Send” shows whose message you opened and when; you can send only to people whose timetable changed.",
        "A deleted timetable can be brought back for 30 days.",
      ],
    },
  ],
  guncellemeBaglanti: "How do you get a new version?",
};
