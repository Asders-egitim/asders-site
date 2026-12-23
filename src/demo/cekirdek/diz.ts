// Küçük, belirlenimci yerleştirici: rastgelelik yok, aynı girdi aynı haftayı verir.
// Dersler verilen sırayla denenir; çıkmaza girilirse geri dönülür.
import { bosalt, nedenBul, yerlestir } from "./kurallar";
import type { Ders, Durum, Yer } from "./tipler";

export interface Dizim {
  readonly durum: Durum;
  /** Ders kimlikleri, yerleştirildikleri sırayla (canlandırma için). */
  readonly sira: readonly string[];
}

/** Kurallar tutmuyorsa sonsuza dek aramamak için deneme sınırı. */
const EN_COK_DENEME = 20_000;

/** Küçük puan önce: ikili ders tamamlanır, sonra dersin henüz olmadığı gün, en son gerisi. */
function puan(durum: Durum, ders: Ders, yer: Yer): number {
  const ayniGun = durum.dersler.filter((d) => d.ad === ders.ad && d.yer?.gun === yer.gun);
  if (ayniGun.length === 0) {
    return 1;
  }
  const altinda = ayniGun.length === 1 && ayniGun[0]?.yer?.saat === yer.saat - 1;
  return altinda ? 0 : 2;
}

/** Uygun gözler; eşit puanda önce üst satır, sonra soldaki gün. */
function adaylar(durum: Durum, ders: Ders): Yer[] {
  const gozler = Array.from({ length: durum.saatSayisi * durum.gunSayisi }, (_, i) => ({
    gun: i % durum.gunSayisi,
    saat: Math.floor(i / durum.gunSayisi),
  }));
  return gozler
    .filter((y) => y.saat < (durum.dizimSaati[y.gun] ?? 0))
    .filter((y) => nedenBul(durum, ders.id, y).tur === "uygun")
    .map((yer) => ({ yer, p: puan(durum, ders, yer) }))
    .sort((a, b) => a.p - b.p)
    .map((a) => a.yer);
}

function ara(durum: Durum, sira: readonly string[], butce: { kalan: number }): Dizim | null {
  const ders = durum.dersler.find((d) => d.yer === null);
  if (!ders) {
    return { durum, sira };
  }
  for (const yer of adaylar(durum, ders)) {
    if (butce.kalan <= 0) {
      break;
    }
    butce.kalan -= 1;
    const sonuc = ara(yerlestir(durum, ders.id, yer), [...sira, ders.id], butce);
    if (sonuc) {
      return sonuc;
    }
  }
  return null;
}

/** Haftayı baştan dizer; bütün dersler yerleşemiyorsa null. */
export function diz(durum: Durum): Dizim | null {
  return ara(bosalt(durum), [], { kalan: EN_COK_DENEME });
}
