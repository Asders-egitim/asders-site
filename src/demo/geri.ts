// Geri alma ve odak: basılan düğme ya da odaktaki göz yok olabilir; odak hiçbir zaman sayfanın başına düşmez.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { degisenler, geriAl } from "./cekirdek/gecmis";
import { duyur } from "./cubuk";
import type { Sahne } from "./sahne";
import { haftayiGoster, vazgec } from "./tasima";

/** Izgaranın Tab durağı; düğme yok olunca odak oraya geçer. */
export const izgarayaOdaklan = (sahne: Sahne): void =>
  sahne.gozler.find((g) => g.oge.tabIndex === 0)?.oge.focus({ preventScroll: true });

/** Son adımı geri alır. Ders eldeyken yalnız onu bırakır. */
export function geriDon(sahne: Sahne): void {
  if (sahne.tutulan) {
    vazgec(sahne, { don: true });
    return;
  }
  const yeni = geriAl(sahne.gecmis);
  // Dersler yerine otururken hafta değişmez.
  if (!yeni || sahne.diziliyor) {
    return;
  }
  haftayiGoster(sahne, yeni, degisenler(sahne.gecmis.simdi, yeni.simdi));
  duyur(sahne, demoTr.okuyucu.geriAlindi);
}
