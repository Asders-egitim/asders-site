// ASDers Çizelge'nin Almanca sözleri: yalnız birleştirir. Eksik anahtar `npm run tip` ile derlemeyi kırar.
import type { UrunSozleri } from "../../tr/cizelge";
import * as sayfa from "./ana";
import { cerceve } from "./cerceve";
import * as resim from "./gorseller";
import * as yazisma from "./iletisim";
import * as kurulum from "./indir";
import * as lisansSayfasi from "./lisans";
import * as ozellik from "./ozellikler";
import * as destek from "./yardim";
import * as yasal from "./yasal";
import * as surumler from "./yenilikler";

export const cizelgeDe: UrunSozleri = {
  ...cerceve,
  ana: sayfa.ana,
  gorseller: resim.gorseller,
  iletisim: yazisma.iletisim,
  form: yazisma.form,
  indir: kurulum.indir,
  lisans: lisansSayfasi.lisans,
  ozellikler: ozellik.ozellikler,
  yardim: destek.yardim,
  gizlilik: yasal.gizlilik,
  yenilikler: surumler.yenilikler,
};
