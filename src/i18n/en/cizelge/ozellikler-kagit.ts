// İngilizce Özellikler: listeler, gün ve saatler, kâğıtlar, saklama, erişilebilirlik, dil ve ölçek
// (tr/cizelge/ozellikler-kagit.ts).
import type { Bolum } from "../../tr/cizelge/ozellik-tip";
import { basimOlcusu } from "./surum-sozu";

export const kagitBolumleri: readonly Bolum[] = [
  {
    kimlik: "dersler",
    baslik: "“Teachers” and “Classes”",
    ozet: "Each lesson is a row: class, teacher, hours a week. You can hand a lesson over to another teacher.",
    maddeler: [
      [
        "Lesson row",
        "Each lesson is a row: which class, which teacher, how many hours a week and how they are split over the days.",
      ],
      [
        "Handing over",
        "You can hand a lesson over to another teacher. Periods that suit the new teacher stay in place; the others go back to the lessons not placed. Before you hand it over, Çizelge tells you how many hours that will be.",
      ],
      ["Two subjects", "A teacher can have two subjects."],
      [
        "Teacher’s page",
        "A teacher’s page brings together their weekly timetable, extra periods, lessons and rules.",
      ],
      ["Room", "You give each class its own room or leave it blank."],
    ],
    son: ["A lesson cannot have two teachers, and a class cannot be split into groups."],
  },
  {
    kimlik: "okul",
    baslik: "Days, hours, holidays",
    ozet: "You set the teaching days and hours. Any day can have its own times.",
    maddeler: [
      [
        "Days",
        "You choose any of the seven days of the week. At first setup, a course or tutoring centre starts with Tuesday to Sunday, a school with Monday to Friday. A day can have 1 to 16 lessons.",
      ],
      [
        "Hours",
        "You enter the lesson length, the breaks, the lunch break and the time of the first lesson. Any day can have its own times. There are ready-made times for “Tutoring centre”, “High school” and “Middle school”; they follow common school hours in Türkiye.",
      ],
      [
        "Holidays",
        "When you use Çizelge in Turkish, “Calendar” lists Türkiye’s official holidays. Ticked days are holidays. If a year’s religious feast dates are not stored, Çizelge says so. Add those and other holidays with “Add holiday”.",
      ],
      ["Outside Türkiye", "You enter your own holidays by hand."],
      [
        "Duty",
        "In the “School” tab open “Duty” and enter the places with “Add a duty place”. “Deal out duties” shares them as evenly as possible; the ones you placed stay.",
      ],
    ],
  },
  {
    kimlik: "derslik",
    baslik: "Rooms and where a lesson takes place",
    ozet: "Assign a lesson that needs a laboratory, for example, to that place. Two lessons never share a room in the same period.",
    maddeler: [
      [
        "Room type",
        "In the “School” tab, under “Rooms”, you choose a “Type” such as “Laboratory”, “Sports hall” or “Workshop”. “Another type…” lets you add your own.",
      ],
      [
        "Where the lesson is",
        "Under “Where” you choose “In the class’s room”, a room, a type or “One of several rooms…”. You do this in “Subjects” or in “Edit lesson”.",
      ],
      [
        "Building",
        "Çizelge picks an available room and never puts two lessons in one room in the same period. It tells you if there is not enough space. A lesson cannot use two rooms at once.",
      ],
      [
        "Room limit",
        "If the room list is empty and you enter a number at “How many classrooms do you have?”, that many rooms are opened. No more lessons than that take place in one period.",
      ],
      ["On paper", "The teacher’s sheet also shows the room."],
    ],
  },
  {
    kimlik: "excel",
    baslik: "“Take from Excel”",
    ozet: "You can import lists of teachers, classes, lessons and unavailable days. A finished timetable cannot be imported.",
    maddeler: [
      [
        "Where",
        "The “Take from Excel” button is in the “Teachers” and “Classes” tabs. You choose your file or paste what you copied from a table. You can also download a list from Google Sheets as an Excel file and import it.",
      ],
      [
        "What is imported",
        "Teachers, classes, lessons and unavailable days. The file can be up to 5 MB and 5000 rows, and must not have a password.",
      ],
      [
        "Template",
        "From the same window you can download an Excel file with the columns ready (a template). The button says “Download the empty Excel template” if you have not entered anything yet. Otherwise it says “Download your lists as Excel”, and the file comes with your data. Gender, phone and email can stay blank.",
      ],
      [
        "Summary",
        "Before importing, you see how many entries are new, how many will change and how many stay the same. None of your entries are deleted. One press of “Undo” puts everything back.",
      ],
      [
        "Finished timetable",
        "A finished timetable cannot be imported; you place the lessons in ASDers Çizelge. If today’s periods are to stay the same, place the lessons by hand: a lesson placed by hand is pinned.",
      ],
    ],
    tablo: {
      baslik: "What is in the template",
      sutunlar: ["Columns", "Example row"],
      satirlar: [
        [
          "Teachers",
          "Full name, Short name, Subject, Second subject, Gender, Phone, E-mail",
          "Ayşe Yılmaz, AY, Mathematics",
        ],
        ["Classes", "Class, Room", "12-A, 1"],
        [
          "Lessons",
          "Class, Teacher, Subject, Weekly hours, Split",
          "12-A, Ayşe Yılmaz, Mathematics, 5, 2+2+1",
        ],
        [
          "Days not available",
          "Teacher, and a column for each teaching day",
          "Ayşe Yılmaz; Tuesday: closed; Thursday: 3, 4",
        ],
      ],
    },
    son: [
      "The template also has a page called “How to fill it in”. A box you leave blank does not delete what is already stored.",
    ],
    ayrintilar: [
      {
        baslik: "Details: file types it reads",
        paragraflar: ["It reads .xlsx, .xlsm, .xls, .ods, .csv and .tsv files."],
      },
    ],
  },
  {
    kimlik: "yazdir",
    baslik: "“Print and send”",
    ozet: "Print, save PDFs or send to teachers one by one.",
    gorsel: "kagit-sinif",
    maddeler: [
      [
        "Sheets",
        "You print the timetables of teachers, classes and rooms, with 1, 2 or 4 on a sheet of A4. The bell chart can be printed too. The class sheet goes on the classroom door; a teacher’s sheet shows only their own lessons.",
      ],
      [
        "On one sheet",
        "Under “On one sheet”, “One sheet” puts all classes or all teachers on a single landscape page. The paper is A3 or A4. In a narrow box, the text of a one-hour lesson is printed sideways.",
      ],
      ["How much fits", basimOlcusu],
      [
        "Look",
        "There are four looks: “Classic”, “Plain”, “Wall” and “Cards”. The colour is “Full”, “Light”, “Dark” or “Black and white”. You can hide empty days and periods.",
      ],
      [
        "Top and foot of the sheet",
        "You can add your school or centre’s name and logo, a start date, a space for a signature and a note at the foot. You see the sheet on screen before you print.",
      ],
      [
        "PDF",
        "In “Send”, the “A4 PDF” button in a row prepares that person’s PDF file, which also opens on a phone. “Save all the PDFs” prepares everyone’s. There are no picture files (PNG, JPG).",
      ],
      [
        "WhatsApp group",
        "There is no ready “A4 PDF” button for the all-classes sheet. If you want to post a single file, choose “One sheet”, press “Print” and select “Save as PDF” in the print window. You add that file to the group yourself.",
      ],
      [
        "Sending one by one",
        "“Send one by one” brings up the teachers in turn: for each it saves the PDF and opens WhatsApp or an email. You attach the file and send it yourself.",
      ],
      [
        "Only those that changed",
        "Have you sent timetables from ASDers Çizelge before? Then you can select the teachers whose timetable has changed since and send the new one only to them.",
      ],
      [
        "To parents",
        "In “Send”, press “A4 PDF” in the row of the class; you send the file to parents yourself. Çizelge does not send messages to parents by itself.",
      ],
      [
        "Excel",
        "“Download Excel file” exports the week, the list of lessons and the teachers’ hours to Excel.",
      ],
    ],
  },
  {
    kimlik: "programlarim",
    baslik: "“My timetables”: earlier states and a new term",
    ozet: "In a new term your lists stay and the timetable is cleared. A deleted timetable can be restored for 30 days.",
    maddeler: [
      [
        "More than one timetable",
        "In the “File” menu choose “New timetable…”, then “New term”. Teachers, classes, lessons and rules stay; the timetable is cleared. Your old timetable stays as it is.",
      ],
      [
        "Earlier states",
        "With “Look at earlier states…” you take a timetable back to how it was on one of the last 7 days you worked on it.",
      ],
      ["Deleted", "A timetable you delete stays under “Deleted” for 30 days; you can restore it."],
      [
        "Another computer",
        "“Back up…” in the “File” menu saves your timetable to a file. If you tick “Put in all my timetables”, they all go into the same file.",
      ],
    ],
  },
  {
    kimlik: "klavye",
    baslik: "Keyboard and screen reader",
    ozet: "You do not need a mouse to move a lesson. You can enlarge the text to 150%.",
    maddeler: [
      [
        "Getting around and moving",
        "You move through the week with the arrow keys. T picks up a lesson (press P first if it is pinned), the arrows carry it, Enter drops it, Esc cancels. Enter on a lesson in the week opens its menu; it also picks up a lesson that is not placed.",
      ],
      [
        "Display",
        "You can enlarge the text to 150%. There are “High contrast” (a clearer difference between text and background) and “Dark” options. You can reduce or switch off motion on the screen.",
      ],
      [
        "Beyond colour",
        "We try not to rely on colour alone: lesson boxes carry a name or abbreviation, and closed periods are also hatched.",
      ],
    ],
    ayrintilar: [
      {
        baslik: "List of shortcuts",
        paragraflar: [
          "P pins a lesson; Delete takes it out of the week and puts it with the lessons not placed. Ctrl+Z undoes, Ctrl+Y redoes. Alt with a number from 1 to 6 opens that tab. Ctrl+K opens the “Search and do” box, and a question mark (?) opens the list of all shortcuts.",
        ],
      },
    ],
    son: [
      "We prepared the buttons and on-screen messages so that a screen reader (a program that reads the screen aloud) can announce them. But we have not yet tested with a real screen reader. If you use one, check it during the 7-day trial and tell us where you get stuck.",
    ],
  },
  {
    kimlik: "dil",
    baslik: "Works in five languages",
    ozet: "It works in Turkish, English, German, Spanish and French. Sheets are printed in the language you choose.",
    son: [
      "Çizelge works in Turkish, English, German, Spanish and French. Sheets are printed in the language you choose; names you type are not translated. A centre outside Türkiye can choose its teaching days and use Çizelge in its own language.",
      "At first the language is that of your device; if that is not one of the five, Çizelge opens in English. You change it with “Language” in the “View” section of “Settings and help”. The Windows installation window is in Turkish only.",
    ],
  },
  {
    kimlik: "olcek",
    baslik: "Up to how many teachers?",
    ozet: "There is no set limit. We tried 120 made-up schools of 5 to 50 classes; 108 were completed.",
    maddeler: [
      [
        "The school from “Load the sample school”",
        "25 teachers, 20 classes, 433 lesson hours a week. This button starts the 7-day trial; “Look at a sample school” does not.",
      ],
      [
        "A made-up centre",
        "40 teachers, 24 classes, 24 rooms, 864 lesson hours a week. We built it with version 5.0 of Çizelge, with data for a made-up centre, on our own computer; every lesson was placed, and it took a few seconds.",
      ],
      [
        "Larger schools",
        "We prepared 120 made-up schools that we knew could be completed, with 5 to 50 classes. Çizelge completed 108; in the others some lessons were left over.",
      ],
    ],
    son: [
      "We have no results for schools above 50 classes. If closed periods are very tight, building takes longer and some lessons may not be placed. If yours is larger than this, try it with your own data before you decide.",
    ],
  },
];
