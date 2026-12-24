// İngilizce iletişim formunun ürün açıkken eklenen sözleri ve lisans formu (tr/cizelge/iletisim.ts).
import type { UrunSozleri } from "../../tr/cizelge";
import { iletisim as ortak } from "../iletisim";

export const iletisim: UrunSozleri["iletisim"] = {
  once: "Stuck while using Çizelge? The answer may be on the Help page.",
  onceBaglanti: "See Help",
  donus: "Back to ASDers Çizelge",
  konu: "What are you writing about?",
  konular: {
    "": "Choose",
    lisans: "Licence and price",
    uyar: "Does it suit us?",
    takildim: "I got stuck using ASDers Çizelge",
    cizelge: "About ASDers Çizelge",
    tahta: "Whiteboard app or question-writing tool",
    baska: "Something else",
  },
  ipuclari: {
    lisans: "Tell us how many teachers, branches and computers you have.",
    uyar: "Tell us your teaching days and how many classes and teachers you have.",
    takildim: "Tell us where you open it and what the screen says.",
    tahta: "Tell us which year groups you teach; for the app, also how many whiteboards you have.",
  },
  betiksizLisans:
    "In your email, include the name of your school or centre, your name, how many teachers you have and how many computers you will use.",
  konuHatasi: "Choose what you are writing about.",
  lisansNotu:
    "You can write to us here too; we will send you the price and how to pay. The form on the Licence page also asks for the number of teachers, branches and computers.",
  lisansBaglantisi: "Open the licence form",
  takildim: {
    nerede: "Where do you open Çizelge? (optional)",
    yerler: {
      "": "Choose",
      tarayici: "In a browser",
      windows: "Installed on the computer",
      kurmadan: "The file that runs without installing",
      "tek-dosya": "The “Mozaik.html” file",
      linux: "On Linux",
      bilmiyorum: "I don’t know",
    },
    ekran: "What did the screen say? (optional)",
    ekranYardim: "Copy the text exactly as it appears.",
    mesajYardim:
      "What were you doing, and what happened? A sentence or two is enough. Leave out details such as teachers’ phone numbers.",
  },
};

export const form: UrunSozleri["form"] = {
  ...ortak.form,
  bilgi:
    "ASDers (Adem and Alparslan Semiz) receives this by email, to reply to you and, if you wish, prepare your licence.",
  gizlilik: "Where does it go?",
  robotYeri: "The bot check appears here.",
  yedekYol: "Or email us:",
  epostaKonusu: "ASDers Çizelge licence request",
  kurumHatasi: "Enter the name of your school or centre. If you have none, enter your own name.",
};
