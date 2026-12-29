// Ürünün yapmadıkları, İngilizce (tr/cizelge/yapmaz.ts): aynı maddeler, aynı sıra.
import type { Madde } from "../../tr/cizelge/madde";

export const okulKapsami =
  "Schools can also use it if they do not need option subjects or split classes.";

export const uygunDegil: readonly Madde[] = [
  [
    "Split classes and option subjects",
    "it does not merge two classes, split a class into groups or arrange option subjects. Every lesson has one class and one teacher.",
  ],
  [
    "Working together",
    "two people cannot work on it at the same time. Branches are not brought together on one screen; a timetable moves from one place to another as a file.",
  ],
];

export const siradaOlan: readonly Madde[] = [
  "Cloud backup",
  "Accounts and sync",
  "Teacher links, bulk e-mail",
  "Split and joint classes, option subjects",
  "Catch-up on another day, wall PDF, unwanted periods",
];

export const alanDisi: readonly Madde[] = ["Enrolment, attendance, fees", "Payroll, overtime"];

export const sozYok =
  "Not promised: one-to-one, varied lesson lengths, e-Okul, mock exams, phone app.";
