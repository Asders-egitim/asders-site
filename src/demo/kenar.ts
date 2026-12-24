// Canlı dizmenin DOM kenarı: ilk hâli kurar, düğmeleri ve etkileşimleri bağlar.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { diz } from "./cekirdek/diz";
import { gecmisKur, kaydet } from "./cekirdek/gecmis";
import { ornekHafta } from "./cekirdek/veri";
import { ciz, havuzuSigdir, toplamSaat } from "./ciz";
import { bildir, bildirimiKapat, cubuguTazele, duyur } from "./cubuk";
import { geriAlVeOdaklan, izgarayaOdaklan } from "./geri";
import { gorunumuIzle, gunuGoster, sayfaCevir, uygunGuneGec } from "./gunler";
import { klavyeyiBagla } from "./klavye";
import { dizildiMi, parca, type Sahne, sahneKur } from "./sahne";
import { surukleyiBagla } from "./surukle";
import { gunDegisti, vazgec } from "./tasima";
import type { HaftaIzleyici } from "./telefon";

const VURGU_MS = 900;
/** Ekranın kenarında bırakılan boşluk (CSS pikseli). */
const PAY = 8;

/** Gerektiği kadar kaydırır: neden çubuğu ekrandan çıkmadan çerçevenin olabildiğince çoğu görünür. */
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

type Bagla = (ad: Parameters<typeof parca>[1], is: (olay: MouseEvent) => void) => void;

/** Oklar ve "Uygun yer" görünen günleri değiştirir; ders eldeyse elde kalır. */
function gunleriBagla(sahne: Sahne, bas: Bagla): void {
  const gec = (cevrildi: boolean): void => {
    if (cevrildi) {
      gunDegisti(sahne);
      duyur(sahne, demoTr.okuyucu.sayfa(sahne.ilkGun, sahne.ilkGun + sahne.gunAdedi - 1));
    }
  };
  bas("onceki", () => gec(sayfaCevir(sahne, -1)));
  bas("sonraki", () => gec(sayfaCevir(sahne, 1)));
  bas("uygun", (olay) => {
    gec(uygunGuneGec(sahne));
    // Düğme yok olduysa odak düşmesin.
    if (olay.detail === 0 && parca(sahne, "uygun").hidden) {
      izgarayaOdaklan(sahne);
    }
  });
}

function dugmeleriBagla(sahne: Sahne): void {
  const bas: Bagla = (ad, is) => parca(sahne, ad).addEventListener("click", is);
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
  bas("cubuk-geri", () => geriAlVeOdaklan(sahne));
  bas("bildirim-kapat", (olay) => {
    bildirimiKapat(sahne);
    if (olay.detail === 0) {
      izgarayaOdaklan(sahne);
    }
  });
  bas("tamam", (olay) => {
    sahne.sonucta = false;
    cubuguTazele(sahne);
    if (olay.detail === 0) {
      izgarayaOdaklan(sahne);
    }
  });
  bas("vazgec", (olay) => {
    vazgec(sahne, { don: true });
    if (olay.detail === 0) {
      izgarayaOdaklan(sahne);
    }
  });
  // Süs sekmelere basan sessiz kalmaz; açık sekme "Program"dır.
  bas("sekmeler", (olay) => {
    if (!(olay.target as Element).closest(".cz-acik")) {
      bildir(sahne, demoTr.eklenen.sekme, { geri: false });
    }
  });
  gunleriBagla(sahne, bas);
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

function kur(sahne: Sahne): void {
  dugmeleriBagla(sahne);
  yolGoster(sahne);
  klavyeyiBagla(sahne, surukleyiBagla(sahne));
  sahne.kok.setAttribute("data-hazir", "");
  ciz(sahne);
  gorunumuIzle(sahne, () => havuzuSigdir(sahne));
  for (const duruk of sahne.kok.querySelectorAll("[data-duruk]")) {
    duruk.remove();
  }
}

/** `izle`: görünen haftayı okuyan yan görünüm (telefon önizlemesi); yoksa bir şey yapılmaz. Kurulum yarıda
 * kalırsa sunucunun çizdiği dizilmiş hafta geri konur; sahneyi betiksiz hâle demo/bekci.js döndürür. */
export function baslat(kok: HTMLElement, izle: HaftaIzleyici = () => undefined): void {
  const sahne = sahneKur(kok, ornekHafta, izle);
  const degisen = [sahne.ekran, ...kok.querySelectorAll<HTMLElement>("[data-telefon]")];
  const duruk = degisen.map((oge) => [oge, oge.innerHTML] as const);
  try {
    kur(sahne);
  } catch (hata) {
    for (const [oge, html] of duruk) {
      oge.innerHTML = html;
    }
    kok.removeAttribute("data-hazir");
    kok.removeAttribute("data-dizildi");
    throw hata;
  }
}
