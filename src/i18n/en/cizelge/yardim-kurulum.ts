// İngilizce Yardım: "Kurulum ve tarayıcı" ve "Listeyi girmek" (tr/cizelge/yardim-kurulum.ts). `ara` sözleri bu dilin
// gündelik sözleridir, çeviri değildir.
import { surumeGore } from "../../tr/cizelge/surum-sozu";
import type { YardimBolumu } from "../../tr/cizelge/yardim-tip";

const indirme = surumeGore(
  "You can also download it for a Windows or Linux computer.",
  "The Windows and Linux installation files are not available yet.",
);

export const kurulumVeTarayici: YardimBolumu = {
  kimlik: "baslarken",
  baslik: "Installation and browser",
  sorular: [
    {
      kimlik: "kurulum",
      soru: "Do I need to install anything?",
      yanit: [
        `No. Çizelge opens in your browser (the app you use to visit websites, such as Chrome or Edge). ${indirme}`,
      ],
      baglanti: { ad: "Open in a browser or install on Windows?", yol: "cizelge/indir/#hangisi" },
      ara: "download setup",
    },
    {
      kimlik: "hesap",
      soru: "Do I need an account?",
      yanit: [
        "No. Press “Open in browser” and start working. You do not need a password or a payment card.",
      ],
      ara: "sign up register login log in",
    },
    {
      kimlik: "tarayici",
      soru: "Which browsers does it work in?",
      yanit: [
        "We recommend Chrome or Edge; only these let you choose a backup folder. ASDers Çizelge also opens in Firefox and Safari, but some things did not work when we tested with Safari’s engine. In both, save backups to a file yourself. If you do not visit for 7 days, Safari may delete your timetable.",
      ],
    },
    {
      kimlik: "mac",
      soru: "Does it work on a Mac?",
      yanit: [
        "Yes, in a browser. There is no installation file for Mac; we recommend Chrome or Edge. It also opens in Safari, but some things did not work in our tests.",
      ],
      baglanti: { ad: "If you use a Mac", yol: "cizelge/indir/#mac" },
      ara: "mac macbook imac apple computer safari",
    },
    {
      kimlik: "telefon",
      soru: "Does it work on a phone?",
      yanit: [
        "It opens in a phone’s browser, but it is not designed for a small screen, and there is no separate phone app. You prepare the timetable on a computer. Teachers open their own timetable on their phone as a PDF.",
      ],
      ara: "mobile iphone android smartphone app",
    },
    {
      kimlik: "tablet",
      soru: "Does it work on a tablet?",
      yanit: [
        "Çizelge is made for a computer screen; a narrow screen shows only part of the week. You can move lessons by touch, but we have not tested it on a real iPad. We suggest preparing the timetable on a computer: send yourself the link and open it there.",
      ],
      baglanti: { ad: "On a phone or tablet", yol: "cizelge/indir/#telefon" },
      ara: "tablet ipad android touchscreen",
    },
    {
      kimlik: "ogretmenim",
      soru: "I am a teacher. Do I need to install anything?",
      yanit: [
        "No. Your school or centre gives you your timetable on paper or as a PDF, which you open on your phone. You do not need an account or a licence. Tell them when you are not available, including the hours you teach elsewhere.",
      ],
    },
    {
      kimlik: "gozum-zayif",
      soru: "My eyesight is poor. Can I use it?",
      yanit: [
        "You can enlarge the text in Çizelge to 150%, and there are “High contrast” and “Dark” options. The installed Çizelge needs a screen of at least 1024 × 640 at 100% Windows scaling.",
        "We have not yet tested Windows’ own scaling at 150% or more; open it in a browser first and see.",
      ],
      baglanti: { ad: "Keys and display settings", yol: "cizelge/ozellikler/#klavye" },
      ara: "glasses zoom small text too small bigger larger hard to read low vision",
    },
    {
      kimlik: "windows-uyarisi",
      soru: "Windows says “Windows protected your PC”. What should I do?",
      yanit: [
        `${surumeGore(
          "If you got the file from our Download page",
          "The installation files are not available yet. Once they are, for a file from our Download page",
        )}, press “More info”, then “Run anyway”. The warning appears because our file has no signature (confirmation of who made it) that Windows recognises yet. If you are not sure, do not install it; open Çizelge in a browser.`,
      ],
      baglanti: { ad: "Installing on Windows", yol: "cizelge/indir/#windows" },
      ara: "virus malware harmful safe security warning smartscreen",
    },
    {
      kimlik: "mozaik",
      soru: "Why is the file called Mozaik?",
      yanit: [
        `Mozaik is the old name of Çizelge. You will see it in the names of the files you ${surumeGore("downloaded", "will download")} and at the end of the licence file name (.mozaik-lisans). The program that opens is called ASDers Çizelge; for now, the icons on the desktop and in the Start menu still say Mozaik.`,
      ],
    },
  ],
};

export const listeyiGirmek: YardimBolumu = {
  kimlik: "liste",
  baslik: "Your lists",
  sorular: [
    {
      kimlik: "gecis",
      soru: "I am moving from other software or Excel. Can I bring my data?",
      yanit: [
        "You can bring your lists, but not a finished timetable. ASDers Çizelge reads lists of teachers, classes, lessons and unavailable days from an Excel file. Export the lists from your other software to Excel, or fill in our Excel template. You enter the rules again, then build the timetable.",
      ],
      baglanti: { ad: "Importing lists from Excel", yol: "cizelge/ozellikler/#excel" },
      ara: "import transfer switch migrate spreadsheet",
    },
    {
      kimlik: "donem-ortasi",
      soru: "I am switching mid-term and want to keep today’s periods.",
      yanit: [
        "A finished timetable cannot be imported from a file. Enter your lists, then place the lessons by hand in their current periods. A lesson you place by hand is pinned; it does not move when you press “Place the rest”.",
      ],
    },
    {
      kimlik: "excel",
      soru: "My Excel file is not accepted. What can I do?",
      yanit: [
        "Check the file: .xlsx, .xlsm, .xls, .ods, .csv and .tsv are read, up to 5 MB and 5000 rows, without a password. If Çizelge does not recognise a column, it asks you. If it still fails, press “Take from Excel” in the “Teachers” tab, download the template, paste in your list and choose that file.",
      ],
      ara: "import error csv spreadsheet",
    },
    {
      kimlik: "e-okul",
      soru: "Does it connect to other school software?",
      yanit: [
        "No, it does not take data from other systems or send data to them. That includes e-Okul, the state school records system in Türkiye. You import your lists from Excel or type them in.",
      ],
      ara: "integration sims arbor mis api e-okul",
    },
    {
      kimlik: "gelemedigi-saat",
      soru: "How do I enter a day or period when a teacher cannot come?",
      yanit: [
        "In the “Teachers” tab, open the “Availability” table and click the day. Then close the whole day or only the periods the teacher cannot come. Çizelge places no lessons there.",
      ],
      baglanti: { ad: "The “Availability” table", yol: "cizelge/ozellikler/#musaitlik" },
      ara: "day off unavailable not available availability part-time closed day leave",
    },
    {
      kimlik: "ogretmen-ekleme",
      soru: "How do I add a new teacher?",
      yanit: [
        "In the “Teachers” tab, press “New teacher”, type the name and press “Add”. If your list is in Excel, “Take from Excel” brings them all in at once.",
      ],
      ara: "add teacher staff enter",
    },
    {
      kimlik: "ders-saati",
      soru: "How do I change the lesson times?",
      yanit: [
        "In the “School” tab you enter the time of the first lesson, the number of lessons, the lesson length and the breaks. Any day can have its own times.",
      ],
      baglanti: { ad: "Days, hours, holidays", yol: "cizelge/ozellikler/#okul" },
      ara: "bell times start time period length lesson length",
    },
    {
      kimlik: "teneffus",
      soru: "How do I set breaks and the lunch break?",
      yanit: [
        "In the “School” tab you enter how many minutes a break lasts. You also choose there after which lesson the lunch break comes and how long it is.",
      ],
      baglanti: { ad: "Days, hours, holidays", yol: "cizelge/ozellikler/#okul" },
      ara: "lunch break playtime recess long break",
    },
    {
      kimlik: "blok-ders",
      soru: "How do I set double lessons (two or three hours in a row)?",
      yanit: [
        "When you enter a lesson, you choose how it is split over the week; a lesson of 5 hours a week can be split 2+2+1. Two or three hours together run back to back on the same day.",
      ],
      ara: "double lesson double period block triple back to back",
    },
    {
      kimlik: "ortak-yerler",
      soru: "How do I set up shared places such as a lab or a sports hall?",
      yanit: [
        "In the “School” tab, add the place under “Rooms” and choose its “Type”. Then choose that type or room under “Where” in “Subjects”. For a single lesson, use “Where” in the “Edit lesson” window. Çizelge never puts two lessons in one room in the same period, and tells you if there is not enough space.",
      ],
      baglanti: { ad: "Rooms and where a lesson takes place", yol: "cizelge/ozellikler/#derslik" },
      ara: "laboratory lab room classroom gym sports hall computer room workshop piano room shared",
    },
  ],
};
