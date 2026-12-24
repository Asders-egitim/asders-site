// Geri alma ve odak: basılan düğme ya da odaktaki göz yok olabilir; odak hiçbir zaman sayfanın başına düşmez.
import { havuzuSigdir } from "./ciz";
import { dizildiMi, parca, type Sahne } from "./sahne";
import { geriAlAdim, vazgec } from "./tasima";

/** Izgaranın Tab durağı; düğme yok olunca odak oraya geçer. */
export const izgarayaOdaklan = (sahne: Sahne): void =>
  sahne.gozler.find((g) => g.oge.tabIndex === 0)?.oge.focus({ preventScroll: true });

/** Son adımı geri alır; odak ızgaraya, hafta boşaldıysa "Programı diz"e geçer. Ders eldeyken yalnız onu bırakır:
 * bir ders alıp vazgeçen okurun haftası boşalmasın. */
export function geriAlVeOdaklan(sahne: Sahne): void {
  const odak = document.activeElement;
  // Okur sayfanın başka yerindeyken Ctrl+Z'ye basarsa odağı elinden alınmaz.
  const bizde = !odak || odak === document.body || sahne.kok.contains(odak);
  if (sahne.tutulan) {
    vazgec(sahne, { don: true });
  } else {
    geriAlAdim(sahne);
  }
  if (!dizildiMi(sahne)) {
    havuzuSigdir(sahne);
  }
  if (!bizde) {
    return;
  }
  if (dizildiMi(sahne)) {
    izgarayaOdaklan(sahne);
  } else {
    parca(sahne, "dugme").focus({ preventScroll: true });
  }
}
