// Bir öğretmenin haftalık programı: gün gün, saat sırasıyla. Telefondaki PDF önizlemesi okur.
import type { Durum, Sinif } from "./tipler";

export interface GunProgrami {
  readonly gun: number;
  readonly dersler: readonly { readonly saat: number; readonly sinif: Sinif }[];
}

/** Yalnız dersi olan günler, haftanın sırasıyla. */
export function ogretmenProgrami({ gunSayisi, dersler }: Durum, kod: string): GunProgrami[] {
  const benim = dersler.filter((d) => d.ogretmen.kod === kod);
  return Array.from({ length: gunSayisi }, (_, gun) => ({
    gun,
    dersler: benim
      .flatMap(({ yer, sinif }) => (yer?.gun === gun ? [{ saat: yer.saat, sinif }] : []))
      .sort((a, b) => a.saat - b.saat),
  })).filter((g) => g.dersler.length > 0);
}
