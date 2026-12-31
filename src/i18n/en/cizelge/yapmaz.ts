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
    "two people cannot change the same timetable at the same time. If both do, Çizelge asks which version to keep.",
  ],
];

export const siradaOlan: readonly Madde[] = [
  "A teacher’s week in the phone calendar",
  "Phone app, bulk e-mail",
  "Split, joint, option classes, lesson lengths",
  "Wall PDF, unwanted periods",
];

export const dahaSonra: readonly Madde[] = ["One-to-one, study, mock exams", "Overtime"];

export const isiDegil: readonly Madde[] = [
  "No enrolment, attendance, fees",
  "No accounting, payroll",
];

export const sozYok = "e-Okul: will research, no promise.";
