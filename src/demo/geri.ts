// Geri alma, ileri alma ve odak: basılan düğme ya da odaktaki göz yok olabilir; odak hiçbir zaman sayfanın başına
// düşmez.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { adimBul, type Gecmis, geriAl, ileriAl } from "./cekirdek/gecmis";
import { bildir, bildirimiKapat, duyur } from "./cubuk";
import { dizildiMi, parca, type Sahne } from "./sahne";
import { gosterVeCiz, telefonEki, vazgec } from "./tasima";

const { uygulama, okuyucu } = demoTr;

/** Izgaranın Tab durağı; düğme yok olunca odak oraya geçer. */
export const izgarayaOdaklan = (sahne: Sahne): void =>
  sahne.gozler.find((g) => g.oge.tabIndex === 0)?.oge.focus({ preventScroll: true });

/** Haftayı `yeni`ye götürür, ne olduğunu öbür yönün düğmesiyle söyler. */
function adimAt(sahne: Sahne, yeni: Gecmis | null, yon: "geri" | "ileri"): void {
  if (!yeni) {
    return;
  }
  const eski = sahne.gecmis.simdi;
  const [once, sonra] = yon === "geri" ? [yeni.simdi, eski] : [eski, yeni.simdi];
  const adim = adimBul(once, sonra);
  sahne.gecmis = yeni;
  const degisen = adim.tur === "dizildi" ? undefined : adim.dersler[0];
  gosterVeCiz(
    sahne,
    yeni.simdi.dersler.find((d) => d.id === degisen?.id),
  );
  bildirimiKapat(sahne);
  const soz = yon === "geri" ? uygulama.geriAlindi(adim) : uygulama.ileriAlindi(adim);
  bildir(sahne, soz, yon === "geri" ? "ileri" : "geri");
  const ek = dizildiMi(sahne) ? telefonEki(eski, yeni.simdi) : ` ${okuyucu.bosaldi}`;
  duyur(sahne, `${soz}.${ek}`);
}

/** Son adımı geri alır ya da geri alınanı yeniden yapar; odak ızgaraya, hafta boşaldıysa "Programı diz"e geçer.
 * Ders eldeyken yalnız onu bırakır: bir ders alıp vazgeçen okurun haftası boşalmasın. */
export function adimVeOdaklan(sahne: Sahne, yon: "geri" | "ileri"): void {
  const odak = document.activeElement;
  // Okur sayfanın başka yerindeyken Ctrl+Z'ye basarsa odağı elinden alınmaz.
  const bizde = !odak || odak === document.body || sahne.kok.contains(odak);
  if (sahne.tutulan) {
    vazgec(sahne, { don: true });
  } else {
    adimAt(sahne, yon === "geri" ? geriAl(sahne.gecmis) : ileriAl(sahne.gecmis), yon);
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
