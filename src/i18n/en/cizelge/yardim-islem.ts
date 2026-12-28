// İngilizce Yardım: "Dizme ve kurallar", "Yazdırma ve gönderme", "Lisans ve ödeme" (tr/cizelge/yardim-islem.ts).
import type { YardimBolumu } from "../../tr/cizelge/yardim-tip";
import { sureBitince } from "./lisans";

export const dizme: YardimBolumu = {
  kimlik: "dizme",
  baslik: "Building, rules and daily work",
  sorular: [
    {
      kimlik: "hepsi-yerlesir-mi",
      soru: "Is every lesson placed automatically?",
      yanit: [
        "Usually, yes, if closed periods and rules leave room, but we cannot promise it. In a very tight week some lessons may not be placed. Çizelge then says how many lesson hours are unplaced and, if it can, shows why and what you could change to make them fit.",
      ],
    },
    {
      kimlik: "dersler-sigmiyor",
      soru: "The lessons do not fit; some were not placed.",
      yanit: ["Try any suggestion Çizelge makes; you see the result and can undo it. Then check:"],
      maddeler: [
        "Does the teacher have more lesson hours than available periods?",
        "Does the class have more lesson hours than open periods?",
        "Can any “Required” rule become “If possible”?",
        "Do too many lessons need the same room or room type?",
      ],
      son: "Then press “Place the rest” again.",
      ara: "not placed missing lessons left over",
    },
    {
      kimlik: "elle-degistirme",
      ara: "move lesson drag swap change by hand manually edit",
      soru: "Can I change the finished timetable by hand?",
      yanit: [
        "Yes. Drag a lesson to another period; suitable periods are marked, and where it cannot go, you see why. Drop it on an occupied period and, if the rules allow, Çizelge asks “Swap the two lessons?”. Lessons you place or swap by hand are pinned. While Çizelge stays open, “Undo” takes back the last 30 actions.",
      ],
    },
    {
      kimlik: "yanlis-bastim",
      soru: "What if I press the wrong thing?",
      yanit: [
        "Press “Undo”; while Çizelge stays open, it takes back the last 30 actions of the same day. A deleted timetable stays under “Deleted” for 30 days. “Look at earlier states…” takes you back to one of the last 7 days you worked on it.",
        "To practise without touching your own data, use “Look at a sample school”.",
      ],
      baglanti: {
        ad: "My timetable has disappeared: can I get it back?",
        yol: "cizelge/yardim/#kayip-program",
      },
      ara: "mistake wrong accidentally deleted broke undo error afraid",
    },
    {
      kimlik: "ogretmen-degisti",
      soru: "A teacher’s availability changed: start again?",
      ara: "teacher left changed replaced new teacher arrived day changed from scratch",
      yanit: [
        "No. On the teacher’s page press “Change availability”, mark the newly closed periods and press “Move to other periods”: only those lessons move, to open, empty periods. Pinned lessons, including those placed by hand, stay.",
        "If a teacher has left, hand the lesson over: periods that suit the new teacher stay, the others return to the lessons not placed.",
      ],
      baglanti: {
        ad: "If a teacher’s availability changes",
        yol: "cizelge/ozellikler/#gun-degisti",
      },
    },
    {
      kimlik: "deneme-saati",
      soru: "How do I reserve time for mock exams and study periods?",
      yanit: [
        "On the teacher’s page press “More”, then “Extra periods…”. Press “Add” and choose the day, the period and its name; no lesson goes there. It shows on the teacher’s sheet, not on the class sheet.",
        "Çizelge does not plan mock exams or study sessions. For a weekly mock exam, close that period with “Change availability” on the class’s page.",
      ],
      baglanti: {
        ad: "Mock exams, study periods and supervised study",
        yol: "cizelge/ozellikler/#deneme-etut",
      },
      ara: "test exam practice homework help",
    },
    {
      kimlik: "grup-bitti",
      soru: "One class has ended and a new one starts. What do I do?",
      yanit: ["To keep the other lessons where they are:"],
      maddeler: [
        "Save your timetable to a file.",
        "In the “Timetable” tab, choose “Pin all lessons” under “More”.",
        "Delete the old class; add the new one and its lessons.",
        "Press “Place the rest”.",
        "Then open “Pinned lessons…” under “More” and press “Unpin all”; otherwise these lessons stay fixed.",
      ],
      ara: "new group course ended class closed",
    },
    {
      kimlik: "ogretmen-gelmedi",
      soru: "A teacher is absent today. What do I do?",
      yanit: [
        "Click the teacher’s name in the “Today” tab. For each uncovered lesson, teachers who could take it are listed, with the reason. Once you have chosen, you send the list for the day yourself. The weekly timetable does not change.",
      ],
      ara: "cover substitute supply teacher ill sick absent absence off today",
    },
    {
      kimlik: "onceden-izin",
      soru: "A teacher will be away on a later date. Can I enter it today?",
      yanit: [
        "Yes. In the “Today” tab, go to that date with the arrows, the weekdays or the date button at the top. Then click the teacher’s name. You choose who covers that day’s lessons in advance. The weekly timetable does not change.",
      ],
      ara: "planned leave holiday appointment cover in advance away",
    },
    {
      kimlik: "tek-hafta",
      soru: "Can I change something for this week only?",
      yanit: [
        "Within the same day, yes: in the “Today” tab, assign someone else, leave the lesson uncovered or move it with “Change a lesson…”.",
        "You cannot move a lesson to another day for one week. Instead, on the “My timetables” screen press “More”, then “Make a copy…”, and change the copy; your original stays as it is.",
      ],
      ara: "temporary one-off catch-up",
    },
    {
      kimlik: "baska-kurum",
      soru: "One of my teachers also works elsewhere.",
      yanit: [
        "Close those periods with “Change availability” on the teacher’s page; no lessons go there. Çizelge cannot see the other place’s timetable, so the teacher has to tell you when it changes.",
      ],
      ara: "part-time second job two schools another school",
    },
    {
      kimlik: "bos-saat",
      soru: "Can I limit a teacher’s idle periods?",
      yanit: [
        "Yes, as “If possible”. In the “Timetable” tab open “Rules” and tick “Teachers wait little between lessons”. Click its name to set the number, such as 1 idle period a day.",
        "Çizelge tries to reduce idle periods and shows where the rule is not met. It cannot be “Required”, and we do not promise a timetable without idle periods.",
      ],
      ara: "gaps gap waiting between lessons",
    },
    {
      kimlik: "klavye",
      soru: "Can I use it with a keyboard or a screen reader?",
      yanit: [
        "Keyboard, yes: T picks up a lesson, the arrow keys carry it, Enter drops it, P pins or unpins it. “?” lists all keys. We prepared buttons and messages for screen readers (programs that read the screen aloud) but have not tested with a real one. If you use one, check it during the trial and write to us.",
      ],
      baglanti: { ad: "Keys and display settings", yol: "cizelge/ozellikler/#klavye" },
      ara: "accessibility shortcuts nvda jaws voiceover blind",
    },
  ],
};

export const yazdirmaVeGonderme: YardimBolumu = {
  kimlik: "yazdirma-ve-gonderme",
  baslik: "Print and send",
  sorular: [
    {
      kimlik: "ogretmene-gonderme",
      soru: "How do I get the timetable to teachers?",
      yanit: [
        "On paper or as a PDF. In “Print and send”, go to “Send”. Press “WhatsApp” or “E-mail” in the row of a teacher whose number or address you have entered. Çizelge saves the PDF and opens the message; you attach and send it. “Send one by one” goes through them in turn.",
        "WhatsApp or WhatsApp Web must be open.",
      ],
      ara: "email whatsapp share staff",
    },
    {
      kimlik: "veliye",
      soru: "How do I get the timetable to parents?",
      yanit: [
        "In the “Print and send” tab, go to “Send” and press “A4 PDF” in the row of the class. Çizelge saves the PDF; you send it to parents yourself.",
        "No messages go to parents automatically, and no data about parents is kept.",
      ],
      ara: "parents students families class sheet pdf",
    },
    {
      kimlik: "whatsapp-grubu",
      soru: "Can I post a single file to a WhatsApp group?",
      yanit: [
        "Yes, with the one-page timetable of all classes. Choose “One sheet” under “On one sheet”. It has no ready “A4 PDF” button: press “Print” and select “Save as PDF” in the print window. You add the file to the group yourself.",
      ],
    },
    {
      kimlik: "yalniz-degisen",
      soru: "The timetable changed. Do I have to send it to everyone again?",
      yanit: [
        "No. If you sent it from ASDers Çizelge before, you can select the teachers whose timetable has changed since then, and print or send only theirs. This does not cover sheets you handed out on paper, or classes. Fill in “Valid from” so that old sheets are not mixed up with new ones.",
      ],
      ara: "resend only changed update",
    },
    {
      kimlik: "yazdirma",
      soru: "It does not fit on the paper, or prints without colour.",
      yanit: [
        "For one person’s sheet, choose 1 under “On one sheet”. For “One sheet”, set “Paper size” to “A3 landscape”. Select the same size and orientation in the print window; in Safari you do this by hand. For colour, check that “Black and white” is not selected under “Colour”. If it still fails, press “A4 PDF” in “Send” and print that.",
      ],
      ara: "printer printing cannot print does not print",
    },
    {
      kimlik: "pdf-resim",
      soru: "Can I send a picture instead of a PDF?",
      yanit: [
        "Çizelge makes PDFs, not picture files. In WhatsApp a PDF is attached as a file and opens on a phone.",
      ],
      ara: "image jpg png photo screenshot",
    },
  ],
};

export const lisansVeOdeme: YardimBolumu = {
  kimlik: "lisans-ve-odeme",
  baslik: "Licence and price",
  sorular: [
    {
      kimlik: "fiyat",
      soru: "What does a licence cost?",
      yanit: [
        "A licence is paid and lasts one year. For now we do not give the price on this site. Get in touch from the Licence page; Alparslan Semiz will tell you the price and how to pay, and answer questions about invoices and documents. Writing to us does not commit you to anything.",
      ],
      baglanti: { ad: "Request a licence", yol: "cizelge/lisans/#yaz" },
      ara: "how much is a licence price cost pay payment buy fee pounds euros subscription",
    },
    {
      kimlik: "deneme",
      soru: "How does the trial work?",
      yanit: [
        "Everything works for 7 days once you enter or import your own data. “Look at a sample school” does not start it; “Load the sample school” does. No account or payment card.",
        sureBitince,
      ],
      baglanti: {
        ad: "When your time is up",
        yol: "cizelge/lisans/#sure-bitince",
      },
      ara: "test try demo seven days",
    },
    {
      kimlik: "lisans-bitti",
      soru: "Is my timetable deleted when the time is up?",
      yanit: [
        `No. ${sureBitince}`,
        "You can save your timetables to a file. A saved file or an earlier state also opens to view only.",
      ],
      baglanti: {
        ad: "What still works and what needs a licence",
        yol: "cizelge/lisans/#sure-bitince",
      },
      ara: "trial over trial ended expired licence expires run out",
    },
    {
      kimlik: "lisans-yukleme",
      soru: "How do I load the licence file?",
      yanit: [
        "Press “Settings and help”. In the “Licence” section press “Load licence file…” and choose the file we sent you; its name ends in .cizelge-lisans. You do not need the internet. If you lose the file, write to us.",
      ],
      baglanti: { ad: "Step by step", yol: "cizelge/lisans/#yukleme" },
      ara: "activate enter key install licence",
    },
    {
      kimlik: "kac-bilgisayar",
      ara: "how many computers devices second computer laptop",
      soru: "Can I use the licence on my computer at home too?",
      yanit: [
        "We tell you how many computers a licence covers together with the price. If you will use it at home too, say so when you ask for a licence. The file is loaded separately on each computer and in each browser.",
      ],
    },
    {
      kimlik: "kim-yapiyor",
      soru: "Who makes ASDers Çizelge?",
      yanit: [
        "A teacher and school administrator, and his son, a software developer. Adem Semiz knows what timetabling involves, and Alparslan Semiz builds ASDers Çizelge around that. If you write to us, Alparslan Semiz will reply.",
      ],
      ara: "who are you developer company founder about",
    },
    {
      kimlik: "asders-birakirsa",
      soru: "What if ASDers stops doing this?",
      yanit: [
        "The installed Çizelge and “ASDers-Cizelge.html” work without us until your licence ends. We cannot promise that for the browser version, which comes from our web address. New licences could not be issued; when yours ends, your timetable opens to view only.",
        "Make your paper, PDF and Excel copies before the time is up.",
      ],
      baglanti: { ad: "What if ASDers stops?", yol: "cizelge/lisans/#birakirsa" },
      ara: "closes shuts down discontinued",
    },
  ],
};
