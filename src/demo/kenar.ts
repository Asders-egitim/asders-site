// Canlı dizmenin DOM kenarı: ilk hâli kurar, düğmeleri ve etkileşimleri bağlar.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { diz } from "./cekirdek/diz";
import { gecmisKur, kaydet } from "./cekirdek/gecmis";
import { ornekHafta } from "./cekirdek/veri";
import { ciz, havuzuSigdir, toplamSaat } from "./ciz";
import { bildirimiKapat, cubuguTazele, duyur } from "./cubuk";
import { gorunumuIzle, gunuGoster, sayfaCevir } from "./gunler";
import { klavyeyiBagla } from "./klavye";
import { dizildiMi, parca, type Sahne, sahneKur } from "./sahne";
import { surukleyiBagla } from "./surukle";
import { geriAlAdim, vazgec } from "./tasima";
import type { HaftaIzleyici } from "./telefon";

const VURGU_MS = 900;
/** Ekranın kenarında bırakılan boşluk (CSS pikseli). */
const PAY = 8;

/** Gerektiği kadar kaydırır: neden çubuğu ekrandan çıkmadan çerçevenin tamamı görünür. */
function gorunumeAl(sahne: Sahne): void {
  const cubuk = parca(sahne, "cubuk").getBoundingClientRect();
  const ekran = sahne.ekran.getBoundingClientRect();
  const enCok = Math.max(cubuk.top - PAY, 0);
  const fark = Math.min(ekran.bottom + PAY - window.innerHeight, enCok);
  if (fark > 0) {
    const azalt = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollBy({ top: fark, behavior: azalt ? "instant" : "smooth" });
  }
}

/** Izgaranın Tab durağı; düğme yok olunca odak oraya geçer. */
const izgarayaOdaklan = (sahne: Sahne): void =>
  sahne.gozler.find((g) => g.oge.tabIndex === 0)?.oge.focus({ preventScroll: true });

function programiDiz(sahne: Sahne, klavyeyle: boolean): void {
  const hafta = diz(sahne.gecmis.simdi);
  if (!hafta) {
    return;
  }
  sahne.gecmis = kaydet(sahne.gecmis, hafta);
  sahne.sonucta = true;
  bildirimiKapat(sahne);
  ciz(sahne);
  duyur(sahne, demoTr.okuyucu.dizildi(toplamSaat(hafta)));
  gorunumeAl(sahne);
  if (klavyeyle) {
    izgarayaOdaklan(sahne);
  }
}

function bastan(sahne: Sahne): void {
  vazgec(sahne);
  sahne.gecmis = gecmisKur(ornekHafta);
  sahne.sonucta = false;
  bildirimiKapat(sahne);
  gunuGoster(sahne, 0);
  ciz(sahne);
  havuzuSigdir(sahne);
  duyur(sahne, demoTr.okuyucu.bosaldi);
}

/** Geri alınca basılan düğme yok olabilir: odak ızgaraya, hafta boşaldıysa "Programı diz"e geçer. */
function geriAlVeOdaklan(sahne: Sahne): void {
  vazgec(sahne);
  geriAlAdim(sahne);
  if (dizildiMi(sahne)) {
    izgarayaOdaklan(sahne);
  } else {
    havuzuSigdir(sahne);
    parca(sahne, "dugme").focus({ preventScroll: true });
  }
}

function dugmeleriBagla(sahne: Sahne): void {
  const bas = (ad: Parameters<typeof parca>[1], is: (olay: MouseEvent) => void): void =>
    parca(sahne, ad).addEventListener("click", is);
  // detail 0: tıklama klavyeden geldi.
  bas("dugme", (olay) => programiDiz(sahne, olay.detail === 0));
  bas("bastan", (olay) => {
    bastan(sahne);
    if (olay.detail === 0) {
      parca(sahne, "dugme").focus();
    }
  });
  bas("geri", () => geriAlVeOdaklan(sahne));
  bas("bildirim-geri", () => geriAlVeOdaklan(sahne));
  bas("bildirim-kapat", () => bildirimiKapat(sahne));
  bas("tamam", (olay) => {
    sahne.sonucta = false;
    cubuguTazele(sahne);
    if (olay.detail === 0) {
      izgarayaOdaklan(sahne);
    }
  });
  bas("vazgec", () => vazgec(sahne));
  const cevir = (yon: -1 | 1) => (): void => {
    if (sayfaCevir(sahne, yon)) {
      duyur(sahne, demoTr.okuyucu.sayfa(sahne.ilkGun, sahne.ilkGun + sahne.gunAdedi - 1));
    }
  };
  bas("onceki", cevir(-1));
  bas("sonraki", cevir(1));
}

/** Dizmeden önce derse ya da göze basana "Programı diz" gösterilir. */
function yolGoster(sahne: Sahne): void {
  sahne.ekran.addEventListener("click", (olay) => {
    const yer = (olay.target as Element).closest(".cz-havuz, [data-izgaralar]");
    if (yer && !dizildiMi(sahne)) {
      const dugme = parca(sahne, "dugme");
      dugme.setAttribute("data-vurgu", "");
      duyur(sahne, demoTr.uygulama.once);
      window.setTimeout(() => dugme.removeAttribute("data-vurgu"), VURGU_MS);
    }
  });
}

/** `izle`: görünen haftayı okuyan yan görünüm (telefon önizlemesi); yoksa bir şey yapılmaz. */
export function baslat(kok: HTMLElement, izle: HaftaIzleyici = () => undefined): void {
  const sahne = sahneKur(kok, ornekHafta, izle);
  for (const duruk of kok.querySelectorAll("[data-duruk]")) {
    duruk.remove();
  }
  // Betiksiz hâlde yana kayan ızgara kabı odaklanabilir; canlı ızgara hiç kaymaz.
  parca(sahne, "izgaralar").removeAttribute("tabindex");
  kok.setAttribute("data-hazir", "");
  ciz(sahne);
  gorunumuIzle(sahne, () => havuzuSigdir(sahne));
  dugmeleriBagla(sahne);
  yolGoster(sahne);
  klavyeyiBagla(sahne, surukleyiBagla(sahne));
}
