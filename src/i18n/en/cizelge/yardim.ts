// İngilizce Yardım sayfası (tr/cizelge/yardim.ts): aynı konular, aynı çapalar. Türkçe rehber yazılarına bağlanmaz.
import type { UrunSozleri } from "../../tr/cizelge";
import { surumNotu } from "./surum-sozu";
import { dizme, lisansVeOdeme, yazdirmaVeGonderme } from "./yardim-islem";
import { kurulumVeTarayici, listeyiGirmek } from "./yardim-kurulum";
import { uyarMi } from "./yardim-uyar";
import { veriVeYedek } from "./yardim-veri";

type Yardim = UrunSozleri["yardim"];

const adimlar: Yardim["kilavuz"]["adimlar"] = [
  {
    baslik: "Open ASDers Çizelge",
    metin:
      "The first time, a window called “Let’s set up your school together” appears. To look around first, press “Look at an example school”; you will see an example school with a finished timetable. It does not mix with your own data.",
    dene: true,
    gorsel: "ilk-acilis",
  },
  {
    baslik: "Do you have a list?",
    satirlar: [
      [
        "On the computer",
        "choose “I have a list on the computer” and give Çizelge your list. When you press “Build the timetable”, it asks about days and hours once; if they are wrong, press “Fix the days”.",
      ],
      [
        "Not yet",
        "choose “In my head or on paper” and start with the name of your school or centre, your teaching days and hours.",
      ],
    ],
  },
  {
    baslik: "Enter your lists",
    satirlar: [
      "Enter the teachers and the days they cannot come.",
      "Enter the classes.",
      "Enter who teaches which class, and for how many hours a week.",
    ],
    metin: "If you need to stop halfway, press “Continue later”.",
    gorsel: "sihirbaz-ogretmen",
  },
  {
    baslik: "Build the timetable",
    metin:
      "Press “Build the timetable”. If you are not happy with where a lesson is, drag it to another period.",
  },
  {
    baslik: "Print, send and make a backup",
    satirlar: [
      ["Paper", "print from the “Print and send” tab."],
      ["Teachers", "you send the PDF yourself, by WhatsApp or email."],
      [
        "Backup",
        "in the “File” menu, press “Take to another computer…” (this is also the backup button).",
      ],
    ],
  },
];

export const yardim: Yardim = {
  seoBaslik: "Help",
  seoAciklama:
    "Is ASDers Çizelge right for you, first steps, backups, finding a lost timetable, lessons that do not fit, printing and licences: questions and short answers.",
  baslik: "Help",
  giris: `Search for your question or browse the topics.${surumNotu()}`,
  soruSayisi: "{n} questions",
  kapanis: "Can’t find it?",
  suz: {
    etiket: "Search the questions",
    sonuclar: "Search results",
    bulundu: "Questions found: {n}.",
    yok: "No question matches these words. Try another word or ask us:",
  },
  kilavuz: { kimlik: "baslangic", baslik: "Start step by step", adimlar },
  bolumler: [
    uyarMi,
    kurulumVeTarayici,
    listeyiGirmek,
    veriVeYedek,
    dizme,
    yazdirmaVeGonderme,
    lisansVeOdeme,
  ],
  olmuyorsa: {
    kimlik: "olmuyorsa",
    baslik: "If something does not work",
    adimlar: [
      "Do not clear your browser’s history or site data; your timetable may be deleted too.",
      "Save your timetable to a file.",
      "Reload the page, or close and reopen Çizelge.",
      "If you are in Firefox or Safari, try opening the saved file in Chrome or Edge.",
      "If that does not help, write to us: where you open Çizelge, what you did and exactly what the screen says.",
    ],
    program:
      "You can also write from inside ASDers Çizelge: open the “Help” section in “Settings and help” and press “Write to us…”. Your timetable and teachers’ names are not added to the message.",
  },
};
