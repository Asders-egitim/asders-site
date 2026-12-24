// Elle bırakma: boş göze taşır, dolu gözde aynı sınıfın iki dersi yer değiştirir. Ret yalnız gerçek bir
// kural içindir. Ders kendi sınıfının satırından çıkmaz.
import { dersBul, engelBul, gozdeki, yerlestir } from "./kurallar";
import type { Ders, Durum, Engel, Yer } from "./tipler";

export type Birakma =
  | { readonly tur: "tasindi"; readonly durum: Durum }
  | { readonly tur: "takas"; readonly durum: Durum; readonly obur: Ders }
  /** Kendi gözü: hiçbir şey değişmez. */
  | { readonly tur: "kendisi" }
  /** `gecemeyen` doluysa kurala takılan tutulan ders değil, onun eski yerine geçecek olan derstir. */
  | { readonly tur: "engel"; readonly neden: Engel; readonly gecemeyen?: Ders };

function takas(durum: Durum, ders: Ders, obur: Ders, yer: Yer): Birakma {
  const kalkmis = yerlestir(yerlestir(durum, ders.id, null), obur.id, null);
  const neden = engelBul(kalkmis, ders.id, yer);
  if (neden) {
    return { tur: "engel", neden };
  }
  const konmus = yerlestir(kalkmis, ders.id, yer);
  const oburNeden = ders.yer && engelBul(konmus, obur.id, ders.yer);
  return oburNeden
    ? { tur: "engel", neden: oburNeden, gecemeyen: obur }
    : { tur: "takas", durum: yerlestir(konmus, obur.id, ders.yer), obur };
}

export function birakmaSonucu(durum: Durum, id: string, yer: Yer): Birakma {
  const ders = dersBul(durum, id);
  const obur = gozdeki(durum, ders.sinif.id, yer);
  if (obur?.id === id) {
    return { tur: "kendisi" };
  }
  if (obur) {
    return takas(durum, ders, obur, yer);
  }
  const neden = engelBul(durum, id, yer);
  return neden ? { tur: "engel", neden } : { tur: "tasindi", durum: yerlestir(durum, id, yer) };
}

/** Ders tutulurken kendi satırındaki gözün işareti. */
export type Isaret = "kaynak" | "olur" | "takas" | "engel";

const ISARETLER: Readonly<Record<Birakma["tur"], Isaret>> = {
  kendisi: "kaynak",
  tasindi: "olur",
  takas: "takas",
  engel: "engel",
};

export const isaret = (durum: Durum, id: string, yer: Yer): Isaret =>
  ISARETLER[birakmaSonucu(durum, id, yer).tur];
