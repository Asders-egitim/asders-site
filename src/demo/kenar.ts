// Canlı örneğin DOM kenarı: sunucunun çizdiği dizili haftayı devralır, düğmeleri ve etkileşimleri bağlar.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { aynalariBagla } from "./ayna";
import { baslangicHaftasi } from "./cekirdek/diz";
import { degisenler, kaydet } from "./cekirdek/gecmis";
import { BLOK } from "./cekirdek/veri";
import { ciz, yayinla } from "./ciz";
import { cubuguTazele, dizildiBildir, duyur } from "./cubuk";
import { dizilis, hareketVar } from "./gecis";
import { geriDon, izgarayaOdaklan } from "./geri";
import { gorunumuIzle, sayfaCevir } from "./gunler";
import { klavyeyiBagla } from "./klavye";
import { cihazlariBagla } from "./onde";
import { parca, type Sahne, sahneKur } from "./sahne";
import { soruyuKapat } from "./soru";
import { surukleyiBagla } from "./surukle";
import { gunDegisti, vazgec } from "./tasima";

/** Izgara boşalır, dersler göz göz yerine oturur; sonuç her zaman başlangıç haftasıdır. Elle taşınan ders de eski
 * yerine döner: bu söylenir ve geri alınabilir. */
function programiDiz(sahne: Sahne): void {
  if (sahne.diziliyor) {
    return;
  }
  const { simdi } = sahne.gecmis;
  const tasinmis = degisenler(simdi, baslangicHaftasi).length > 0;
  if (tasinmis) {
    sahne.gecmis = kaydet(sahne.gecmis, baslangicHaftasi);
  }
  sahne.diziliyor = hareketVar();
  ciz(sahne);
  const bitti = (): void => {
    sahne.diziliyor = false;
    cubuguTazele(sahne);
    if (tasinmis) {
      dizildiBildir(sahne);
    }
    yayinla(sahne);
    const { bastanDizildi, dizildi } = demoTr.okuyucu;
    duyur(sahne, (tasinmis ? bastanDizildi : dizildi)(baslangicHaftasi.dersler.length * BLOK));
  };
  if (sahne.diziliyor) {
    duyur(sahne, demoTr.okuyucu.diziliyor);
    window.setTimeout(bitti, dizilis(sahne));
  } else {
    bitti();
  }
}

function dugmeleriBagla(sahne: Sahne): void {
  const bas = (ad: Parameters<typeof parca>[1], is: (olay: MouseEvent) => void): void =>
    parca(sahne, ad).addEventListener("click", is);
  const cevir = (yon: -1 | 1) => () => {
    if (sayfaCevir(sahne, yon)) {
      gunDegisti(sahne);
      yayinla(sahne);
      duyur(sahne, demoTr.okuyucu.sayfa(sahne.ilkGun, sahne.ilkGun + sahne.gunAdedi - 1));
    }
  };
  bas("diz", () => programiDiz(sahne));
  bas("geri", () => geriDon(sahne));
  bas("onceki", cevir(-1));
  bas("sonraki", cevir(1));
  bas("vazgec", (olay) => {
    vazgec(sahne, { don: true });
    // detail 0: klavyeyle basıldı; düğme kalktı, odak ızgaraya geçer.
    if (olay.detail === 0) {
      izgarayaOdaklan(sahne);
    }
  });
  bas("soru-hayir", () => {
    soruyuKapat(sahne);
    izgarayaOdaklan(sahne);
    duyur(sahne, demoTr.uygulama.vazgecildi);
  });
  bas("soru-evet", () => {
    const { evetse } = sahne;
    soruyuKapat(sahne);
    evetse?.();
  });
}

/** Izgara tek Tab durağı olan bir "grid" olur (betiksiz hâl düz tablodur). */
function izgaraYap(sahne: Sahne): void {
  sahne.ekran.querySelector("table")?.setAttribute("role", "grid");
  for (const [i, { oge }] of sahne.gozler.entries()) {
    oge.tabIndex = i === 0 ? 0 : -1;
  }
}

function kur(sahne: Sahne): void {
  dugmeleriBagla(sahne);
  klavyeyiBagla(sahne, surukleyiBagla(sahne));
  izgaraYap(sahne);
  gorunumuIzle(sahne);
  ciz(sahne);
  cihazlariBagla(sahne);
  sahne.kok.setAttribute("data-hazir", "");
}

/** Kurulum yarıda kalırsa sunucunun çizdiği hafta geri konur; düğmeler betiksiz hâldeki gibi görünmez kalır. */
export function baslat(kok: HTMLElement): void {
  const sunucunun = kok.innerHTML;
  try {
    kur(sahneKur(kok, baslangicHaftasi, aynalariBagla(kok)));
  } catch (hata) {
    kok.innerHTML = sunucunun;
    kok.removeAttribute("data-hazir");
    throw hata;
  }
}
