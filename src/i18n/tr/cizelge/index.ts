// ASDers Çizelge'nin sözleri: `ceviri(dil).cizelge`. Yalnız birleştirir; metin bu klasördeki dosyalardadır.
import { ana } from "./ana";
import { cerceve } from "./cerceve";
import { gorseller } from "./gorseller";
import { form, iletisim } from "./iletisim";
import { indir } from "./indir";
import { lisans } from "./lisans";
import { ozellikler } from "./ozellikler";
import { rehber } from "./rehber";
import { yardim } from "./yardim";
import { gizlilik } from "./yasal";
import { yenilikler } from "./yenilikler";

export const cizelge = {
  ...cerceve,
  gizlilik,
  ana,
  ozellikler,
  gorseller,
  indir,
  lisans,
  yardim,
  yenilikler,
  iletisim,
  form,
  rehber,
};
