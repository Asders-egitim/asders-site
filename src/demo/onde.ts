// Öndeki cihaz: küçük görünüşe basınca o cihaz öne gelir, öndeki onun yerine küçülür. Durum değişmez; yalnız kasa
// değişir (CSS `data-onde`), ızgara yeni genişliğe göre günlerini seçer. Geçiş tarayıcınındır (View Transitions).
import { demoTr } from "../i18n/tr/cizelge/demo";
import { yayinla } from "./ciz";
import { duyur } from "./cubuk";
import { hareketVar } from "./gecis";
import { gorunumuUydur } from "./gunler";
import type { Sahne } from "./sahne";
import { gunDegisti } from "./tasima";

const CIHAZLAR = ["ekran", "tablet", "telefon"] as const;
type Cihaz = (typeof CIHAZLAR)[number];

function oneAl(sahne: Sahne, cihaz: Cihaz): void {
  sahne.kok.dataset.onde = cihaz;
  gorunumuUydur(sahne);
  gunDegisti(sahne);
  yayinla(sahne);
}

function gecisle(is: () => void): void {
  if (hareketVar() && "startViewTransition" in document) {
    document.startViewTransition(is);
  } else {
    is();
  }
}

/** Klavyeyle öne alınca odak halkası görünür ve göz görünen alana kayar; fareyle basınca sayfa kıpırdamaz. */
function odagiTasi(sahne: Sahne, klavyeyle: boolean): void {
  const oge = sahne.gozler.find((g) => g.oge.tabIndex === 0)?.oge;
  oge?.focus({ preventScroll: true, focusVisible: klavyeyle } as FocusOptions);
  if (klavyeyle) {
    oge?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
}

export function cihazlariBagla(sahne: Sahne): void {
  for (const dugme of sahne.kok.querySelectorAll<HTMLButtonElement>("[data-one-al]")) {
    const cihaz = CIHAZLAR.find((c) => c === dugme.dataset.oneAl);
    dugme.disabled = false;
    dugme.addEventListener("click", (olay) => {
      if (cihaz) {
        gecisle(() => {
          oneAl(sahne, cihaz);
          // Basılan küçük görünüş kalkar: odak öndeki cihazın ızgarasına geçer.
          odagiTasi(sahne, olay.detail === 0);
        });
        duyur(sahne, demoTr.okuyucu.onde[cihaz]);
      }
    });
  }
}
