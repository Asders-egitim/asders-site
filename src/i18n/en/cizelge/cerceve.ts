// İngilizce ürün sayfalarının ortak sözleri (tr/cizelge/cerceve.ts) ve birden çok sayfanın kullandığı görüntü ve form sözleri.
import type { UrunSozleri } from "../../tr/cizelge";
import { surumeGore } from "../../tr/cizelge/surum-sozu";
import { gorseller } from "./gorseller";
import { form, iletisim } from "./iletisim";
import { okulKapsami } from "./yapmaz";

type Cerceve = Pick<
  UrunSozleri,
  | "eskiAd"
  | "bulunamadi"
  | "ogAlt"
  | "sureNotu"
  | "eylem"
  | "gonder"
  | "kapanis"
  | "gezinti"
  | "programTarifi"
  | "gorseller"
  | "iletisim"
  | "form"
>;

export const cerceve: Cerceve = {
  gorseller,
  iletisim,
  form,
  eskiAd:
    "ASDers Çizelge used to be called Mozaik; you will see that name on downloaded files and on the icon.",
  bulunamadi: "Looking for ASDers Çizelge? Go to the product page.",
  ogAlt:
    "The name ASDers Çizelge, the heading “Timetabling for schools and tutoring centres” and the Saturday screen of a finished timetable: the lessons of seven classes",
  sureNotu: "The 7-day trial starts on the first day you enter your own data.",
  eylem: {
    tarayicidaAc: "Open in browser",
    windowsIndir: "Download for Windows",
    linuxIndir: "Download for Linux",
    bizeYazin: "Get in touch",
    acilir: "Nothing to install: it opens in a browser such as Chrome.",
    dokunmatik: "Çizelge is made for a computer screen.",
  },
  gonder: {
    baslik: "ASDers Çizelge, timetabling software",
    metin:
      "ASDers Çizelge builds the weekly timetable and never places a lesson when a teacher is not available. 7-day trial. Open it on a computer: {adres}",
    sozler: {
      dugme: "Send yourself the link",
      grup: "Ways to send",
      whatsapp: "Send by WhatsApp",
      eposta: "Send by email",
      kopyala: "Copy the link",
      kopyalandi: "Copied",
      elle: "Select the address and copy it.",
      adres: "Link address",
      onceAdres: "or type",
      sonraAdres: "on your computer",
      konu: "Link",
    },
  },
  kapanis: {
    dene: "Try it yourself",
    lisans: "Try it first",
  },
  gezinti: {
    ozellikler: "Features",
    indir: "Download",
    lisans: "Licence",
    yardim: "Help",
    yenilikler: "What’s new",
    neredesiniz: "You are here",
  },
  programTarifi: `ASDers Çizelge builds the weekly timetable for tutoring and study centres. ${okulKapsami} ${surumeGore(
    "It opens in a browser or can be downloaded for Windows and Linux.",
    "It opens in a browser.",
  )}`,
};
