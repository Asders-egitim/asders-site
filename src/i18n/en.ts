// İngilizce sözler: yalnız birleştirir. Eksik anahtar `npm run tip` ile derlemeyi kırar (tip kaynağı tr.ts).
import { ana } from "./en/ana";
import { cerceve } from "./en/cerceve";
import { iletisim } from "./en/iletisim";
import { sayfalar } from "./en/sayfalar";
import type { Ceviri } from "./tr";

export const en: Ceviri = { ...cerceve, ...sayfalar, ana, iletisim };
