// Canlı dizmenin DOM kenarı: ilk hâli kurar, düğmeyi ve etkileşimleri bağlar.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { anlik } from "./canlandir";
import { diz } from "./cekirdek/diz";
import { ornekSinif } from "./cekirdek/veri";
import { bastan, oynat } from "./dizme";
import { yapiskaniBagla } from "./gorunum";
import { klavyeyiBagla } from "./klavye";
import { dizildiMi, type Sahne, sahneKur, soyle } from "./sahne";
import { surukleyiBagla } from "./surukle";
import { vazgec } from "./tasima";
import type { HaftaIzleyici } from "./telefon";

const VURGU_MS = 900;
const beklemede = (sahne: Sahne): boolean =>
  !dizildiMi(sahne) && !sahne.kok.hasAttribute("data-diziliyor");

function bas(sahne: Sahne, klavyeyle: boolean): void {
  if (sahne.dugme.getAttribute("aria-disabled") === "true") {
    return;
  }
  if (dizildiMi(sahne)) {
    vazgec(sahne);
    bastan(sahne);
    return;
  }
  const dizim = diz(sahne.gecmis.simdi);
  if (dizim) {
    oynat(sahne, dizim, klavyeyle);
  }
}

/** `izle`: görünen haftayı okuyan yan görünüm (telefon önizlemesi); yoksa bir şey yapılmaz. */
export function baslat(kok: HTMLElement, izle: HaftaIzleyici = () => undefined): void {
  const sahne = sahneKur(kok, ornekSinif, izle);
  bastan(sahne);
  sahne.dugme.hidden = false;
  for (const duruk of kok.querySelectorAll("[data-duruk]")) {
    duruk.setAttribute("hidden", "");
  }
  for (const canli of kok.querySelectorAll("[data-canli]")) {
    canli.removeAttribute("hidden");
  }
  kok.setAttribute("data-hazir", "");
  // detail 0: tıklama klavyeden geldi.
  sahne.dugme.addEventListener("click", (olay) => bas(sahne, olay.detail === 0));
  // Dizmeden önce derse ya da göze basana yol gösterilir.
  kok.addEventListener("click", (olay) => {
    if (beklemede(sahne) && (olay.target as Element).closest(".demo-kume, .demo-goz")) {
      soyle(sahne, demoTr.durum.onceUyari);
      sahne.serit.setAttribute("data-goster", "");
      anlik(sahne.dugme, "data-vurgu", VURGU_MS);
    }
  });
  klavyeyiBagla(sahne, surukleyiBagla(sahne));
  yapiskaniBagla(sahne);
}
