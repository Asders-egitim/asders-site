// Sahne sözlerinin dile bağlı olmayan parçaları (saf): zil saatleri ve kısa saat listesi. Üç dilin sözleri okur.
import type { Birakma } from "../demo/cekirdek/birak";
import type { Ders, Yer } from "../demo/cekirdek/tipler";

/** Okurun derse dokunma yolu: yönergeler buna göre yazılır. */
export type Kip = "fare" | "dokunma" | "klavye";

export type Ret = Extract<Birakma, { tur: "engel" }>;

/** Ders 45, teneffüs 10 dakika; 4. dersten sonra 50 dakika ara. */
const ziller: readonly (readonly [bas: string, son: string])[] = [
  ["10:00", "10:45"],
  ["10:55", "11:40"],
  ["11:50", "12:35"],
  ["12:45", "13:30"],
  ["14:20", "15:05"],
  ["15:15", "16:00"],
  ["16:10", "16:55"],
];

/** Dersin başladığı saat: "10:00". */
export const zilBasi = (saat: number): string => ziller[saat]?.[0] ?? "";
/** Saatin başı ve sonu: "10:00–10:45". */
export const zil = (saat: number): string => `${zilBasi(saat)}–${ziller[saat]?.[1] ?? ""}`;

/** En çok üç saat, kısa gün adıyla: "Çar 3, Per 5, Per 6…". */
export const saatListesi = (kisaGunler: readonly string[], yerler: readonly Yer[]): string =>
  `${yerler
    .slice(0, 3)
    .map(({ gun, saat }) => `${kisaGunler[gun] ?? ""} ${saat + 1}`)
    .join(", ")}${yerler.length > 3 ? "…" : ""}`;

/** Görünen günler: tek günde adı, çok günde ilki ve sonuncusu. */
export const gunAraligi = (adlar: readonly string[], ilk: number, son: number): string =>
  ilk === son ? (adlar[ilk] ?? "") : `${adlar[ilk]}–${adlar[son]}`;

/** İki ders birden anılırken öğretmenin adı ve saati: "Mezun Sayısal A · Hasan Kaya (Salı 3. saat)". */
export const saatliAdlar =
  (yerAdi: (yer: Yer) => string) =>
  ({ sinif, ogretmen, yer }: Ders): string =>
    `${sinif.ad} · ${ogretmen.ad}${yer ? ` (${yerAdi(yer)})` : ""}`;

/** Duyuruda öğretmen kısa adıyla değil tam adıyla söylenir. */
export const okunanDers = ({ sinif, ogretmen }: Ders): string =>
  `${ogretmen.ad}, ${ogretmen.brans}, ${sinif.ad}`;
