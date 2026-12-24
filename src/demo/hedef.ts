// Üstünde durulan hedefin boyası ve çiğnenecek kuralın çerçeve dışındaki listede vurgulanması.
import type { Birakma } from "./cekirdek/birak";
import { saatleri } from "./cekirdek/kurallar";
import { type Goz, gozBul, ortulu, type Sahne } from "./sahne";

/** Reddin kuralını çerçevenin dışındaki listede vurgular; `null` söndürür. */
export function kuralVurgula(sahne: Sahne, sonuc: Birakma | null): void {
  const neden = sonuc?.tur === "engel" ? sonuc.neden : null;
  const kim = neden?.tur === "kapali" ? neden.ogretmen.kod : "";
  for (const satir of sahne.kok.querySelectorAll<HTMLElement>("[data-kural]")) {
    const ayni = satir.dataset.kural === neden?.tur && (satir.dataset.kim ?? "") === kim;
    satir.toggleAttribute("data-etkin", ayni);
  }
}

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
  kuralVurgula(sahne, null);
}
