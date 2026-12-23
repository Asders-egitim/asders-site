// Bir ders bir yere konabilir mi; konamıyorsa neden. Girdi hiç değiştirilmez.
import type { Ders, Durum, Engel, Yer } from "./tipler";
import { BLOK, SON_SAAT } from "./veri";

export function dersBul(durum: Durum, id: string): Ders {
  const ders = durum.dersler.find((d) => d.id === id);
  if (!ders) {
    throw new Error(`bilinmeyen ders: ${id}`);
  }
  return ders;
}

export const ayniYer = (a: Yer | null | undefined, b: Yer | null | undefined): boolean =>
  a?.gun === b?.gun && a?.saat === b?.saat;

export function gozdeki(durum: Durum, sinif: string, yer: Yer): Ders | undefined {
  return durum.dersler.find((d) => d.yer && d.sinif.id === sinif && ayniYer(d.yer, yer));
}

/**
 * Dersi o yere koymayı engelleyen kural; gözün dolu olup olmadığına bakmaz. Sıra uygulamanınkidir: güne
 * sığmıyor, öğretmen kapalı, öğretmen başka sınıfta, sınıfın günlük sınırı.
 */
export function engelBul(durum: Durum, id: string, yer: Yer): Engel | null {
  const ders = dersBul(durum, id);
  const { ogretmen, sinif } = ders;
  if (yer.saat >= SON_SAAT) {
    return { tur: "sigmaz" };
  }
  if (durum.kapali.some((k) => k.ogretmen === ogretmen.kod && k.gun === yer.gun)) {
    return { tur: "kapali", ogretmen, yer };
  }
  const oburleri = durum.dersler.filter(
    (d) => d.id !== id && d.ogretmen.kod === ogretmen.kod && d.yer?.gun === yer.gun,
  );
  const baska = oburleri.find((d) => d.sinif.id !== sinif.id && d.yer?.saat === yer.saat);
  if (baska) {
    return { tur: "mesgul", ogretmen, yer, sinif: baska.sinif };
  }
  const olan = (oburleri.filter((d) => d.sinif.id === sinif.id).length + 1) * BLOK;
  return olan > durum.gunlukSinir
    ? { tur: "gunluk", ders, gun: yer.gun, sinir: durum.gunlukSinir, olan }
    : null;
}

/** Dersi verilen yere yazar (null: bekleyenlere alır); kural denetlemez. */
export function yerlestir(durum: Durum, id: string, yer: Yer | null): Durum {
  return { ...durum, dersler: durum.dersler.map((d) => (d.id === id ? { ...d, yer } : d)) };
}

/** Bütün dersleri bekleyenlere alır. */
export function bosalt(durum: Durum): Durum {
  return { ...durum, dersler: durum.dersler.map((d) => ({ ...d, yer: null })) };
}

/** Henüz yerleşmemiş ders saati sayısı. */
export const bekleyenSaat = (durum: Durum): number =>
  durum.dersler.filter((d) => !d.yer).length * BLOK;
