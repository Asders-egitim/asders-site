// Türkçe sözler: yalnız birleştiricidir; metin tr/<bolum>.ts dosyalarındadır. Tip kaynağıdır (`Ceviri`, `Sozler`):
// İngilizce ya da Almancada eksik anahtar `npm run tip` ile derlemeyi kırar. Ürünün sözleri ayrıdır (i18n/index.ts
// `urunSozleri`). `{eposta}` yapılandırmadan dolar.
import { ana } from "./tr/ana";
import { cerceve } from "./tr/cerceve";
import { iletisim } from "./tr/iletisim";
import { sayfalar } from "./tr/sayfalar";

export const tr = { ...cerceve, ...sayfalar, ana, iletisim };

export type Ceviri = typeof tr;

/** Bölüm dosyalarının tipleri. */
export interface Sozler {
  ana: typeof ana;
  cerceve: typeof cerceve;
  iletisim: typeof iletisim;
  sayfalar: typeof sayfalar;
}
