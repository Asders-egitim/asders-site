// Şeritteki durum yeri uygulamadaki gibidir ve yalnız gösterir; ekran okuyucuya tek canlı bölge (`data-durum`)
// konuşur.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { parca, type Sahne, yaz } from "./sahne";

/** `eksik` ve `hazir` duran programın durumudur (yalnız nokta); öbürleri ders eldeyken zemini boyar. */
type Ton = "eksik" | "hazir" | "olur" | "uyari" | "engel";

/** Uzun cümle daha küçük yazılır. */
const UZUN = 46;
/** Elde ders kalmadan yazan söz (satır dışına sürükleme) bu kadar durur. */
const SOZ_MS = 8000;

const { uygulama } = demoTr;

export function cubukYaz(sahne: Sahne, metin: string, ton: Ton): void {
  const cubuk = parca(sahne, "cubuk");
  sahne.ekran.removeAttribute("data-bildirim");
  cubuk.dataset.tur = ton;
  cubuk.toggleAttribute("data-uzun", metin.length > UZUN);
  yaz(parca(sahne, "cubuk-metni"), metin);
}

/** Ders elde değilken şeritte birkaç saniye duran söz; araya yeni bir iş girerse şerit zaten yenilenir. */
export function gecerkenYaz(sahne: Sahne, metin: string, ton: Ton = "engel"): void {
  cubukYaz(sahne, metin, ton);
  window.clearTimeout(sahne.sozSayaci);
  sahne.sozSayaci = window.setTimeout(() => {
    if (!sahne.tutulan) {
      cubuguTazele(sahne);
    }
  }, SOZ_MS);
}

/** Dizme elle taşınan dersi geri aldı: uygulamanın bildirimi, yanında "Geri al". */
export function dizildiBildir(sahne: Sahne): void {
  gecerkenYaz(sahne, uygulama.bastanDizildi, "hazir");
  sahne.ekran.setAttribute("data-bildirim", "");
}

/** Ders eldeyken "Programı diz"in yerini "Vazgeç" alır; duran programın sözü noktasıyla yazar. */
export function cubuguTazele(sahne: Sahne): void {
  const elde = sahne.tutulan !== null;
  parca(sahne, "vazgec").hidden = !elde;
  parca(sahne, "diz").hidden = elde;
  if (sahne.diziliyor) {
    cubukYaz(sahne, uygulama.diziliyor, "eksik");
  } else if (!elde) {
    cubukYaz(sahne, uygulama.hazir, "hazir");
  }
}

/**
 * Ekran okuyucuya tek yerden, tek cümleyle. Aynı cümle yeniden söylenecekse sonuna görünmez bir boşluk eklenir:
 * değişmeyen yazıyı ekran okuyucu bir daha okumazdı.
 */
export function duyur(sahne: Sahne, metin: string): void {
  const durum = parca(sahne, "durum");
  durum.textContent = metin !== "" && durum.textContent === metin ? `${metin}\u00a0` : metin;
}
