// ASDers Çizelge'nin İngilizce sözleri: yalnız birleştirir. Eksik anahtar `npm run tip` ile derlemeyi kırar.
import type { UrunSozleri } from "../../tr/cizelge";
import { ana } from "./ana";
import { cerceve } from "./cerceve";
import { indir } from "./indir";
import { lisans } from "./lisans";
import { ozellikler } from "./ozellikler";
import { yardim } from "./yardim";
import { gizlilik } from "./yasal";
import { yenilikler } from "./yenilikler";

export const cizelgeEn: UrunSozleri = {
  ...cerceve,
  gizlilik,
  ana,
  ozellikler,
  indir,
  lisans,
  yardim,
  yenilikler,
};
