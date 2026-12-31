// İngilizce Lisans sayfası (tr/cizelge/lisans.ts). Fiyat yazılmaz.
import type { UrunSozleri } from "../../tr/cizelge";

/** Süre bitince ne olduğu tek sözdür: Lisans sayfası ve Yardım aynısını yazar. */
export const sureBitince =
  "When your time is up, your timetable is not deleted; you can still view it. Editing, building, printing, PDF or Excel export and sending then need a licence.";

export const lisans: UrunSozleri["lisans"] = {
  seoBaslik: "Licence",
  seoAciklama:
    "An ASDers Çizelge licence is paid and lasts one year. Try it for 7 days first, no account needed. Afterwards your timetable is not deleted.",
  baslik: "Licence",
  giris: "Try it for 7 days. Licences last one year; ask us for the price.",
  yazinDugme: "Request a licence",
  deneme: {
    baslik: "How the 7 days work",
    metin:
      "The trial starts on the first day you enter your own data in Çizelge or import it from a file. Opening it and looking around does not start the trial. “Look at a sample school” does not start it; “Load the sample school” does. For 7 days you can use everything. You do not need an account or a payment card.",
    ipucu:
      "Before you start entering data, collect the days and hours when your teachers are available. That leaves all 7 days for the trial itself.",
  },
  bitince: {
    baslik: "When your time is up",
    giris: sureBitince,
    acikBaslik: "What still works",
    acik: [
      "Viewing your timetables and switching between them",
      "Saving all your timetables to a file",
      "Opening a saved file or an earlier state, to view only",
      "Loading your licence file",
    ],
    kapaliBaslik: "What needs a licence",
    kapali: [
      "Changing anything in a timetable",
      "Building the timetable",
      "Printing",
      "Exporting to PDF or Excel",
      "Sending by WhatsApp or email",
    ],
    uyari:
      "The file you save is not an Excel file and does not open in Excel. Make your paper, PDF and Excel copies before the time is up.",
  },
  nedir: {
    baslik: "About the licence",
    metin:
      "A licence is your permission to use Çizelge after the trial. It comes as a file that holds the name of your school or centre and the end date. The file name ends in .cizelge-lisans; “lisans” is Turkish for licence.",
    yenileme:
      "A licence does not renew itself. If you want to go on when it ends, ask us for a new licence file.",
  },
  yukle: {
    baslik: "Loading a licence",
    adimlar: [
      "Save the .cizelge-lisans file we sent you on your computer.",
      "In Çizelge, press “Settings and help” and open the “Licence” section.",
      "Press “Load licence file…” and choose the file.",
    ],
    bitmisse:
      "If your time is already up, a “Licence needed” window appears when you open Çizelge. It has the same button.",
    not: "You do not need the internet to load it. Load it separately on each computer and in each browser you use.",
  },
  kapsam: {
    baslik: "How many computers?",
    metin:
      "We tell you how many computers and branches it covers together with the price; when you ask for a licence, say how many places you will use it in. The licence is made out to your school or centre, and the file is loaded on each computer separately.",
  },
  subeler: {
    baslik: "More than one branch?",
    metin:
      "With the cloud backup, each branch keeps its own timetables and the owner sees them all. You can give others access: “Can make timetables” or “Can only look”.",
    ogretmen:
      "For a teacher who works at two branches, the periods at the other branch show in the timetable, and Çizelge warns you of clashes. It avoids those periods when placing lessons, but cannot always.",
    dosya:
      "Without the cloud, each branch can send its timetable to head office as a file. There, “Open from file…” adds it as a separate timetable and does not overwrite the others. All branches must use the same version of ASDers Çizelge.",
    sonuc:
      "If you want to see your branches from one place, Çizelge is right for you. It needs the cloud backup; without it, each branch sees only its own timetable.",
  },
  birakirsa: {
    baslik: "What if ASDers stops?",
    metin:
      "Çizelge installed on a computer and the “ASDers-Cizelge.html” file work without connecting to us for as long as your licence lasts; the licence is checked offline. Your timetables stay on your own computer.",
    tarayici:
      "The browser version is served from our web address; if that site goes offline, we cannot promise it will work. New licences could not be issued either: when yours ends, your timetable and saved file open to view only. You could not edit, print, send, or export to PDF or Excel.",
  },
  yazinca: {
    baslik: "After you write",
    adimlar: [
      "Alparslan Semiz replies to your message.",
      "He tells you the price, how many computers and branches it covers, and how to pay.",
      "If we agree, your licence file comes by email and you load it as described above.",
    ],
    sure: "Write before your time is up, so that you can keep working while you wait for our reply.",
    resmi:
      "If you are a public institution, use the form to ask for a written quotation, and send us your invoice questions too. If your purchasing takes longer than 7 days, write first and start the trial later.",
  },
  istek: {
    baslik: "Request a licence",
    not: "Not an order; no commitment.",
    giris: "Three fields are enough.",
    ekle: "Add phone, school size or message (optional)",
    epostaKonusu: "ASDers Çizelge licence",
    kurum: "School or centre (or your own name)",
    ad: "Your name",
    eposta: "Your email address",
    epostaYardim: "We reply and send your licence file here.",
    telefon: "Your phone number (optional)",
    telefonYardim: "Fill this in if you would like to talk on the phone.",
    ogretmen: "How many teachers do you have? (optional)",
    ogretmenYardim: "This tells us how big your school or centre is.",
    sube: "How many branches? (optional)",
    bilgisayar: "How many computers will you use? (optional)",
    mesaj: "Your message (optional)",
    mesajYardim: "Write anything you would like to ask.",
    tesekkur:
      "Thank you. We have received your message. We will reply to the email address you gave us.",
    epostaBos: "Enter your email address so that we can send you the licence file.",
    epostaYanlis: "This email address looks incomplete. Enter it like name@example.com.",
    telefonYanlis:
      "This phone number looks incomplete. Include the country code or leave the field empty.",
    sayiYanlis: "Enter a number from 1 to 9999 or leave the field empty.",
  },
};
