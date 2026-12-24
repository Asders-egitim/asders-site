// İngilizce sahnenin bütün sözleri; anahtarlar tr/cizelge/demo.ts ile aynı. Pazartesi'den cumaya (ADR 0017).
import type { Yer } from "../../demo/cekirdek/tipler";
import { gunAraligi, okunanDers, type Ret } from "../demo-ortak";
import type { Demo } from "../tr/cizelge/demo";
import { dersYeri, ornek, takvim, uygulama } from "./demo-uygulama";

const site: Demo["site"] = {
  orneginAdi: "Live example: the same timetable on a computer, a tablet and a phone",
  ornek: "Pick a lesson.",
  ornekSonu: "Nothing is saved.",
  ornekDurgun: "A sample weekly timetable.",
  isaretlerBaslik: "Key",
  isaretler: [
    { im: "olur", simge: "●", metin: "Fits" },
    { im: "takas", simge: "⇄", metin: "Swaps" },
    { im: "engel", simge: "✕", metin: "Does not fit" },
  ],
  cihazlar: { ekran: "Computer", tablet: "Tablet", telefon: "Phone" },
  oneAl: {
    ekran: "Bring the computer to the front",
    tablet: "Bring the tablet to the front",
    telefon: "Bring the phone to the front",
  },
};

function konamaz({ neden, gecemeyen }: Ret): string {
  const takilan = gecemeyen ? `${gecemeyen.ogretmen.ad} cannot move into the old slot, ` : "";
  switch (neden.tur) {
    case "ara":
      return "does not fit: a two-hour lesson would split the long break";
    case "sabit":
      return "does not fit: the lesson there is pinned";
    case "kapali":
      return `does not fit: ${takilan}${neden.ogretmen.ad} is not in that day`;
    case "mesgul":
      return `does not fit: ${takilan}${neden.ogretmen.ad} is with class ${neden.sinif.ad} then`;
    case "gunluk":
      return `does not fit: ${takilan}there are already ${neden.sinir} hours of ${neden.ders.ogretmen.brans} that day`;
  }
}

/** Yalnız okuyucuya, en çok üç tanesi: "Monday, period 5; Tuesday, period 5; and 4 more". */
const uygunSaatler = (yerler: readonly Yer[]): string => {
  const kalan = yerler.length - 3;
  return `${yerler.slice(0, 3).map(takvim.yerAdi).join("; ")}${kalan > 0 ? `; and ${kalan} more` : ""}`;
};

const okuyucu: Demo["okuyucu"] = {
  gozAdi: (yer, ders, sonuc) => {
    const ad = ders
      ? `${ders.ogretmen.ad}, ${ders.ogretmen.brans}, ${dersYeri(yer)}`
      : `Empty, ${takvim.yerAdi(yer)}`;
    return sonuc ? `${ad}, ${sonuc}` : ad;
  },
  tablo: (ilk, son) =>
    `Weekly timetable for three classes; showing ${gunAraligi(takvim.gunler, ilk, son)}`,
  klavye:
    "Move with the arrow keys; Page Up and Page Down change the day. T picks up a lesson, Enter drops it, Esc cancels, Ctrl+Z undoes. While you hold a lesson, the up and down arrows change the day; Ctrl with the left or right arrow goes to a free period.",
  dizildi: (saat) => `Timetable ready, ${saat} lesson hours placed.`,
  alindi: (ders, { yerler, yerYok, klavye }) =>
    `${ders.ogretmen.ad} picked up. ${yerler.length > 0 ? `Fits: ${uygunSaatler(yerler)}` : yerYok}.${klavye ? " Ctrl with the left or right arrow goes to a free period." : ""}`,
  sonuc: { olur: "fits", takas: "swaps" },
  konamaz,
  diziliyor: "Building the timetable.",
  bastanDizildi: (saat) =>
    `The timetable has been rebuilt, ${saat} lesson hours. The lesson you moved is back in its old place.`,
  tasindi: (ders) =>
    `${okunanDers(ders)}: moved${ders.yer ? ` to ${dersYeri(ders.yer)}` : ""}. Changed on the other devices too.`,
  yerDegisti: (ders, obur) =>
    `${okunanDers(ders)} and ${okunanDers(obur)} swapped places. Changed on the other devices too.`,
  geriAlindi: "The last change was undone.",
  sayfa: (ilk, son) => `Showing ${gunAraligi(takvim.gunler, ilk, son)}.`,
  onde: {
    ekran: "Computer in front.",
    tablet: "Tablet in front.",
    telefon: "Phone in front.",
  },
};

export const demoEn: Demo = {
  ...ornek,
  ...takvim,
  uygulama,
  site,
  okuyucu,
  telefon: {
    brans: (brans) => `${brans} teacher`,
    ders: (saat, sinif) => `${uygulama.zilBasi(saat)} ${sinif}`,
    sinifKolu: "",
    kisaSinif: uygulama.kisaSinif,
    haftasi: "Teacher’s week",
    dersYok: "No lessons",
    kapali: "Not in",
  },
};
