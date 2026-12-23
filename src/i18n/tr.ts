// Türkçe sözler: yalnız birleştiricidir; metin tr/<bolum>.ts dosyalarındadır. Tip kaynağıdır (`Ceviri`):
// ikinci bir dil eklenirse eksik anahtar `npm run tip` ile derlemeyi kırar.
import { ana } from "./tr/ana";
import { cerceve } from "./tr/cerceve";
import { iletisim } from "./tr/iletisim";
import { metin } from "./tr/metin";
import { tarz } from "./tr/tarz";

export const tr = { ...cerceve, ...metin, ana, iletisim, tarz };

export type Ceviri = typeof tr;
