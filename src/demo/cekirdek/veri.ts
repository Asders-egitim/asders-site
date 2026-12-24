// Örnek kurum: üç sınıf, on öğretmen, Salı'dan Pazar'a 6 gün, günde 7 saat, 90 ders saati. Adlar uydurmadır.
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
/** [öğretmen, haftada kaç ders (ikişer saat)] */
type Yuk = readonly (readonly [Kod, number])[];

const SAYISAL: Yuk = [
  ["AU", 4],
  ["HK", 3],
  ["MÜ", 2],
  ["KA", 2],
  ["ZK", 2],
  ["EA", 2],
];
const ESIT_AGIRLIK: Yuk = [
  ["OT", 4],
  ["FE", 3],
  ["HK", 2],
  ["KA", 2],
  ["NE", 2],
  ["SŞ", 2],
];

const SINIFLAR: readonly (readonly [Sinif, Yuk])[] = [
  [{ id: "A", ad: "Mezun Sayısal A", renk: 1, derslik: "101" }, SAYISAL],
  [{ id: "B", ad: "Mezun Sayısal B", renk: 2, derslik: "102" }, SAYISAL],
  [{ id: "E", ad: "Mezun Eşit Ağırlık", renk: 3, derslik: "103" }, ESIT_AGIRLIK],
];

const ogretmenBul = new Map<string, Ogretmen>(OGRETMENLER.map((o) => [o.kod, o]));

const sinifinDersleri = ([sinif, yuk]: readonly [Sinif, Yuk]): Ders[] =>
  yuk.flatMap(([kod, adet]) => {
    const ogretmen = ogretmenBul.get(kod);
    return ogretmen
      ? Array.from({ length: adet }, (_, i) => ({
          id: `${sinif.id}-${kod}-${i + 1}`,
          sinif,
          ogretmen,
          yer: null,
        }))
      : [];
  });

/** Telefondaki PDF'in öğretmeni: üç sınıfa da girer, her gün başka saatlerde gelir. */
export const TELEFON_OGRETMENI = "HK";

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
