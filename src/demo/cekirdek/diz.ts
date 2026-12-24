// Küçük, belirlenimci yerleştirici: rastgelelik ve geri dönüş yok, aynı girdi aynı haftayı verir. Dersler
// verilen sırayla, o an en uygun yere konur. Yalnız bu küçük örnek için yeterlidir; ürünün motoru değildir.
import { bosalt, engelBul, gozdeki, yerlestir } from "./kurallar";
import type { Ders, Durum, Yer } from "./tipler";
import { BASLANGICLAR, HAFIF_GUN, ornekHafta } from "./veri";

const SON_BLOK = BASLANGICLAR.at(-1);

/** Günün üçüncü dersi haftanın ilk gününe en son konur (7: bütün günlerden sonra); başka saatte sıra günlerinkidir. */
const gunSirasi = ({ gun, saat }: Yer): number =>
  saat === SON_BLOK && gun === HAFIF_GUN ? 7 : gun;

/** Sınıfın günleri eşit dolsun: önce o gün dersi az olan gün, sonra erken saat, sonra erken gün. */
function enUygunYer(durum: Durum, ders: Ders): Yer | undefined {
  const yuk = (gun: number): number =>
    durum.dersler.filter((d) => d.sinif.id === ders.sinif.id && d.yer?.gun === gun).length;
  const yerler = Array.from({ length: durum.gunSayisi }, (_, gun) =>
    BASLANGICLAR.map((saat) => ({ gun, saat })),
  ).flat();
  return yerler
    .filter((yer) => !gozdeki(durum, ders.sinif.id, yer) && !engelBul(durum, ders.id, yer))
    .map((yer) => ({ yer, yuk: yuk(yer.gun) }))
    .sort(
      (a, b) => a.yuk - b.yuk || a.yer.saat - b.yer.saat || gunSirasi(a.yer) - gunSirasi(b.yer),
    )[0]?.yer;
}

/** Haftayı baştan dizer; bir ders açıkta kalırsa null. */
export function diz(durum: Durum): Durum | null {
  let hafta = bosalt(durum);
  for (const ders of hafta.dersler) {
    const yer = enUygunYer(hafta, ders);
    if (!yer) {
      return null;
    }
    hafta = yerlestir(hafta, ders.id, yer);
  }
  return hafta;
}

/** Örnek haftanın dizilmiş hâli; örnek sabittir, dizilemiyorsa sayfa hiç derlenmez. */
export function dizili(ornek: Durum): Durum {
  const hafta = diz(ornek);
  if (!hafta) {
    throw new Error("örnek hafta dizilemiyor");
  }
  return hafta;
}

/** Türkçe sayfanın açıldığı hafta. Sunucu da betik de bundan başlar: dizme belirlenimcidir, ikisi birebir aynıdır. */
export const baslangicHaftasi: Durum = dizili(ornekHafta);
