// Elle bırakma: boş yere taşır; dolu saatte ya da iki saatin sığmadığı boş saatte aynı sınıfın iki dersi yer
// değiştirir. Elle konan ders yerinde sabitlenir (uygulamadaki gibi). Ders kendi sınıfının satırından çıkmaz.
import { dersBul, engelBul, gozdeki, saatleri, sabitle, sigdir, yerlestir } from "./kurallar";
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

/** Dersin kaplayacağı iki saatte duran dersler (kendisi kalkmışken). */
function duranlar(kalkmis: Durum, sinif: string, yer: Yer): Ders[] {
  const hepsi = saatleri(yer).flatMap((saat) => gozdeki(kalkmis, sinif, saat) ?? []);
  return hepsi.filter((d, i) => hepsi.indexOf(d) === i);
}

/**
 * İki ders birbirinin başladığı saate geçer; `inilen`, basılan saatten başlasa dersin kaplayacağı yerdir ve ret
 * onun diliyle söylenir (6. saate basan 5. saati okumasın).
 */
function takas(kalkmis: Durum, ders: Ders, obur: Ders, inilen: Yer): Birakma {
  const yer = obur.yer ?? inilen;
  const bos = yerlestir(kalkmis, obur.id, null);
  const neden = engelBul(bos, ders.id, yer);
  if (neden) {
    return { tur: "engel", yer: inilen, neden: engelBul(bos, ders.id, inilen) ?? neden };
  }
  if (!ders.yer) {
    return { tur: "engel", yer: inilen, neden: { tur: "dolu", ders: obur, yer } };
  }
  const konmus = yerlestir(bos, ders.id, yer);
  const ortak = saatleri(ders.yer).find((saat) => gozdeki(konmus, ders.sinif.id, saat));
  const oburNeden: Engel | null = ortak
    ? { tur: "dolu", ders, yer: ortak }
    : engelBul(konmus, obur.id, ders.yer);
  return oburNeden
    ? { tur: "engel", yer: inilen, neden: oburNeden, gecemeyen: obur }
    : {
        tur: "takas",
        durum: sabitle(yerlestir(konmus, obur.id, ders.yer), [ders.id, obur.id], true),
        yer,
        obur,
      };
}

/** `nereye`: basılan saat. Sonucun `yer`i dersin gerçekten başlayacağı saattir. */
export function birakmaSonucu(durum: Durum, id: string, nereye: Yer): Birakma {
  const ders = dersBul(durum, id);
  const sinif = ders.sinif.id;
  if (gozdeki(durum, sinif, nereye)?.id === id) {
    return { tur: "kendisi", yer: ders.yer ?? nereye };
  }
  const kalkmis = yerlestir(durum, id, null);
  // Basılan saatte ders varsa o dersin başı okunur: iki saatlik ders tek kutudur.
  const yer = gozdeki(kalkmis, sinif, nereye)?.yer ?? sigdir(nereye);
  const [obur, ikinci] = duranlar(kalkmis, sinif, yer);
  const sabit = [obur, ikinci].find((d) => d?.sabit);
  if (sabit) {
    return { tur: "engel", yer, neden: { tur: "sabit", ders: sabit, yer: sabit.yer ?? yer } };
  }
  if (obur && ikinci) {
    return { tur: "engel", yer, neden: { tur: "dolu", ders: obur, yer } };
  }
  if (obur) {
    return takas(kalkmis, ders, obur, yer);
  }
  const neden = engelBul(kalkmis, id, yer);
  return neden
    ? { tur: "engel", yer, neden }
    : { tur: "tasindi", durum: sabitle(yerlestir(durum, id, yer), [id], true), yer };
}

/** Ders tutulurken kendi satırındaki saatin işareti. */
export type Isaret = "kaynak" | "olur" | "takas" | "engel";

const ISARETLER: Readonly<Record<Birakma["tur"], Isaret>> = {
  kendisi: "kaynak",
  tasindi: "olur",
  takas: "takas",
  engel: "engel",
};

export const isaret = (sonuc: Birakma): Isaret => ISARETLER[sonuc.tur];
