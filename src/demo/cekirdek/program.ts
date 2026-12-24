// Bir öğretmenin haftası: gün gün, saat sırasıyla. Telefonun alt yarısı ve küçük görünüşü okur.
import type { Durum, Ogretmen, Sinif } from "./tipler";

export interface GunProgrami {
  readonly gun: number;
  /** Öğretmen o gün hiç gelmiyor. */
  readonly kapali: boolean;
  readonly dersler: readonly {
    readonly id: string;
    readonly saat: number;
    readonly sinif: Sinif;
  }[];
}

/** Haftanın bütün günleri; dersi olmayan günün listesi boştur. */
export function ogretmenProgrami(
  { gunSayisi, dersler, kapali }: Durum,
  kod: string,
): GunProgrami[] {
  const benim = dersler.filter((d) => d.ogretmen.kod === kod);
  return Array.from({ length: gunSayisi }, (_, gun) => ({
    gun,
    kapali: kapali.some((k) => k.ogretmen === kod && k.gun === gun),
    dersler: benim
      .flatMap(({ id, yer, sinif }) => (yer?.gun === gun ? [{ id, saat: yer.saat, sinif }] : []))
      .sort((a, b) => a.saat - b.saat),
  }));
}

export function ogretmenBul({ dersler }: Durum, kod: string): Ogretmen {
  const ders = dersler.find((d) => d.ogretmen.kod === kod);
  if (!ders) {
    throw new Error(`bilinmeyen öğretmen: ${kod}`);
  }
  return ders.ogretmen;
}
