// Uygulama görüntülerinin dosyaları (src/assets/ekran), adıyla.
import type { ImageMetadata } from "astro";

const dosyalar = import.meta.glob<{ default: ImageMetadata }>("../assets/ekran/*.png", {
  eager: true,
});

export const ekranDosyasi = (dosya: string): ImageMetadata | undefined =>
  dosyalar[`../assets/ekran/${dosya}.png`]?.default;
