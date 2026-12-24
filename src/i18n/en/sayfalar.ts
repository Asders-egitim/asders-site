// İngilizce künye, gizlilik ve bulunamayan sayfa (tr/sayfalar.ts). Yalnız Türkçede yazan bilgiler; kanun adı yok.
import type { Sozler } from "../tr";

type Bolum = Sozler["sayfalar"]["mesajNereye"];

/** Gizliliğin ürün açıkken de aynı kalan bölümleri (cizelge/yasal.ts yeniden kullanır). */
export const mesajNereye: Bolum = {
  baslik: "Where does your message go?",
  metin:
    "Your message arrives in our mailbox. The site keeps no other copy. We use Cloudflare’s services to run the site and the bot check, and to deliver the email to us. Cloudflare is a US company: what you write, your IP address and your browser details may pass through computers outside Türkiye. The service that hosts our mailbox may also have its computers outside Türkiye. Cloudflare keeps a log of page requests for a while (for example, which page and which browser).",
};

export const gorunumSecimi =
  "Your choice of “Light mode” or “Dark mode” is stored only in your browser; it is not a cookie and does not reach us.";
export const silme: Bolum = {
  baslik: "Seeing, correcting or deleting your information",
  metin:
    "You can ask what information we hold about you, and ask us to correct or delete it: write to {eposta}. If you ask us to delete it, we will, except for invoice and licence records that we have to keep.",
};
export const kime: Bolum = {
  baslik: "Who to contact",
  metin:
    "ASDers (Adem Semiz and Alparslan Semiz) is responsible for your information. Send your questions to {eposta}.",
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
    not: "ASDers is a brand of Adem Semiz and Alparslan Semiz. The name combines the founders’ initials with “ders”, the Turkish word for lesson. Alparslan Semiz will reply to your message. You can also use the email address below for questions about invoices and payments.",
    ayrintiBasligi: "Details",
    ulasBaslik: "Contact us",
    ulasDugme: "Use the form",
    ilgiliBaslik: "Related pages",
    ilgili: [
      { ad: "Who we are", yol: "#biz", soz: "The people behind ASDers." },
      { ad: "Privacy", yol: "gizlilik/", soz: "Where form messages and emails go." },
      { ad: "Contact", yol: "iletisim/", soz: "Send us your question." },
    ],
  },
  gizlilik: {
    seoBaslik: "Privacy",
    seoAciklama:
      "This site sets no cookies and does not count your visits. We only receive what you send us, through the form or by email. This page explains where it goes.",
    icindekiler: "On this page",
    bolumlerBasligi: "Sections",
    soru: "Questions? Email",
    baslik: "Privacy",
    ozet: `We do not count your visits and we do not put any cookies (small data files) on your computer. We only receive what you send us, through the form or by email. ${gorunumSecimi}`,
    bolumler: [
      {
        baslik: "If you use the form or email us",
        metin:
          "We receive what you write in the form: your name, the name of your school or centre, if you give it, your email address or phone number, and your message. If you send an email, we receive your address and what you write. We use this to reply to you. We do not sell it or use it for advertising.",
      },
      mesajNereye,
      {
        baslik: "Bot check",
        metin:
          "We use Cloudflare Turnstile to keep bots from using the form. The check starts when you tap or click the form on the Contact page, or move into one of its fields. It looks at your IP address and browser details to work out whether you are a bot. Your IP address is also used briefly to stop many messages being sent in a row.",
      },
      silme,
      {
        baslik: "ASDers Çizelge",
        metin:
          "For now, this page covers only this site and its form. When ASDers Çizelge is released, its privacy information will be added here.",
      },
      kime,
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
      {
        ad: "Contact",
        yol: "iletisim/",
        soz: "Write to us if you cannot find what you are looking for.",
      },
      { ad: "Legal notice", yol: "kunye/", soz: "Who is responsible for the site." },
      { ad: "Privacy", yol: "gizlilik/", soz: "Where your messages go." },
    ],
    anaSayfa: "Go to the home page",
    yaz: "Write to us",
  },
};
