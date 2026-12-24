// Üstünde durulan hedefin boyası: dersin kaplayacağı iki saat birlikte.
import type { Birakma } from "./cekirdek/birak";
import { saatleri } from "./cekirdek/kurallar";
import { type Goz, gozBul, ortulu, type Sahne } from "./sahne";

/** Dersin kaplayacağı kutular: saati bir ders örtüyorsa o dersin kutusu. */
export function hedefiBoya(sahne: Sahne, goz: Goz, sonuc: Birakma): void {
  for (const yer of saatleri(sonuc.yer)) {
    const kutu = gozBul(sahne, goz.sinif, yer);
    const gorunen =
      kutu && ortulu(kutu) ? gozBul(sahne, goz.sinif, { ...yer, saat: yer.saat - 1 }) : kutu;
    if (gorunen) {
      gorunen.oge.dataset.hedef = sonuc.tur;
    }
  }
}

export function hedefiSil(sahne: Sahne): void {
  for (const { oge } of sahne.gozler) {
    oge.removeAttribute("data-hedef");
  }
  sahne.hedef = null;
}
