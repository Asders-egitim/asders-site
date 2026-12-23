// Lisans isteği formunun paket kabuğuna verdiği özellikler.

import { siteAnahtari } from "../lib/form-bayragi";
import { doldur } from "../lib/metin";
import { type Dil, eposta } from "../lib/site";
import { ceviri } from "./index";

export function kabukOzellikleri(dil: Dil) {
  const { form, lisans } = ceviri(dil).cizelge;
  const { dugme, gonderiliyor, balKovasi, jsGerekli, hata, epostaKonusu } = form;
  return {
    uc: "/api/iletisim",
    kimlik: "lisans",
    gizli: { dil, tur: "lisans" },
    siteAnahtari,
    dil,
    metinler: {
      dugme,
      gonderiliyor,
      balKovasi,
      denetimBekleniyor: form.denetimBekleniyor,
      denetimTamamlanmadi: form.denetimTamamlanmadi,
      jsGerekli: `${doldur(jsGerekli, { eposta })} ${ceviri(dil).iletisim.betiksiz.lisans}`,
      // Gönder'in hemen üstündeki söz: yazmak sipariş değildir.
      bilgi: lisans.istek.not,
    },
    // Robot denetimi açılamazsa formun başında: uyarı ve yazılanlarla dolu e-posta bağlantısı.
    yedek: {
      eposta,
      uyari: doldur(hata.dogrulamaAcilmadi, { eposta }),
      konu: epostaKonusu,
    },
  };
}
