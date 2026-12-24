// Lisans isteği formunun paket kabuğuna verdiği özellikler.

import { siteAnahtari } from "../lib/form-bayragi";
import { doldur } from "../lib/metin";
import { type Dil, eposta } from "../lib/site";
import { urunSozleri } from "./index";

export function kabukOzellikleri(dil: Dil) {
  const { form, iletisim, lisans } = urunSozleri(dil);
  const { betiksizLisans } = iletisim;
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
      robotYeri: form.robotYeri,
      ozet: form.ozet,
      denetimBekleniyor: form.denetimBekleniyor,
      denetimTamamlanmadi: form.denetimTamamlanmadi,
      jsGerekli: `${doldur(jsGerekli, { eposta })} ${betiksizLisans}`,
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
