// İngilizce künye, gizlilik ve bulunamayan sayfa (tr/sayfalar.ts). Yalnız Türkçede yazan bilgiler; kanun adı yok.
import type { Sozler } from "../tr";

const mesajNereye: Sozler["sayfalar"]["mesajNereye"] = {
  baslik: "Where does your message go?",
  metin:
    "Your message arrives in our mailbox. The site keeps no other copy. Cloudflare provides the services that run the site and the bot check and deliver the email to us. Cloudflare is a US company: what you write, your internet address (IP) and your browser details may pass through computers in other countries. The service that hosts our mailbox may also have its computers abroad. Cloudflare keeps a log of requests for a while (for example, which page and which browser).",
};

export const sayfalar: Sozler["sayfalar"] = {
  mesajNereye,
  kunye: {
    seoBaslik: "Legal notice",
    seoAciklama:
      "Who founded ASDers, who is responsible for this site and how to reach us: the founders’ names, the country and the email address.",
    baslik: "Legal notice",
    sunan: "Responsible for this site and its content",
    sunanDeger: "ASDers: Adem Semiz and Alparslan Semiz",
    ulke: "Country",
    eposta: "Email",
    not: "ASDers is a brand of Adem Semiz and Alparslan Semiz. The name joins the founders’ initials and “ders”, the Turkish word for lesson. Alparslan Semiz will reply to your message. You can also use the email address below for questions about invoices and payments.",
    ayrintiBasligi: "Details",
    ulasBaslik: "Contact us",
    ulasDugme: "Use the form",
    ilgiliBaslik: "Related pages",
    ilgili: [
      { ad: "Who we are", yol: "#biz", soz: "The people behind ASDers." },
      { ad: "Privacy", yol: "gizlilik/", soz: "Where form messages and emails go." },
      { ad: "Contact", yol: "iletisim/", soz: "Write your question." },
    ],
  },
  gizlilik: {
    seoBaslik: "Privacy",
    seoAciklama:
      "This site sets no cookies and does not count your visits. We only receive what you send us, by form or by email. This page explains where it goes.",
    icindekiler: "On this page",
    bolumlerBasligi: "Sections",
    soru: "For questions:",
    baslik: "Privacy",
    ozet: "We do not count your visits and we leave no cookies (small data files) on your computer. We only receive what you send us, by form or by email. Your choice of “Light mode” or “Dark mode” is stored only in your browser; it is not a cookie and does not reach us.",
    bolumler: [
      {
        baslik: "If you send the form or an email",
        metin:
          "We receive what you write in the form: your name, your school or centre if you give it, your email address or phone number, and your message. If you send an email, we receive your address and what you write. We use this to reply to you. We do not sell it or use it for advertising.",
      },
      mesajNereye,
      {
        baslik: "Bot check",
        metin:
          "We use Cloudflare Turnstile to keep bots from using the form. The check starts when you touch the form on the Contact page, click it or move into one of its boxes. It looks at your internet address and browser details to work out whether you are a bot. Your internet address is also used briefly to stop many messages being sent in a row.",
      },
      {
        baslik: "Asking, correcting, deleting",
        metin:
          "You can ask what information we hold about you, and ask us to correct or delete it: write to {eposta}. If you ask us to delete it, we will; invoice and licence records that we must keep are the exception.",
      },
      {
        baslik: "ASDers Çizelge",
        metin:
          "For now, this page covers only this site and its form. When ASDers Çizelge is released, its privacy information will be added here.",
      },
      {
        baslik: "Who should you ask?",
        metin:
          "ASDers (Adem Semiz and Alparslan Semiz) is responsible for this information. Send your questions to {eposta}.",
      },
    ],
    tarih: "We last updated this page in December 2026.",
  },
  yok: {
    seoBaslik: "Page not found",
    seoAciklama:
      "There is no page at this address. The link may be old or the address incomplete. You can go to the home page or write to us.",
    baslik: "There is no page at this address",
    metin: "The link may be old, or the address may be incomplete.",
    urun: "Looking for ASDers Çizelge? See Products on the home page.",
    sayfalarBaslik: "Pages on this site",
    sayfalar: [
      { ad: "Who we are", yol: "#biz", soz: "The people behind ASDers." },
      { ad: "Contact", yol: "iletisim/", soz: "Write to us if you cannot find something." },
      { ad: "Legal notice", yol: "kunye/", soz: "Who is responsible for the site." },
      { ad: "Privacy", yol: "gizlilik/", soz: "Where your messages go." },
    ],
    anaSayfa: "Go to the home page",
    yaz: "Write to us",
  },
};
