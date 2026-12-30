// İngilizce gizlilik sayfasının ürün sayfaları açıkken gösterilen hâli (tr/cizelge/yasal.ts).
import { cizelge } from "../../../lib/site";
import { siradakiSurum } from "../../../veri/surum";
import type { UrunSozleri } from "../../tr/cizelge";
import { surumeGore } from "../../tr/cizelge/surum-sozu";
import { gorunumSecimi, kime, mesajNereye, sayfalar, silme } from "../sayfalar";

const ortak = sayfalar.gizlilik;

export const gizlilik: UrunSozleri["gizlilik"] = {
  seoBaslik: ortak.seoBaslik,
  seoAciklama:
    "We cannot read your timetable, and this site sets no cookies. What reaches us by form and email, and why ASDers Çizelge connects to the network.",
  baslik: ortak.baslik,
  ozet: `Your timetable stays on your own computer; if you set up cloud backup it reaches us encrypted and we cannot read it. We do not count your visits to this site and we do not put any cookies (small data files) on your computer. ${gorunumSecimi}`,
  bolumler: [
    {
      baslik: "If you send a form",
      metin:
        "We receive what you write in the form. We use it to reply to you and, if you wish, to prepare your licence. We do not sell it or use it for advertising.",
      maddeler: [
        "On the contact form: the subject, your name, your email address or phone number and your message. Your school or centre, if you give it.",
        "If you choose “I got stuck using ASDers Çizelge”, also: where you open Çizelge and what the screen said.",
        "On the licence form: the name of your school or centre, your name and your email address. If you give them, your phone number, the number of teachers, branches and computers, and your message.",
      ],
    },
    {
      baslik: "If you send an email or feedback",
      metin:
        "If you email us, we receive your address, what you write and any files you attach. If you send a note from inside Çizelge, the note and any contact details you leave reach our server. Your timetable file and teachers’ names are not added to it; error logs may be.",
    },
    mesajNereye,
    {
      baslik: "Bot check",
      metin:
        "We use Cloudflare Turnstile to keep bots from using the forms. The check starts when you tap or click a form on the Licence or Contact page, or move into one of its fields. It looks at your IP address and browser details to work out whether you are a bot. Your IP address is also used briefly to stop many messages being sent in a row.",
    },
    silme,
    {
      baslik: "ASDers Çizelge",
      metin:
        "Your timetable, the names of teachers and classes, and phone numbers stay on your own computer. We cannot see them. An account, cloud backup and phone links for teachers are optional; unless you set them up, your timetable does not reach us.",
      maddeler: [
        "The backup file also holds teachers’ names and phone numbers. Keep this in mind when you email or share it.",
        "If you set up cloud backup, your timetables are encrypted on your computer and sent to our server in the European Union. Only your password or your recovery sheet opens them. For the account we also keep your email address; the sign-in code is sent by a company called Brevo.",
        "If you give a teacher a phone link, that teacher’s week is sent encrypted too. Anyone who opens the link can see that week; you can close it at any time.",
        `Without these, the version that opens in a browser (${new URL(cizelge.uygulama).host}) uses the network for three things: opening its page, checking for a new version and delivering a note you send.`,
        `Çizelge installed on a computer${surumeGore("", ` (from version ${siradakiSurum})`)} otherwise uses the network only for updates. This happens when you press “Check for updates” and download the new version. If Microsoft WebView2 is missing on Windows, the installer downloads it from Microsoft.`,
      ],
    },
    kime,
  ],
  tarih: ortak.tarih,
};
