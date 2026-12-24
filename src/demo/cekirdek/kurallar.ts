// Bir ders bir yere konabilir mi; konamıyorsa neden. Girdi hiç değiştirilmez.
import type { Ders, Durum, Engel, Yer } from "./tipler";
import { ARA, BLOK, SON_BASLANGIC } from "./veri";

export function dersBul(durum: Durum, id: string): Ders {
  const ders = durum.dersler.find((d) => d.id === id);
  if (!ders) {
    throw new Error(`bilinmeyen ders: ${id}`);
  }
  return ders;
}

/** Dizilmiş ders o saati kaplıyor mu. */
const kaplar = (ders: Ders, { gun, saat }: Yer): boolean =>
  ders.yer?.gun === gun && saat >= ders.yer.saat && saat < ders.yer.saat + BLOK;

/** Sınıfın o saatinde duran ders (dersin ikinci saati de sayılır). */
export function gozdeki(durum: Durum, sinif: string, yer: Yer): Ders | undefined {
  return durum.dersler.find((d) => d.sinif.id === sinif && kaplar(d, yer));
}

/** Yerinden başlayan dersin kapladığı saatler. */
export const saatleri = ({ gun, saat }: Yer): Yer[] =>
  Array.from({ length: BLOK }, (_, i) => ({ gun, saat: saat + i }));

/** Günün sonuna taşan yer, dersin bütünüyle sığdığı son saatten okunur (uygulamadaki gibi). */
export const sigdir = ({ gun, saat }: Yer): Yer => ({ gun, saat: Math.min(saat, SON_BASLANGIC) });

function kisiEngeli(durum: Durum, { id, ogretmen, sinif }: Ders, yer: Yer): Engel | null {
  if (durum.kapali.some((k) => k.ogretmen === ogretmen.kod && k.gun === yer.gun)) {
    return { tur: "kapali", ogretmen, yer };
  }
  const baska = durum.dersler.find(
    (d) =>
      d.id !== id && d.ogretmen.kod === ogretmen.kod && d.sinif.id !== sinif.id && kaplar(d, yer),
  );
  return baska ? { tur: "mesgul", ogretmen, yer, sinif: baska.sinif } : null;
}

/**
 * Dersi o yere koymayı engelleyen kural; sınıfın o saatte dolu olup olmadığına bakmaz. Sıra uygulamanınkidir:
 * uzun teneffüs, öğretmenin kapalı saati, öğretmen başka sınıfta, sınıfın günlük sınırı.
 */
export function engelBul(durum: Durum, id: string, yer: Yer): Engel | null {
  const ders = dersBul(durum, id);
  if (yer.saat < ARA && yer.saat + BLOK > ARA) {
    return { tur: "ara", gun: yer.gun };
  }
  for (const saat of saatleri(yer)) {
    const engel = kisiEngeli(durum, ders, saat);
    if (engel) {
      return engel;
    }
  }
  const ayniDers = durum.dersler.filter(
    (d) =>
      d.id !== id &&
      d.sinif.id === ders.sinif.id &&
      d.ogretmen.kod === ders.ogretmen.kod &&
      d.yer?.gun === yer.gun,
  );
  const olan = (ayniDers.length + 1) * BLOK;
  return olan > durum.gunlukSinir
    ? { tur: "gunluk", ders, gun: yer.gun, sinir: durum.gunlukSinir, olan }
    : null;
}

/** Dersi verilen yere yazar (null: haftadan alır); kural denetlemez. */
export function yerlestir(durum: Durum, id: string, yer: Yer | null): Durum {
  return { ...durum, dersler: durum.dersler.map((d) => (d.id === id ? { ...d, yer } : d)) };
}

/** Dersleri yerlerinde sabitler ya da sabitlemeyi kaldırır. */
export const sabitle = (durum: Durum, idler: readonly string[], sabit: boolean): Durum => ({
  ...durum,
  dersler: durum.dersler.map((d) => (idler.includes(d.id) ? { ...d, sabit } : d)),
});

/** Bütün dersleri dizilmemiş hâle getirir. */
export function bosalt(durum: Durum): Durum {
  return { ...durum, dersler: durum.dersler.map((d) => ({ ...d, yer: null, sabit: false })) };
}

/** Henüz dizilmemiş ders saati sayısı. */
export const dizilmeyenSaat = (durum: Durum): number =>
  durum.dersler.filter((d) => !d.yer).length * BLOK;
