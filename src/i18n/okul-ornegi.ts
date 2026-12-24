// İngilizce ve Almanca sahnenin ortak verisi: beş günlük hafta, sınıf adları ve branşların o dildeki adı ile kısaltması.
import { okulHaftasi } from "../demo/cekirdek/okul";

/** Örnek verideki Türkçe branş adından uygulamadaki ada ve kısaltmaya. */
type Branslar = Readonly<Record<string, readonly [ad: string, kisa: string]>>;

export function okulOrnegi(branslar: Branslar) {
  const bransAdi = (brans: string): string => branslar[brans]?.[0] ?? brans;
  const kisaltmalar = new Map(Object.values(branslar));
  return {
    hafta: okulHaftasi(["12-A", "12-B", "12-C"], bransAdi),
    solukSiniflar: ["11-A", "11-B", "11-C"],
    bransAdi,
    kisaltma: (brans: string): string => kisaltmalar.get(brans) ?? brans,
  };
}
