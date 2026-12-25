// İngilizce İletişim sayfası ve formu (tr/iletisim.ts). Hangi dilde yanıt verileceği yazılmaz.
import type { Sozler } from "../tr";

/** Deneme ve ücret, ürün kapalıyken: İletişim ile Çizelge sayfası aynı sözü yazar. */
export const denemeSozu =
  "Once it is released, you can try it for 7 days, starting on the day you enter your own data. You do not need an account or a payment card. After that, you need a paid licence, valid for one year.";

export const iletisim: Sozler["iletisim"] = {
  seoBaslik: "Contact",
  seoAciklama:
    "Ask ASDers a question, or tell us about a task that takes too much time at your school or centre. Alparslan Semiz will reply to your message.",
  baslik: "Contact",
  giris: "Alparslan Semiz will reply to your message.",
  cizelge: "You can also ask us about ASDers Çizelge here.",
  bilgiBasligi: "Before you write",
  yanBaslik: "Other ways to reach us",
  ne: {
    baslik: "What should your message include?",
    genel: [
      "The type and name of your school or centre",
      "How we should reply: by email or by phone",
      "Your question in a sentence or two",
    ],
  },
  hazirlanan: {
    baslik: "When will the other products be ready?",
    metin:
      "We are not yet sharing details or dates for the interactive whiteboard app or the question-writing tool. If you need either of these, write to us.",
  },
  acilinca: {
    baslik: "What will ASDers Çizelge be like?",
    metin: [
      "It has not been released yet. It runs on a computer: you install it on Windows or open it in a browser such as Chrome or Edge. It also opens in a phone browser, but it is not designed for a small screen.",
      denemeSozu,
    ],
  },
  nereyeBag: "Read the privacy page",
  betiksiz: {
    baslik: "Please include in your email:",
    maddeler: [
      "Your name",
      "The name of your school or centre (optional)",
      "Your question; for a licence, also the number of teachers, branches and computers",
    ],
    baglanti: "Start an email with the subject filled in",
  },
  eposta: "Email",
  telefon: "Phone",
  whatsapp: "WhatsApp",
  form: {
    konuAdi: "Subject",
    haberKonusu: "Release of ASDers Çizelge",
    ad: "Your name",
    kurum: "Name of your school or centre (optional)",
    adres: "Your email address or phone number",
    adresYardim: "We will send our reply to this address or number.",
    mesaj: "Your message",
    mesajIstegeBagli: "Your message (optional)",
    sinir: "You can write up to 5000 characters.",
    bilgi:
      "What you write reaches ASDers (Adem and Alparslan Semiz) by email. We use it to reply to you.",
    gizlilik: "Where does your information go?",
    dugme: "Send",
    gonderiliyor: "Sending…",
    denetimBekleniyor: "Preparing the bot check…",
    denetimTamamlanmadi:
      "The bot check is not complete. Tick the box above and press “Send” again.",
    robotYeri: "The bot check will appear here.",
    ozet: "Fields missing or incorrect: {sayi}.",
    tesekkur:
      "Thank you. We have received your message. We will reply to the email address or phone number you gave us.",
    yedekYol: "You can email us instead of using the form:",
    balKovasi: "Leave this field empty",
    epostaKonusu: "About ASDers",
    jsGerekli:
      "The form cannot be sent because JavaScript, which this page needs, is turned off in your browser. Please write to {eposta}.",
    hata: {
      ad: "Enter your name.",
      iletisimBos: "Enter an email address or phone number so that we can reach you.",
      iletisimYanlis:
        "This email address or phone number looks incomplete. Enter the email address like name@example.com and include the country code in the phone number.",
      mesaj: "Write your question in a sentence or two.",
      uzun: "Your message is too long. Shorten it to {sinir} characters or fewer.",
      dogrulama: "The bot check failed. Your message was not sent. Press “Send” again.",
      dogrulamaAcilmadi:
        "The bot check did not load, so the form cannot be sent. Please write to {eposta}.",
      gitmedi:
        "Your message could not be sent. Check your internet connection and press “Send” again.",
      gitmediEposta: "If it still does not work, write to {eposta}.",
      cok: "Too many messages were sent in a short time. Wait a few minutes and press “Send” again.",
    },
  },
};
