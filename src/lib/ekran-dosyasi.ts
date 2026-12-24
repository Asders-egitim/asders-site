// Uygulama görüntülerinin dosyaları, adıyla: açık tema src/assets/ekran, koyu tema src/assets/ekran/koyu. Koyu hâli
// olmayan görüntü (kâğıt, PDF) iki görünümde de açık kalır.
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

const dosyalar = import.meta.glob<{ default: ImageMetadata }>("../assets/ekran/**/*.png", {
  eager: true,
});

export const ekranDosyasi = (dosya: string): ImageMetadata | undefined =>
  dosyalar[`../assets/ekran/${dosya}.png`]?.default;

export const koyuDosyasi = (dosya: string): ImageMetadata | undefined =>
  ekranDosyasi(`koyu/${dosya}`);

/** Pencerede açılan tam ekran: dosya kendi genişliğinde kalır, ölçüsü yarısı olarak verilir. */
export async function buyukGoruntu(ad: string) {
  // Telefondaki PDF'in kendisi tamdır.
  const dosya = ekranDosyasi(`${ad}-tam`) ? `${ad}-tam` : `${ad}-dar`;
  const tam = ekranDosyasi(dosya);
  if (!tam) throw new Error(`ekran görüntüsü yok: ${ad}-tam`);
  const webp = async (g: ImageMetadata) =>
    (await getImage({ src: g, format: "webp", quality: 82 })).src;
  const koyu = koyuDosyasi(dosya);
  const href = await webp(tam);
  const [width, height] = [Math.round(tam.width / 2), Math.round(tam.height / 2)];
  // `.ekran` kutusuna yazılır: penceredeki görsel temayla değişir (components/cizelge/ic/pencere.ts).
  const temalar = koyu ? { "data-buyuk-acik": href, "data-buyuk-koyu": await webp(koyu) } : {};
  return { href, width, height, temalar };
}
