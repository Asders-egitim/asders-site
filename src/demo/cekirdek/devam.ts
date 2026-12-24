// Izgaranın altında soluk süren satırlar (saf veri): uygulamada sınıf listesi aşağı doğru sürer. Etkileşimsizdir ve
// çekirdeğin haftasına girmez; öğretmenleri örnekteki on öğretmenden değildir, bu yüzden taşınan dersle çakışmaz.
import { BASLANGICLAR } from "./veri";

export interface SolukDers {
  readonly soyad: string;
  readonly brans: string;
  readonly renk: number;
}

const OGRETMENLER: readonly SolukDers[] = [
  { soyad: "Işık", brans: "Türkçe", renk: 2 },
  { soyad: "Kurt", brans: "Fizik", renk: 3 },
  { soyad: "Ateş", brans: "Matematik", renk: 10 },
  { soyad: "Can", brans: "Kimya", renk: 5 },
  { soyad: "Uslu", brans: "Coğrafya", renk: 8 },
];

/** Üç sınıf; adları uygulamanın örnek okulundandır. */
export const SOLUK_SINIFLAR = [
  { ad: "12 Sayısal", renk: 4, derslik: "104" },
  { ad: "12 Eşit Ağırlık", renk: 5, derslik: "105" },
  { ad: "11 Sayısal", renk: 6, derslik: "106" },
] as const;

/** Bir saatte başlayan soluk ders; hafta içinde her sınıfın bazı saatleri boştur. */
export function solukDers(satir: number, gun: number, saat: number): SolukDers | undefined {
  const sira = BASLANGICLAR.indexOf(saat);
  if (sira < 0 || (satir + gun + sira) % 4 === 3) {
    return undefined;
  }
  return OGRETMENLER[(satir + gun + sira * 2) % OGRETMENLER.length];
}
