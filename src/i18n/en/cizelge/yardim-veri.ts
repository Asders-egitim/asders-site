// İngilizce Yardım: "Bilgilerim ve yedek" soruları (tr/cizelge/yardim-veri.ts).
import type { YardimBolumu } from "../../tr/cizelge/yardim-tip";

export const veriVeYedek: YardimBolumu = {
  kimlik: "veri-ve-yedek",
  baslik: "Your data and backups",
  sorular: [
    {
      kimlik: "verim-nerede",
      soru: "Where is my data kept?",
      yanit: [
        "On your own computer. Your timetable, teachers’ names and phone numbers do not reach us. In a browser, they are kept inside that browser; if installed, on that computer. If you clear the browser’s site data, your timetable is deleted too; make a backup.",
        "Çizelge has no password; anyone who uses your computer can see the timetable.",
      ],
      baglanti: { ad: "Where are my timetable and its backup?", yol: "cizelge/indir/#yedek" },
      ara: "privacy stored cloud server",
    },
    {
      kimlik: "yedek",
      soru: "How do I back up my timetable?",
      ara: "computer breaks broken crashed stolen backup save copy",
      yanit: ["To make a backup:"],
      maddeler: [
        "In the “File” menu, press “Take to another computer…”.",
        "For several timetables, tick “Put in all my timetables”.",
        "Press “Prepare the file”.",
        "Copy the file to a USB stick or email it to yourself.",
      ],
      son: "It holds teachers’ names and phone numbers; take care who receives it. When your time is up, it opens to view only.",
      baglanti: { ad: "Automatic backups", yol: "cizelge/indir/#yedek" },
    },
    {
      kimlik: "kayip-program",
      ara: "deleted delete lost disappeared gone accidentally undo recover restore",
      soru: "My timetable has disappeared: can I get it back?",
      yanit: ["Yes, if a backup or earlier state exists."],
      maddeler: [
        "Use your usual computer and browser.",
        "“File”, “My timetables…”: “Deleted” keeps them for 30 days.",
        "Wrong contents? “Look at earlier states…”, then “Go back to this day”.",
        "Site data gone? Open the backup with “Open from file…”.",
      ],
      son: "Keep browser history until then. After your time is up, this needs a licence.",
    },
    {
      kimlik: "internet",
      soru: "Does it work without the internet?",
      yanit: [
        "Yes. In a browser you need the internet only the first time you open it; after that it opens offline too. WhatsApp, email and new versions need the internet.",
      ],
      ara: "offline no connection wifi internet down",
    },
    {
      kimlik: "baska-bilgisayar",
      soru: "How do I move to another computer?",
      yanit: [
        "On the old computer, save your timetable to a file with “Take to another computer…” in the “File” menu. Move the file to the new computer and choose it there with “Open from file…”. It opens as a separate timetable and does not replace those already there. Load your licence file on the new computer too.",
      ],
      ara: "transfer new laptop new pc",
    },
    {
      kimlik: "iki-kisi",
      soru: "How can two people use the same timetable?",
      yanit: [
        "In turn. You cannot work on it at the same time, and changes in two copies are not merged. When one person has finished, they save the timetable to a file and pass it on; the other presses “Open from file…”. To keep track of the latest copy, let only one person make changes at a time.",
      ],
      baglanti: { ad: "More than one branch?", yol: "cizelge/lisans/#subeler" },
      ara: "share collaborate together colleague",
    },
    {
      kimlik: "tek-dosya",
      soru: "I opened “ASDers-Cizelge.html” on another computer and my timetable is not there.",
      yanit: [
        "Your timetable is not inside the .html file; it is in the browser of the computer where you opened it before. On the old computer, save it to a file with “Take to another computer…”; on the new one, press “Open from file…”.",
      ],
    },
    {
      kimlik: "kaydettigim-dosya",
      soru: "I cannot find the file I saved.",
      yanit: [
        "Look in the folder you chose when saving. If no window appeared in the browser, it is in “Downloads”. The name ends in .json and includes the timetable’s name and the date. The installed Çizelge keeps backups in the “Ders Programı” folder in “Documents”. In a backup folder you chose, the file is called “ders-programi-tumu.json”.",
      ],
    },
    {
      kimlik: "yeni-donem",
      soru: "Do I have to enter my lists again for a new term?",
      yanit: [
        "No. When you start a new term, the teachers, classes, lessons and rules stay; you build the timetable again. Your old timetable stays as it is.",
      ],
      baglanti: { ad: "Earlier states and a new term", yol: "cizelge/ozellikler/#programlarim" },
      ara: "new term new school year semester copy timetable summer",
    },
    {
      kimlik: "guncelleme",
      soru: "Will a new version delete my timetable?",
      yanit: [
        "An update does not change where your timetables are kept. Still, save them to a file first. A file saved with the new version does not open in the old one; update all your computers together.",
      ],
      baglanti: { ad: "Getting a new version", yol: "cizelge/indir/#guncelleme" },
      ek: { ad: "What changed in the last version?", yol: "cizelge/yenilikler/" },
      ara: "update upgrade what’s new changes",
    },
  ],
};
