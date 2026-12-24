// Türkçe örnek kurum: üç sınıf, on öğretmen, Salı'dan Pazar'a 6 gün, günde 7 saat, 90 ders saati. Adlar örnektir.
// Bütün dersler iki saatliktir. Dizme 1., 3. ve 5. saatten başlatır; elle taşınan ders öğle arasını (4. saatten
// sonra) bölmeyen her saate konur.
import type { Ders, Durum, Ogretmen, Sinif } from "./tipler";

/** Bir dersin saat sayısı. */
export const BLOK = 2;
/** Günün ders saati sayısı. */
export const GUNDEKI_SAAT = 7;
/** İki saatlik dersin sığdığı son başlangıç: 6. saat. */
export const SON_BASLANGIC = GUNDEKI_SAAT - BLOK;
/** Uzun teneffüs (öğle arası) bu kadar dersten sonradır. */
export const ARA = 4;
/** Dizmenin denediği başlangıçlar: günün içinde boş saat kalmaz. */
export const BASLANGICLAR: readonly number[] = [0, 2, 4];

/**
 * Haftanın ilk günü: günün üçüncü dersi en son buraya konur. Telefonda ilk görünen gün budur; akşamüstü boş kaldığı
 * için ziyaretçinin ilk aldığı ders yanındaki saate taşınabilir.
 */
export const HAFIF_GUN = 0;

const [SALI, CUMARTESI, PAZAR] = [0, 4, 5];

// Renkler uygulamanın paletinden, öğretmenlerin listedeki sırasıyla; iki temada aynıdır.
const OGRETMENLER = [
  { kod: "AU", ad: "Ayşe Uçar", soyad: "Uçar", brans: "Matematik", renk: 1 },
  { kod: "HK", ad: "Hasan Kaya", soyad: "Kaya", brans: "Türkçe", renk: 2 },
  { kod: "MÜ", ad: "Murat Ünal", soyad: "Ünal", brans: "Fizik", renk: 3 },
  { kod: "KA", ad: "Kemal Acar", soyad: "Acar", brans: "Geometri", renk: 4 },
  { kod: "ZK", ad: "Zeynep Koç", soyad: "Koç", brans: "Kimya", renk: 5 },
  { kod: "EA", ad: "Elif Avcı", soyad: "Avcı", brans: "Biyoloji", renk: 6 },
  { kod: "OT", ad: "Orhan Taş", soyad: "Taş", brans: "Matematik", renk: 10 },
  { kod: "FE", ad: "Filiz Esen", soyad: "Esen", brans: "Edebiyat", renk: 12 },
  { kod: "NE", ad: "Nuray Eren", soyad: "Eren", brans: "Tarih", renk: 7 },
  { kod: "SŞ", ad: "Serkan Şen", soyad: "Şen", brans: "Coğrafya", renk: 8 },
] as const satisfies readonly Ogretmen[];

type Kod = (typeof OGRETMENLER)[number]["kod"];
/** Sınıfın haftalık dersleri (her biri iki saat), dizme sırasıyla. */
type Yuk = readonly Kod[];

// Sıralar aranarak seçildi: dizilen haftada her dersin, göründüğü yarım haftada (salı dersinin salı günü) taşınacağı
// en az bir boş yer vardır; ilk deneme boşa çıkmaz (diz.test.ts sınar).
const SAYISAL_A: Yuk = "AU EA ZK AU KA EA HK MÜ ZK KA HK HK MÜ AU AU".split(" ") as Kod[];
const SAYISAL_B: Yuk = "ZK KA HK ZK MÜ AU KA AU EA MÜ HK HK AU EA AU".split(" ") as Kod[];
const ESIT_AGIRLIK: Yuk = "SŞ FE KA SŞ HK KA NE HK NE OT OT FE OT OT FE".split(" ") as Kod[];

const SINIFLAR: readonly (readonly [Sinif, Yuk])[] = [
  [{ id: "A", ad: "Mezun Sayısal A", renk: 1, derslik: "101" }, SAYISAL_A],
  [{ id: "B", ad: "Mezun Sayısal B", renk: 2, derslik: "102" }, SAYISAL_B],
  [{ id: "E", ad: "Mezun Eşit Ağırlık", renk: 3, derslik: "103" }, ESIT_AGIRLIK],
];

const ogretmenBul = new Map<string, Ogretmen>(OGRETMENLER.map((o) => [o.kod, o]));

/** Sınıfın dizilmemiş dersleri; `yuk` öğretmen kodları, dizme sırasıyla. */
export const sinifinDersleri = ([sinif, yuk]: readonly [Sinif, readonly string[]]): Ders[] =>
  yuk.flatMap((kod, i) => {
    const ogretmen = ogretmenBul.get(kod);
    const kacinci = yuk.slice(0, i + 1).filter((k) => k === kod).length;
    return ogretmen
      ? [{ id: `${sinif.id}-${kod}-${kacinci}`, sinif, ogretmen, yer: null, sabit: false }]
      : [];
  });

/** Telefonda ilk görünen öğretmen: görünen ilk günün (salı) ilk dersini verir, ızgarada da adı okunur. */
export const ILK_OGRETMEN = "EA";

export const ornekHafta: Durum = {
  gunSayisi: 6,
  siniflar: SINIFLAR.map(([sinif]) => sinif),
  kapali: [
    { ogretmen: "AU", gun: SALI },
    { ogretmen: "MÜ", gun: CUMARTESI },
    { ogretmen: "MÜ", gun: PAZAR },
  ],
  gunlukSinir: 2,
  // Sıra dizme sırasıdır ve sabittir: dizme rastgelelik kullanmaz.
  dersler: SINIFLAR.flatMap(sinifinDersleri),
};
