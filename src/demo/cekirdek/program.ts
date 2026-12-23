// Bir öğretmenin haftalık programı: gün gün, art arda saatler tek blok. Telefondaki PDF önizlemesi okur.
import type { Durum } from "./tipler";

/** Art arda saatler; `bas` ve `son` dahil, 0'dan başlar. */
interface Blok {
  readonly bas: number;
  readonly son: number;
}

export interface GunProgrami {
  readonly gun: number;
  readonly bloklar: readonly Blok[];
}

function bloklar(saatler: readonly number[]): Blok[] {
  const sonuc: Blok[] = [];
  for (const saat of saatler.toSorted((a, b) => a - b)) {
    const onceki = sonuc.at(-1);
    if (onceki && onceki.son === saat - 1) {
      sonuc[sonuc.length - 1] = { bas: onceki.bas, son: saat };
    } else {
      sonuc.push({ bas: saat, son: saat });
    }
  }
  return sonuc;
}

/** Yalnız dersi olan günler, haftanın sırasıyla. */
export function ogretmenProgrami({ gunSayisi, dersler }: Durum, ogretmen: string): GunProgrami[] {
  const benim = dersler.filter((d) => d.ogretmen === ogretmen);
  return Array.from({ length: gunSayisi }, (_, gun) => ({
    gun,
    bloklar: bloklar(benim.flatMap((d) => (d.yer?.gun === gun ? [d.yer.saat] : []))),
  })).filter((g) => g.bloklar.length > 0);
}
