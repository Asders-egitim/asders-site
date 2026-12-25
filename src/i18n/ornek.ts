// Çizimlerdeki örnek okul (açılıştaki kutular, üç adım, ilkeler): on öğretmen, branşları ve kutu renkleri. Adlar örnektir;
// branş sayfanın dilindedir, renk numarası styles/yuz.css'teki `data-renk`tir.
import type { Dil } from "../lib/adres";

const OGRETMENLER = [
  { ad: "Ayşe Uçar", soyad: "Uçar", renk: 1 },
  { ad: "Hasan Kaya", soyad: "Kaya", renk: 2 },
  { ad: "Murat Ünal", soyad: "Ünal", renk: 3 },
  { ad: "Kemal Acar", soyad: "Acar", renk: 4 },
  { ad: "Zeynep Koç", soyad: "Koç", renk: 5 },
  { ad: "Elif Avcı", soyad: "Avcı", renk: 6 },
  { ad: "Orhan Taş", soyad: "Taş", renk: 10 },
  { ad: "Filiz Esen", soyad: "Esen", renk: 12 },
] as const;

const BRANSLAR: Record<Dil, readonly string[]> = {
  tr: "Matematik Türkçe Fizik Geometri Kimya Biyoloji Tarih Edebiyat".split(" "),
  en: "Mathematics Turkish Physics Geometry Chemistry Biology History Literature".split(" "),
  de: "Mathematik Türkisch Physik Geometrie Chemie Biologie Geschichte Literatur".split(" "),
};

export const ornekOgretmenler = (dil: Dil) =>
  OGRETMENLER.map((o, i) => ({ ...o, brans: BRANSLAR[dil][i] ?? "" }));

/** Dizilmiş örnek haftanın kutu renkleri: üç gün, günde üç ders; her satır bir sınıf. */
export const ORNEK_HAFTA: readonly number[] = [
  1, 6, 5, 4, 1, 2, 3, 12, 6, 2, 3, 1, 6, 5, 4, 12, 1, 10, 4, 2, 3, 1, 12, 6, 5, 3, 2, 10, 5, 12, 2,
  3, 1, 4, 6, 5,
];

const SUBELER = ["12-A", "12-B", "12-C", "12-D"] as const;

/** Öğretmenin örnek haftadaki kâğıdı: üç günün her birinde girdiği sınıflar, ders sırasıyla. */
export const ornekKagit = (renk: number): string[][] =>
  [0, 1, 2].map((gun) =>
    [0, 1, 2].flatMap((ders) =>
      SUBELER.filter((_, sinif) => ORNEK_HAFTA[sinif * 9 + gun * 3 + ders] === renk),
    ),
  );
