// Bir ders saati bir göze konabilir mi; konamıyorsa neden. Girdi hiç değiştirilmez.
import type { Ders, Durum, Engel, Neden, Yer } from "./tipler";

export function dersBul(durum: Durum, id: string): Ders {
  const ders = durum.dersler.find((d) => d.id === id);
  if (!ders) {
    throw new Error(`bilinmeyen ders: ${id}`);
  }
  return ders;
}

export function gozdeki(durum: Durum, { gun, saat }: Yer): Ders | undefined {
  return durum.dersler.find((d) => d.yer?.gun === gun && d.yer.saat === saat);
}

/** Göz boş ve aynı günde hem üstünde hem altında ders var: günün ortasında delik. */
export function arada(durum: Durum, yer: Yer): boolean {
  const saatler = durum.dersler.flatMap((d) => (d.yer?.gun === yer.gun ? [d.yer.saat] : []));
  return (
    !saatler.includes(yer.saat) &&
    saatler.some((s) => s < yer.saat) &&
    saatler.some((s) => s > yer.saat)
  );
}

/** Öğretmenin hiç giremediği günler. */
export function kapaliGunler({ kurallar }: Durum, ogretmen: string): number[] {
  return [...kurallar.gelmez, ...kurallar.baskaKurs]
    .filter((k) => k.ogretmen === ogretmen)
    .map((k) => k.gun);
}

/** Dersi o güne koymayı engelleyen kural. Sıra: gelmiyor, başka kursta, günlük sınır. */
export function kuralEngeli(durum: Durum, id: string, gun: number): Engel | null {
  const { ogretmen, ad } = dersBul(durum, id);
  const { gelmez, baskaKurs, gunlukSinir } = durum.kurallar;
  const uyar = (k: { ogretmen: string; gun: number }) => k.ogretmen === ogretmen && k.gun === gun;
  if (gelmez.some(uyar)) {
    return { tur: "gelmiyor", ogretmen, gun };
  }
  if (baskaKurs.some(uyar)) {
    return { tur: "baskaKurs", ogretmen, gun };
  }
  const ayni = durum.dersler.filter((d) => d.id !== id && d.ad === ad && d.yer?.gun === gun);
  return ayni.length >= gunlukSinir ? { tur: "gunluk", ad, sinir: gunlukSinir } : null;
}

/** Yerleştirici için: öğretmenin günü, sonra gözün doluluğu, en son günlük sınır. */
export function nedenBul(durum: Durum, id: string, yer: Yer): Neden {
  const engel = kuralEngeli(durum, id, yer.gun);
  if (engel && engel.tur !== "gunluk") {
    return engel;
  }
  const oradaki = gozdeki(durum, yer);
  if (oradaki && oradaki.id !== id) {
    return { tur: "dolu" };
  }
  return engel ?? { tur: "uygun" };
}

/** Dersi verilen yere yazar (null: bekleyenlere alır); kural denetlemez. */
export function yerlestir(durum: Durum, id: string, yer: Yer | null): Durum {
  return { ...durum, dersler: durum.dersler.map((d) => (d.id === id ? { ...d, yer } : d)) };
}

/** Bütün dersleri bekleyenlere alır. */
export function bosalt(durum: Durum): Durum {
  return { ...durum, dersler: durum.dersler.map((d) => ({ ...d, yer: null })) };
}
