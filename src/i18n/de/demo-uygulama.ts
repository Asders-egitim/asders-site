// Çerçevenin içindeki Almanca sözler: uygulamada yazdığı gibidir (e2e/cizelge/gercek.de.json, i18n/demo.test.ts).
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

const gunler = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag"];
const gunlerKisa = ["Mo", "Di", "Mi", "Do", "Fr"];

const gunAdi = (gun: number): string => gunler[gun] ?? "";
const yerAdi = ({ gun, saat }: Yer): string => `${gunAdi(gun)}, ${saat + 1}. Stunde`;
/** İki saatlik dersin yeri: "Montag, 1.–2. Stunde". */
export const dersYeri = ({ gun, saat }: Yer): string =>
  `${gunAdi(gun)}, ${saat + 1}.–${saat + 2}. Stunde`;

/** Günlerin adları ve bir saatin adı. */
export const takvim = { gunler, gunlerKisa, yerAdi };

const saatliAd = saatliAdlar(yerAdi);

function engelSozu(neden: Engel): string {
  switch (neden.tur) {
    case "ara":
      return `Ein Block aus 2 Stunden würde die lange Pause am ${gunAdi(neden.gun)} teilen (nach der 4. Stunde)`;
    case "sabit":
      return `Die Stunde von ${neden.ders.sinif.ad} am ${yerAdi(neden.yer)}, ist angeheftet`;
    case "kapali":
      return `Die ${neden.yer.saat + 1}. Stunde am ${gunAdi(neden.yer.gun)} ist für ${neden.ogretmen.ad} gesperrt`;
    case "mesgul":
      return `${neden.ogretmen.ad} ist am ${gunAdi(neden.yer.gun)} in der ${neden.yer.saat + 1}. Stunde bei Klasse ${neden.sinif.ad}`;
    case "gunluk":
      return `Klasse ${neden.ders.sinif.ad} darf am ${gunAdi(neden.gun)} höchstens ${neden.sinir} Stunden ${neden.ders.ogretmen.brans} haben; hier wären es ${neden.olan}`;
  }
}

/** Boş görünen saatler neden almıyor. */
function bosSozu({ ogretmen }: Ders, neden: BosNeden | null): string {
  if (neden === null) return "Es gibt keine freie Stunde, in die diese Stunde passt";
  if (neden === "derste")
    return `${ogretmen.ad} ist in den scheinbar freien Stunden in einer anderen Klasse`;
  if (neden === "gelmiyor") return `${ogretmen.ad} kommt in den scheinbar freien Stunden nicht`;
  return neden === "sigmaz" ? "Ein Block aus 2 Stunden passt nicht in den Tag" : engelSozu(neden);
}

const takasOlacak = (ders: Ders, obur: Ders): string =>
  `${saatliAd(ders)} und ${saatliAd(obur)} werden getauscht`;

/** Branşın uygulamadaki Almanca adı ve kısaltması, örnek verideki Türkçe adıyla. */
export const ornek = okulOrnegi({
  Matematik: ["Mathematik", "Mat"],
  Türkçe: ["Türkisch", "Tür"],
  Fizik: ["Physik", "Phy"],
  Geometri: ["Geometrie", "Geo"],
  Kimya: ["Chemie", "Che"],
  Biyoloji: ["Biologie", "Bio"],
  Edebiyat: ["Literatur", "Lit"],
  Tarih: ["Geschichte", "Ges"],
  Coğrafya: ["Erdkunde", "Erd"],
});

export const uygulama = {
  programAdi: "1. Halbjahr 2026/27",
  geriAl: "Rückgängig",
  sekmeler: ["Stundenplan", "Heute", "Lehrkräfte", "Klassen", "Drucken und senden", "Schule"],
  sinif: "Klasse",
  diz: "Stundenplan erstellen",
  diziliyor: "Wird erstellt…",
  hazir: "Plan fertig",
  bastanDizildi: "Der Stundenplan wurde neu erstellt.",
  vazgec: "Abbrechen",
  alindi: ({ sinif, ogretmen, yer }: Ders): string =>
    `${sinif.ad} · ${ogretmen.kod} ${ogretmen.brans}${yer ? ` (${dersYeri(yer)})` : ""} aufgenommen. ← → Stunde · Strg+← → passende Stunde · ↑ ↓ Tag · Eingabe legt ab · Esc bricht ab`,
  yesil: (kip: Kip): string =>
    `Grüne Stunde mit Punkt ${kip === "dokunma" ? "antippen" : "anklicken"}`,
  otekiGunler: (yerler: readonly Yer[]): string => `Passt: ${saatListesi(gunlerKisa, yerler)}`,
  yerYok: bosSozu,
  takasEki: "⇄ tauscht die Stunden.",
  birakilabilir: "Hier kann abgelegt werden.",
  satirDisi: (sinif: string): string =>
    `Diese Stunde kann nur in die Zeile von ${sinif} gelegt werden.`,
  ret: ({ neden, gecemeyen }: Ret): string =>
    gecemeyen
      ? `Kein Tausch, ${saatliAd(gecemeyen)} kann nicht an die alte Stelle: ${engelSozu(neden)}`
      : engelSozu(neden),
  kisaRet: ({ neden, gecemeyen }: Ret): string =>
    `${gecemeyen ? "Kein Tausch: " : ""}${engelSozu(neden)}`,
  retBildirimi: (neden: string): string => `Nicht abgelegt, Sie halten die Stunde noch: ${neden}.`,
  takasOlacak,
  soru: { baslik: "Die Stunden tauschen?", evet: "Tauschen" },
  vazgecildi: "Verschieben abgebrochen.",
  gunSecici: "Im Raster gezeigte Tage",
  onceki: { gun: "Vorheriger Tag", yarim: "Vorherige Tage" },
  sonraki: { gun: "Nächster Tag", yarim: "Nächste Tage" },
  aralik: (ilk: number, son: number): string => gunAraligi(gunlerKisa, ilk, son),
  kisaSinif: (ad: string): string => ad,
  derslik: (ad: string): string => `Raum ${ad}`,
  zilBasi,
  zil,
};
