// Yer değiştirmeden önceki soru. Çerçevenin içinde açılır; açıkken çerçevenin gerisi ve yan cihazlar basılmaz
// (`inert`), sayfanın kalanı çalışır. Odak "Vazgeç"te başlar (uygulamadaki gibi), Esc vazgeçer.
import { parca, type Sahne, yaz } from "./sahne";

const gerisi = (sahne: Sahne): HTMLElement[] =>
  [...sahne.ekran.children, ...sahne.kok.querySelectorAll("[data-one-al]")].filter(
    (e): e is HTMLElement => e instanceof HTMLElement && !e.matches("[data-soru]"),
  );

export const soruAcik = (sahne: Sahne): boolean => !parca(sahne, "soru").hidden;

export function soruyuKapat(sahne: Sahne): void {
  parca(sahne, "soru").hidden = true;
  sahne.evetse = null;
  for (const oge of gerisi(sahne)) {
    oge.inert = false;
  }
}

export function sor(sahne: Sahne, metin: string, evetse: () => void): void {
  yaz(parca(sahne, "soru-metni"), metin);
  parca(sahne, "soru").hidden = false;
  sahne.evetse = evetse;
  for (const oge of gerisi(sahne)) {
    oge.inert = true;
  }
  parca(sahne, "soru-hayir").focus({ preventScroll: true });
}
