// Çeviri girişi: dil -> sözler. `Record<Dil, Ceviri>` yeni bir dil eklenince çevirisiz derlemeyi kırar.
// Ürünün sözleri dil başına ayrıca yazılır: olmayan dilde ürün sayfası yayımlanmaz (site.config.json `cizelgeDilleri`).
import type { Dil } from "../lib/adres";
import { de } from "./de";
import { en } from "./en";
import { type Ceviri, tr } from "./tr";
import { cizelge } from "./tr/cizelge";

export const ceviriler: Record<Dil, Ceviri> = { tr, en, de };

export const ceviri = (dil: Dil): Ceviri => ceviriler[dil];

export type UrunSozleri = typeof cizelge;

export const urunCevirileri: Partial<Record<Dil, UrunSozleri>> = { tr: cizelge };

export function urunSozleri(dil: Dil): UrunSozleri {
  const sozler = urunCevirileri[dil];
  if (sozler === undefined) throw new Error(`ürünün sözleri ${dil} dilinde yok`);
  return sozler;
}
