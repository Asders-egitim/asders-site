// Türkçe sözler: yalnız birleştiricidir; metin tr/<bolum>.ts dosyalarındadır. Tip kaynağıdır (`Ceviri`):
// ikinci bir dil eklenirse eksik anahtar `npm run tip` ile derlemeyi kırar.
// Metnin kaynağı Mozaik-devir/site/metin/asders-v2.md'dir. `{eposta}` yapılandırmadan dolar.
import { ana } from "./tr/ana";
import { cerceve } from "./tr/cerceve";
import { cizelge } from "./tr/cizelge";
import { iletisim } from "./tr/iletisim";
import { sayfalar } from "./tr/sayfalar";

export const tr = { ...cerceve, ...sayfalar, ana, iletisim, cizelge };

export type Ceviri = typeof tr;
