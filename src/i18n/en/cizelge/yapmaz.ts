// Ürünün yapmadıkları, İngilizce (tr/cizelge/yapmaz.ts): aynı maddeler, aynı sıra.
import type { Madde } from "../../tr/cizelge/madde";

export const okulKapsami =
  "Schools can also use it if they do not need option subjects, split classes or a duty rota.";

export const yapmazKisa = "Çizelge plans no option subjects, split classes or duty rotas.";

export const uygunDegil: readonly Madde[] = [
  [
    "Split classes and option subjects",
    "it does not merge two classes, split a class into groups or arrange option subjects. Every lesson has one class and one teacher.",
  ],
  ["Duty rota", "it does not make one."],
  [
    "Working together",
    "two people cannot work on it at the same time. Branches are not brought together on one screen; a timetable moves from one place to another as a file.",
  ],
];

export const yapmaz: readonly Madde[] = [
  ["One-to-one, catch-up lessons", "none."],
  ["Lesson length", "same for all classes."],
  ["Study sessions, mock exams", "not planned."],
  ["Student records", "no enrolment, attendance, fees."],
  ["Overtime pay", "not calculated."],
  ["Other software", "no connection, including e-Okul in Türkiye."],
  ["Messages", "not sent automatically."],
  ["Phone app", "none."],
];
