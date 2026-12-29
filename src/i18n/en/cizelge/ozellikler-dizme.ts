// İngilizce Özellikler: haftayı dizme, elle taşıma, kurallar ve günlük işler (tr/cizelge/ozellikler-dizme.ts).
import type { Bolum } from "../../tr/cizelge/ozellik-tip";

/** Kuralın sayısı nereden gelir (tablonun son sütunu). */
const OGRETMENE = "Whole school; can differ per teacher";

export const dizmeBolumleri: readonly Bolum[] = [
  {
    kimlik: "program",
    baslik: "Build the timetable",
    ozet: "Press “Build the timetable”; Çizelge places the lessons by your rules.",
    gorsel: "hafta",
    maddeler: [
      [
        "Building",
        "“Place the rest” places the remaining lessons by your rules. When the timetable is empty, this button is called “Build the timetable”.",
      ],
      [
        "Stopping and pinning",
        "You can stop while it is building. Lessons you have pinned do not move. If a lesson fits no other way, lessons you have not pinned may change places; Çizelge tells you.",
      ],
      [
        "Idle periods",
        "Once the lessons are placed, Çizelge tries to reduce idle periods for teachers and classes. Some may still be left.",
      ],
      [
        "Building again",
        "The “Rebuild timetable” button first asks “Lay the whole timetable out again?”. If you agree, the lessons you have not pinned are placed afresh. If fewer hours are placed, your current timetable is kept.",
      ],
      ["View", "You can view the weekly timetable by teacher or by class."],
      [
        "Colours",
        "Lesson boxes can be coloured by teacher, class, room or subject. You pick a colour for a teacher or class from 36 ready-made ones.",
      ],
    ],
  },
  {
    kimlik: "elle",
    baslik: "Move a lesson yourself",
    ozet: "Drag it; where it cannot go, you see why.",
    gorsel: "tasi-neden",
    maddeler: [
      ["Moving", "Drag the lesson, or click the lesson, then its new period."],
      [
        "Suitable periods",
        "Suitable periods are marked in green. Where the lesson cannot go, the reason is written.",
      ],
      [
        "Swapping",
        "If you drop a lesson on an occupied period and the rules allow it, Çizelge asks “Swap the two lessons?”. If you press “Swap”, both are pinned.",
      ],
      [
        "Pinning",
        "A lesson you place by hand is pinned automatically. You change this with “Pin in place” and “Unpin”.",
      ],
      [
        "Undoing",
        "The “Undo” and “Redo” buttons are always at the top of the screen; while Çizelge stays open, it remembers the last 30 actions of the same day.",
      ],
    ],
  },
  {
    kimlik: "sigmayan",
    baslik: "When a lesson does not fit",
    ozet: "You see what is unplaced and, where possible, why and what might help.",
    gorsel: "sigmayinca",
    maddeler: [
      [
        "The reason",
        "If closed periods and rules are very tight, some lessons may not be placed. Çizelge says how many lesson hours are unplaced and, if it can find it, why.",
      ],
      [
        "The suggestion",
        "If it can, it also suggests what could change so that the lesson fits; for example, a teacher coming for one more hour. “Try” shows how the timetable would look; if you do not like it, undo it. The installed Çizelge searches faster than the one in a browser.",
      ],
      [
        "A lesson not placed",
        "Right-click it (on a touchscreen, press and hold) and choose “Why is it waiting?”.",
      ],
    ],
  },
  {
    kimlik: "musaitlik",
    baslik: "“Change availability”: who is unavailable, and when",
    ozet: "Close a teacher’s unavailable days or periods; no lesson goes there.",
    gorsel: "musaitlik",
    maddeler: [
      [
        "Teachers",
        "In the “Teachers” tab, press the teacher, then “Change availability”. Each row is a day, each column a period. Close the day or period they cannot come, then press “Done”.",
      ],
      [
        "Classes",
        "Press a class in the “Classes” tab to get the same table for it. This is where you close the daytime periods of a class that goes to school.",
      ],
      [
        "Seeing everyone",
        "Press “Widen the list” to see everyone’s unavailable days side by side.",
      ],
      ["Rooms and lessons", "A room or a single lesson can have closed periods too."],
      [
        "Unwanted periods",
        "A closed period is final; no lesson goes there. There is no separate mark for a teacher who says “I would rather not have this period”. Leave the period open, build the timetable, then move the lesson by hand.",
      ],
      [
        "Closing later",
        "If you close a period after the timetable is built, the lesson is not deleted; it is marked with “!”. You can have it moved with “Move to other periods”.",
      ],
    ],
  },
  {
    kimlik: "gun-degisti",
    baslik: "If a teacher’s availability changes",
    ozet: "You do not need to build the timetable again. “Move to other periods” moves only the lessons in those periods.",
    maddeler: [
      [
        "Mark it",
        "On the teacher’s page press “Change availability” and mark the newly closed day or period. Lessons in those periods are not deleted; they show “!” in the weekly timetable.",
      ],
      [
        "Have them moved",
        "Press “Move to other periods”. Çizelge moves only those lessons, to periods that are open and empty. Pinned lessons, including those you placed by hand, stay where they are.",
      ],
      [
        "What is left",
        "A lesson with nowhere to go stays where it is; Çizelge tells you, and you move it by hand.",
      ],
    ],
  },
  {
    kimlik: "kurallar",
    baslik: "Rules: “Required” or “If possible”?",
    ozet: "“Required” rules are never broken; “If possible” rules can be.",
    gorsel: "kurallar",
    tablo: {
      baslik: "Rules you switch on and off",
      sutunlar: ["Can be “Required”?", "Number"],
      hepTablo: true,
      satirlar: [
        ["Most lessons in a row for a teacher", "Yes", OGRETMENE],
        ["Most lessons a day for a teacher", "Yes", OGRETMENE],
        ["Fewest lessons a day for a teacher", "No", OGRETMENE],
        ["Most days a week a teacher comes", "Yes", OGRETMENE],
        ["Most hours a day a teacher is on site", "Yes", OGRETMENE],
        [
          "Most hours of one subject a day for a class",
          "Yes",
          "Whole school; can differ per class and lesson",
        ],
        ["Most lesson hours a day for a class", "Yes", "Whole school; can differ per class"],
        [
          "Fewest empty days between two days of a lesson",
          "Yes",
          "Whole school; can differ per lesson",
        ],
        [
          "Most idle periods between a teacher’s lessons",
          "No",
          "Whole school; yes or no per teacher",
        ],
        ["Most idle periods between a class’s lessons", "No", "Whole school; yes or no per class"],
      ],
    },
    ayrintilar: [
      {
        baslik: "Eight rules ASDers Çizelge always follows",
        maddeler: [
          "A teacher is never in two classes in the same period.",
          "A class never has two lessons in the same period.",
          "Two lessons never go in the same room in the same period. This is not checked if the class’s room and the lesson’s place are blank and there is no room limit.",
          "No lesson goes in a closed period of a teacher, class, room or lesson.",
          "No lesson goes in a teacher’s extra period (questions, study, club).",
          "Two lessons marked “Not on the same day” never fall on one day.",
          "A lesson of two or three hours runs back to back on one day; a lesson of 5 hours a week can be split 2+2+1.",
          "A lesson you have pinned does not move.",
        ],
      },
      {
        baslik: "Details: “Off”, idle periods and the lunch break",
        paragraflar: [
          "You can set every rule to “Off” or “If possible”, and those with “Yes” in the table also to “Required”; you set the number too. “Off” means you are not using the rule. Çizelge counts and shows any “If possible” rule that is not met.",
          "Hours on site run from the first lesson to the last, including the idle periods between them.",
          "The idle periods rule cannot be “Required”. In the rule “Teachers wait little between lessons” you can choose at most 1 idle period a day. Çizelge tries to reduce idle periods and shows where the rule is not met.",
          "The lunch break has its own setting: “Lessons of 2-3 hours may not be split across the lunch break”. It is on at first; you can switch it off.",
        ],
      },
    ],
  },
  {
    kimlik: "bugun",
    baslik: "“Today”: who covers an absence",
    ozet: "Click the name; possible substitutes are listed with the reason.",
    gorsel: "bugun-gonder",
    maddeler: [
      [
        "Who is absent",
        "Under “Who is absent?”, click the teacher’s name. You choose when they are away: all day, morning, afternoon or from a certain lesson on.",
      ],
      [
        "Suggestions",
        "For each uncovered lesson, teachers with no class in that period are listed. You ask them whether they can come. Next to each name is the reason: their subject, the lessons between which they are on site that day, and how often they have covered this month.",
      ],
      [
        "Assigning cover",
        "Teachers who are at school in that period are suggested, but nothing is written until you approve. “Approve the suggestions” writes them all in one press. If someone says no, press “Declined” and Çizelge suggests another. If nobody will take it, press “Class free”.",
      ],
      [
        "Duty",
        "An absent teacher’s duty for that day shows too; another teacher is suggested for it.",
      ],
      [
        "Catch-up lessons",
        "There is no separate section. With “Change a lesson…” you can move a lesson to another period on the same day; a catch-up lesson on another day cannot be entered. “Class on a trip…” removes a class’s lessons for that day.",
      ],
      [
        "If you know in advance",
        "Go to that date (with the arrows or the date button at the top), then click the teacher’s name. You choose who covers that day’s lessons ahead of time.",
      ],
      [
        "This week only",
        "You cannot move a lesson to another day for one week only. Within the same day you can change its period, assign someone else or leave it uncovered.",
      ],
      [
        "The list for the day",
        "You print it, copy it for WhatsApp or open it in an email. You send the list yourself.",
      ],
      [
        "Monthly report",
        "“Monthly report” counts how often each person covered a lesson and how many days each was absent. Only lessons taken for someone else count. It does not calculate pay. You can save the report as an Excel file.",
      ],
      [
        "Weekly timetable",
        "What you enter in this tab belongs to the date you chose. Your weekly timetable does not change.",
      ],
    ],
  },
  {
    kimlik: "deneme-etut",
    baslik: "Mock exams, study periods and supervised study",
    ozet: "You add question hours, study periods or clubs to a teacher’s free hours. Çizelge does not plan mock exams.",
    maddeler: [
      [
        "Study periods",
        "This is when a teacher helps students with their questions. On the teacher’s page press “More”, then “Extra periods…”. Press “Add” and choose the day, the period and its name. No lesson goes there. The period shows on the teacher’s sheet and not on the class sheet.",
      ],
      [
        "Mock exams",
        "Çizelge does not plan mock exams. If one is in the same period every week, close that period with “Change availability” on the class’s page. If it is on a single day, remove that day’s lessons with “Class on a trip…” in the “Today” tab.",
      ],
      [
        "Supervised study",
        "A study hour is added to a teacher; Çizelge does not book study sessions for students.",
      ],
    ],
  },
];
