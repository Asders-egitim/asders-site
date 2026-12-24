// Almanca sözler: yalnız birleştirir. Eksik anahtar `npm run tip` ile derlemeyi kırar (tip kaynağı tr.ts).
import { ana } from "./de/ana";
import { cerceve } from "./de/cerceve";
import { iletisim } from "./de/iletisim";
import { sayfalar } from "./de/sayfalar";
import type { Ceviri } from "./tr";

export const de: Ceviri = { ...cerceve, ...sayfalar, ana, iletisim };
