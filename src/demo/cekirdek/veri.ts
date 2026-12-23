// Örnek grup (Mezun Sayısal A): Salı'dan Pazar'a 6 gün, günde 7 saat, 36 ders saati. Adlar uydurmadır.
import type { Ders, Durum } from "./tipler";

const SALI = 0;
const CUMARTESI = 4;
const PAZAR = 5;

// [ad, öğretmen, haftalık saat, kimlik rengi]. Renkler, paketin 12 kimlik renginden
// kırmızı-yeşil renk körlüğünde birbirinden en ayrık 9'udur.
const DERSLER = [
  ["Matematik", "Ayşe Hoca", 8, 8],
  ["Türkçe", "Hasan Hoca", 6, 6],
  ["Fizik", "Murat Hoca", 5, 3],
  ["Geometri", "Kemal Hoca", 4, 4],
  ["Kimya", "Zeynep Hoca", 4, 7],
  ["Biyoloji", "Elif Hoca", 4, 11],
  ["Tarih", "Nuray Hoca", 2, 1],
  ["Coğrafya", "Serkan Hoca", 2, 12],
  ["Felsefe", "Derya Hoca", 1, 2],
] as const;

/** Telefondaki PDF önizlemesinin öğretmeni: haftası en dolu olan. */
export const telefonOgretmeni = "Ayşe Hoca";

function dersSaatleri(): Ders[] {
  return DERSLER.flatMap(([ad, ogretmen, saatSayisi, renk], sira) =>
    Array.from({ length: saatSayisi }, (_, i) => ({
      id: `${sira + 1}-${i + 1}`,
      ad,
      ogretmen,
      renk,
      yer: null,
    })),
  );
}

export const ornekSinif: Durum = {
  gunSayisi: 6,
  saatSayisi: 7,
  // Boş 6 göz gün sonlarına dağılır; hafta sonu daha erken biter.
  dizimSaati: [6, 7, 7, 6, 5, 5],
  kurallar: {
    gelmez: [{ ogretmen: "Ayşe Hoca", gun: SALI }],
    baskaKurs: [
      { ogretmen: "Murat Hoca", gun: CUMARTESI },
      { ogretmen: "Murat Hoca", gun: PAZAR },
    ],
    gunlukSinir: 2,
  },
  dersler: dersSaatleri(),
};
