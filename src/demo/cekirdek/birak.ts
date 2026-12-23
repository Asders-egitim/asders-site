// Elle bırakma: boş göze taşır, dolu gözde iki ders yer değiştirir. Ret yalnız gerçek bir kural içindir.
import { dersBul, gozdeki, kuralEngeli, yerlestir } from "./kurallar";
import type { Ders, Durum, Engel, Yer } from "./tipler";

export type Birakma =
  | { readonly tur: "tasindi"; readonly durum: Durum }
  | { readonly tur: "takas"; readonly durum: Durum; readonly obur: Ders }
  /** Kendi gözü: hiçbir şey değişmez. */
  | { readonly tur: "kendisi" }
  /** Aynı dersin başka saati: yer değiştirmek hiçbir şeyi değiştirmez. */
  | { readonly tur: "ayniDers" }
  /** `obur` doluysa kurala takılan tutulan ders değil, `gun` gününe geçecek olan öbür derstir. */
  | {
      readonly tur: "engel";
      readonly neden: Engel;
      readonly obur?: { readonly ders: Ders; readonly gun: number };
    };

function takas(durum: Durum, ders: Ders, obur: Ders, yer: Yer): Birakma {
  const sonra = yerlestir(yerlestir(durum, ders.id, yer), obur.id, ders.yer);
  const neden = kuralEngeli(sonra, ders.id, yer.gun);
  if (neden) {
    return { tur: "engel", neden };
  }
  const gun = ders.yer?.gun;
  const oburNeden = gun === undefined ? null : kuralEngeli(sonra, obur.id, gun);
  return oburNeden && gun !== undefined
    ? { tur: "engel", neden: oburNeden, obur: { ders: obur, gun } }
    : { tur: "takas", durum: sonra, obur };
}

export function birakmaSonucu(durum: Durum, id: string, yer: Yer): Birakma {
  const ders = dersBul(durum, id);
  const obur = gozdeki(durum, yer);
  if (obur?.id === id) {
    return { tur: "kendisi" };
  }
  if (obur?.ad === ders.ad) {
    return { tur: "ayniDers" };
  }
  if (obur) {
    return takas(durum, ders, obur, yer);
  }
  const neden = kuralEngeli(durum, id, yer.gun);
  return neden ? { tur: "engel", neden } : { tur: "tasindi", durum: yerlestir(durum, id, yer) };
}

/**
 * Ders tutulurken gözün işareti. "engel": tutulan ders o güne bir kural yüzünden giremez.
 * "yok": tutulan girebilir ama oradaki ders buraya gelemez (ya da aynı derstir).
 */
export type Isaret = "kaynak" | "olur" | "engel" | "yok";

export function isaret(durum: Durum, id: string, yer: Yer): Isaret {
  const sonuc = birakmaSonucu(durum, id, yer);
  switch (sonuc.tur) {
    case "kendisi":
      return "kaynak";
    case "ayniDers":
      return "yok";
    case "engel":
      return kuralEngeli(durum, id, yer.gun) ? "engel" : "yok";
    default:
      return "olur";
  }
}
