// Çeviri girişi: dil -> sözler. `Record<Dil, Ceviri>` yeni bir dil eklenince çevirisiz derlemeyi kırar.
// Ürünün sözleri ayrıdır; hangi dilde yayımlandığı ayrı bir listedir (site.config.json `cizelgeDilleri`).
import type { Dil } from "../lib/adres";
import { de } from "./de";
import { cizelgeDe } from "./de/cizelge";
import { en } from "./en";
import { cizelgeEn } from "./en/cizelge";
import { type Ceviri, tr } from "./tr";
import { cizelge, type UrunSozleri } from "./tr/cizelge";

export const ceviriler: Record<Dil, Ceviri> = { tr, en, de };

export const ceviri = (dil: Dil): Ceviri => ceviriler[dil];

export const urunCevirileri: Record<Dil, UrunSozleri> = {
  tr: cizelge,
  en: cizelgeEn,
  de: cizelgeDe,
};

export const urunSozleri = (dil: Dil): UrunSozleri => urunCevirileri[dil];
