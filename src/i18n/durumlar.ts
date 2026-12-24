// Worker'ın döndürdüğü durum kimlikleri için sayfadaki cümleler (saf). İki form da (iletişim, lisans
// isteği) kullanır.

import { EN_UZUN_MESAJ } from "@asders/tarz/form/denetim";
import type { Durum } from "@asders/tarz/form/durumlar";
import { doldur, ekCumle } from "../lib/metin";
import type { Ceviri } from "./tr";

export interface DurumAyari {
  form: Pick<Ceviri["iletisim"]["form"], "hata">;
  tesekkur: string;
  /** Yapılandırmadaki e-posta; boşsa "adresine yazın" cümlesi yazılmaz. */
  eposta: string;
  /** Adres alanının hata cümleleri (lisans isteğinde yalnız e-posta). */
  adresBos: string;
  adresYanlis: string;
  /** Yalnız bu formda olan iletiler (kurum, konu seçimi; telefon ve öğretmen sayısı). */
  ek?: Durum[];
}

export function formDurumlari(a: DurumAyari): Durum[] {
  const h = a.form.hata;
  return [
    ["gonderildi", a.tesekkur, true],
    ["dogrulama-hatasi", h.dogrulama, false],
    ["cok-fazla", h.cok, false],
    ["hata", ekCumle(h.gitmedi, h.gitmediEposta, { eposta: a.eposta }), false],
    ["gecersiz-ad", h.ad, false],
    ["gecersiz-iletisim-bos", a.adresBos, false],
    ["gecersiz-iletisim-yanlis", a.adresYanlis, false],
    ["gecersiz-mesaj", h.mesaj, false],
    ["gecersiz-uzun", doldur(h.uzun, { sinir: String(EN_UZUN_MESAJ) }), false],
    ...(a.ek ?? []),
  ];
}
