// Almanca ürün sayfalarının ortak sözleri (tr/cizelge/cerceve.ts).
import type { UrunSozleri } from "../../tr/cizelge";
import { surumeGore } from "../../tr/cizelge/surum-sozu";
import { okulKapsami } from "./yapmaz";

const programTarifi = `ASDers Çizelge erstellt den Wochenstundenplan für Nachhilfeinstitute und Lernzentren. ${okulKapsami} ${surumeGore(
  "Es öffnet sich im Browser oder wird für Windows und Linux heruntergeladen.",
  "Es öffnet sich im Browser.",
)}`;

const gonder: UrunSozleri["gonder"] = {
  baslik: "ASDers Çizelge, Software für Stundenpläne",
  metin:
    "ASDers Çizelge erstellt den Wochenstundenplan und legt keine Stunde in Zeiten, in denen eine Lehrkraft nicht kann. 7 Tage testen. Am Computer öffnen: {adres}",
  sozler: {
    dugme: "Link an sich selbst senden",
    grup: "Sendeweg",
    whatsapp: "Per WhatsApp senden",
    eposta: "Per E-Mail senden",
    kopyala: "Link kopieren",
    kopyalandi: "Kopiert",
    elle: "Markieren Sie die Adresse und kopieren Sie sie.",
    adres: "Adresse des Links",
    onceAdres: "oder am Computer",
    sonraAdres: "eingeben",
    konu: "Link",
  },
};

export const cerceve = {
  gezinti: {
    ozellikler: "Funktionen",
    indir: "Herunterladen",
    lisans: "Lizenz",
    yardim: "Hilfe",
    yenilikler: "Neuigkeiten",
    neredesiniz: "Sie sind hier",
  },
  eylem: {
    tarayicidaAc: "Im Browser öffnen",
    windowsIndir: "Für Windows herunterladen",
    linuxIndir: "Für Linux herunterladen",
    bizeYazin: "Schreiben Sie uns",
    acilir: "Ohne Installation: Es öffnet sich in einem Browser wie Chrome.",
    dokunmatik: "Çizelge ist für den Computerbildschirm gemacht.",
  },
  kapanis: { dene: "Probieren Sie es aus", lisans: "Testen Sie zuerst" },
  sureNotu: "Die 7 Testtage beginnen an dem Tag, an dem Sie zum ersten Mal eigene Daten eingeben.",
  eskiAd:
    "ASDers Çizelge hieß früher Mozaik; diesen Namen sehen Sie bei heruntergeladenen Dateien und am Symbol.",
  bulunamadi: "Sie suchen ASDers Çizelge? Zur Produktseite.",
  ogAlt:
    "Der Name ASDers Çizelge, die Überschrift „Stundenpläne für Schulen und Nachhilfeinstitute“ und der Samstag einer fertigen Woche: die Stunden von sieben Klassen",
  gonder,
  programTarifi,
};
