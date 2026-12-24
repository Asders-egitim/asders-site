// Çerçevenin içindeki İngilizce sözler: uygulamada yazdığı gibidir (e2e/cizelge/gercek.en.json, i18n/demo.test.ts).
import type { Ders, Engel, Yer } from "../../demo/cekirdek/tipler";
import type { BosNeden } from "../../demo/cekirdek/uygun";
import {
  gunAraligi,
  type Kip,
  type Ret,
  saatListesi,
  saatliAdlar,
  zil,
  zilBasi,
} from "../demo-ortak";
import { okulOrnegi } from "../okul-ornegi";

const gunler = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const gunlerKisa = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const gunAdi = (gun: number): string => gunler[gun] ?? "";
const yerAdi = ({ gun, saat }: Yer): string => `${gunAdi(gun)}, period ${saat + 1}`;
/** İki saatlik dersin yeri: "Monday, periods 1–2". */
export const dersYeri = ({ gun, saat }: Yer): string =>
  `${gunAdi(gun)}, periods ${saat + 1}–${saat + 2}`;

/** Günlerin adları ve bir saatin adı. */
export const takvim = { gunler, gunlerKisa, yerAdi };

const saatliAd = saatliAdlar(yerAdi);

function engelSozu(neden: Engel): string {
  switch (neden.tur) {
    case "ara":
      return `A 2-hour lesson would split the long break on ${gunAdi(neden.gun)} (after period 4)`;
    case "sabit":
      return `The lesson for ${neden.ders.sinif.ad} on ${gunAdi(neden.yer.gun)}, period ${neden.yer.saat + 1}, is pinned`;
    case "kapali":
      return `Period ${neden.yer.saat + 1} on ${gunAdi(neden.yer.gun)} is closed for ${neden.ogretmen.ad}`;
    case "mesgul":
      return `${neden.ogretmen.ad} is with class ${neden.sinif.ad} on ${gunAdi(neden.yer.gun)} at period ${neden.yer.saat + 1}`;
    case "gunluk":
      return `class ${neden.ders.sinif.ad} may have at most ${neden.sinir} hours of ${neden.ders.ogretmen.brans} on ${gunAdi(neden.gun)}; this would make ${neden.olan}`;
  }
}

/** Boş görünen saatler neden almıyor. */
function bosSozu({ ogretmen }: Ders, neden: BosNeden | null): string {
  if (neden === null) return "There is no free hour this lesson can go to";
  if (neden === "derste")
    return `${ogretmen.ad} is with another class at the hours that look empty`;
  if (neden === "gelmiyor") return `${ogretmen.ad} does not come at the hours that look empty`;
  return neden === "sigmaz" ? "A 2-hour lesson does not fit the day" : engelSozu(neden);
}

const takasOlacak = (ders: Ders, obur: Ders): string =>
  `${saatliAd(ders)} and ${saatliAd(obur)} will swap places`;

/** Branşın uygulamadaki İngilizce adı ve kısaltması, örnek verideki Türkçe adıyla. */
export const ornek = okulOrnegi({
  Matematik: ["Mathematics", "Mth"],
  Türkçe: ["Turkish", "Tur"],
  Fizik: ["Physics", "Phy"],
  Geometri: ["Geometry", "Geo"],
  Kimya: ["Chemistry", "Chm"],
  Biyoloji: ["Biology", "Bio"],
  Edebiyat: ["Literature", "Lit"],
  Tarih: ["History", "His"],
  Coğrafya: ["Geography", "Gph"],
});

export const uygulama = {
  programAdi: "Winter term 2026–27",
  geriAl: "Undo",
  sekmeler: ["Timetable", "Today", "Teachers", "Classes", "Print and send", "School"],
  sinif: "Class",
  diz: "Build the timetable",
  diziliyor: "Laying out…",
  hazir: "Timetable done",
  bastanDizildi: "The timetable was made again.",
  vazgec: "Cancel",
  alindi: ({ sinif, ogretmen, yer }: Ders): string =>
    `${sinif.ad} · ${ogretmen.kod} ${ogretmen.brans}${yer ? ` (${dersYeri(yer)})` : ""} picked up. ← → hour · Ctrl+← → free hour · ↑ ↓ day · Enter drops · Esc cancels`,
  yesil: (kip: Kip): string => `${kip === "dokunma" ? "Tap" : "Click"} a green hour with a dot`,
  otekiGunler: (yerler: readonly Yer[]): string => `Fits: ${saatListesi(gunlerKisa, yerler)}`,
  yerYok: bosSozu,
  takasEki: "⇄ swaps lessons.",
  birakilabilir: "It can be dropped here.",
  satirDisi: (sinif: string): string => `This lesson can only be placed on the row of ${sinif}.`,
  ret: ({ neden, gecemeyen }: Ret): string =>
    gecemeyen
      ? `No swap, ${saatliAd(gecemeyen)} cannot take the old place: ${engelSozu(neden)}`
      : engelSozu(neden),
  kisaRet: ({ neden, gecemeyen }: Ret): string =>
    `${gecemeyen ? "No swap: " : ""}${engelSozu(neden)}`,
  retBildirimi: (neden: string): string =>
    `Not placed, you are still holding the lesson: ${neden}.`,
  takasOlacak,
  soru: { baslik: "Swap the two lessons?", evet: "Swap" },
  vazgecildi: "Move cancelled.",
  gunSecici: "Days shown in the grid",
  onceki: { gun: "Previous day", yarim: "Previous days" },
  sonraki: { gun: "Next day", yarim: "Next days" },
  aralik: (ilk: number, son: number): string => gunAraligi(gunlerKisa, ilk, son),
  kisaSinif: (ad: string): string => ad,
  derslik: (ad: string): string => `Room ${ad}`,
  zilBasi,
  zil,
};
