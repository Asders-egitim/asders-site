// Elle bırakma: boş yere taşır, dolu saatte aynı sınıfın iki dersi yer değiştirir. Boş saat komşu dersi
// oynatmaz: iki saat sığmıyorsa nedeni söylenir. Ders kendi sınıfının satırından çıkmaz.
import { dersBul, engelBul, gozdeki, saatleri, sigdir, yerlestir } from "./kurallar";
import type { Ders, Durum, Engel, Yer } from "./tipler";

export type Birakma =
  | { readonly tur: "tasindi"; readonly durum: Durum; readonly yer: Yer }
  | { readonly tur: "takas"; readonly durum: Durum; readonly yer: Yer; readonly obur: Ders }
  /** Kendi yeri: hiçbir şey değişmez. */
  | { readonly tur: "kendisi"; readonly yer: Yer }
  /** `gecemeyen` doluysa kurala takılan tutulan ders değil, onun eski yerine geçecek olan derstir. */
  | {
      readonly tur: "engel";
      readonly yer: Yer;
      readonly neden: Engel;
      readonly gecemeyen?: Ders;
    };

/** `obur` yerinden kalkar, iki ders birbirinin başladığı saate geçer. */
function takas(kalkmis: Durum, ders: Ders, obur: Ders, inilen: Yer): Birakma {
  const yer = obur.yer ?? inilen;
  const bos = yerlestir(kalkmis, obur.id, null);
  const neden = engelBul(bos, ders.id, yer);
  if (neden) {
    // Neden, basılan saatin diliyle söylenir (6. saate basan 5. saati okumasın).
    return { tur: "engel", yer: inilen, neden: engelBul(bos, ders.id, inilen) ?? neden };
  }
  const konmus = yerlestir(bos, ders.id, yer);
  const oburNeden = ders.yer && engelBul(konmus, obur.id, ders.yer);
  return oburNeden
    ? { tur: "engel", yer: inilen, neden: oburNeden, gecemeyen: obur }
    : { tur: "takas", durum: yerlestir(konmus, obur.id, ders.yer), yer, obur };
}

/** `nereye`: basılan kutu. Sonucun `yer`i dersin gerçekten başlayacağı saattir. */
export function birakmaSonucu(durum: Durum, id: string, nereye: Yer): Birakma {
  const ders = dersBul(durum, id);
  if (gozdeki(durum, ders.sinif.id, nereye)?.id === id) {
    return { tur: "kendisi", yer: ders.yer ?? nereye };
  }
  const kalkmis = yerlestir(durum, id, null);
  // Basılan saatte ders varsa o dersin başı okunur: iki saatlik ders tek kutudur.
  const basilan = gozdeki(kalkmis, ders.sinif.id, nereye);
  if (basilan) {
    return takas(kalkmis, ders, basilan, basilan.yer ?? nereye);
  }
  const yer = sigdir(nereye);
  const yandaki = saatleri(yer)
    .map((saat) => gozdeki(kalkmis, ders.sinif.id, saat))
    .find((d) => d !== undefined);
  if (yandaki) {
    return { tur: "engel", yer, neden: { tur: "dolu", ders: yandaki } };
  }
  const neden = engelBul(kalkmis, id, yer);
  return neden
    ? { tur: "engel", yer, neden }
    : { tur: "tasindi", durum: yerlestir(durum, id, yer), yer };
}

/** Ders tutulurken kendi satırındaki kutunun işareti. */
export type Isaret = "kaynak" | "olur" | "takas" | "engel";

const ISARETLER: Readonly<Record<Birakma["tur"], Isaret>> = {
  kendisi: "kaynak",
  tasindi: "olur",
  takas: "takas",
  engel: "engel",
};

export const isaret = (durum: Durum, id: string, yer: Yer): Isaret =>
  ISARETLER[birakmaSonucu(durum, id, yer).tur];
