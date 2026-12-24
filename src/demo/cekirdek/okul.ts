// İngilizce ve Almanca örnek (saf): uygulama bu dillerde Pazartesi'den Cuma'ya açılır (ADR 0017). Öğretmenler, saatler
// ve kurallar Türkçe örnektekiyle aynıdır; hafta beş gün, sınıf başına 12 ders (24 saat). Sınıf ve branş adları dildendir.
import { dizili } from "./diz";
import type { Durum, Sinif } from "./tipler";
import { ornekHafta, sinifinDersleri } from "./veri";

const [PAZARTESI, PERSEMBE, CUMA] = [0, 3, 4];

// Sıralar aranarak seçildi: göründüğü günlerde her dersin en az bir boş yeri vardır (okul.test.ts sınar).
const YUKLER: readonly (readonly string[])[] = [
  "EA AU HK EA AU ZK HK KA AU ZK MÜ KA",
  "AU EA KA ZK MÜ AU HK MÜ ZK EA HK AU",
  "FE FE SŞ HK HK NE KA NE OT FE SŞ OT",
].map((sira) => sira.split(" "));

/** `bransAdi`: Türkçe branş adından o dildeki ada. */
export function okulHaftasi(
  adlar: readonly [string, string, string],
  bransAdi: (brans: string) => string,
): Durum {
  const siniflar: Sinif[] = ornekHafta.siniflar.map((s, i) => ({ ...s, ad: adlar[i] ?? s.ad }));
  const dersler = siniflar.flatMap((sinif, i) => sinifinDersleri([sinif, YUKLER[i] ?? []]));
  return dizili({
    ...ornekHafta,
    gunSayisi: 5,
    siniflar,
    kapali: [
      { ogretmen: "AU", gun: PAZARTESI },
      { ogretmen: "MÜ", gun: PERSEMBE },
      { ogretmen: "MÜ", gun: CUMA },
    ],
    dersler: dersler.map((d) => ({
      ...d,
      ogretmen: { ...d.ogretmen, brans: bransAdi(d.ogretmen.brans) },
    })),
  });
}
