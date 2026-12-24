// Söz söyleyen yerler. Şeritteki durum yeri ve bildirim uygulamadaki gibidir ve yalnız gösterir; ekran okuyucuya
// tek canlı bölge (`data-durum`) konuşur. Çerçevenin dışındaki yönerge sitenin sesidir.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { dizilmeyenSaat } from "./cekirdek/kurallar";
import { dizildiMi, parca, type Sahne, secilenDers, yaz } from "./sahne";

/** `eksik` ve `hazir` duran programın durumudur (yalnız nokta); öbürleri ders eldeyken zemini boyar. */
type Ton = "eksik" | "hazir" | "olur" | "uyari" | "engel";

/** Uzun cümle daha küçük yazılır; yine de sığmazsa şerit uzar, hiçbir şeyi örtmez. */
const UZUN = 46;
/** Bildirimin ömrü; üstünde durulunca ya da odak içindeyken uzar. */
const BILDIRIM_MS = 10_000;
const BILDIRIM_EK_MS = 2000;

const { uygulama, site } = demoTr;

export function cubukYaz(sahne: Sahne, metin: string, ton: Ton): void {
  const cubuk = parca(sahne, "cubuk");
  cubuk.dataset.tur = ton;
  cubuk.toggleAttribute("data-uzun", metin.length > UZUN);
  yaz(parca(sahne, "cubuk-metni"), metin);
}

function yonerge(sahne: Sahne): string {
  const { once, dizili, tutuyor, sabit, klavye } = site.yonerge;
  if (!dizildiMi(sahne)) {
    return once;
  }
  if (sahne.secili) {
    return sabit;
  }
  if (sahne.kip === "klavye") {
    return klavye;
  }
  return sahne.tutulan ? tutuyor : dizili;
}

/** Ders eldeyken ya da sabitlenmiş derse basılınca şeritte duran düğmeler. */
function dugmeleriYaz(sahne: Sahne): void {
  const sabit = sahne.secili !== null;
  const elde = sahne.tutulan !== null;
  // Klavyeyle ve sürüklerken yalnız "Vazgeç" durur (uygulamadaki gibi).
  const basarak = elde && sahne.kip !== "klavye" && !sahne.surukleniyor;
  parca(sahne, "vazgec").hidden = !(sabit || (elde && !sahne.surukleniyor));
  parca(sahne, "sabitle").hidden = !(sabit || basarak);
  parca(sahne, "duzenle").hidden = !(sabit || basarak);
  parca(sahne, "cikar").hidden = !basarak;
  yaz(parca(sahne, "sabitle"), sabit ? uygulama.sabitlemeyiKaldir : uygulama.yerineSabitle);
  sahne.kok.toggleAttribute("data-sectiyor", sabit || elde);
}

/** Şeridin hafta hâline göre yazdığı: kaç ders saati dizilmedi, program hazır ya da ders sabitlenmiş. */
export function cubuguTazele(sahne: Sahne): void {
  dugmeleriYaz(sahne);
  yaz(parca(sahne, "yonerge"), yonerge(sahne));
  const sabit = secilenDers(sahne);
  if (sabit) {
    cubukYaz(sahne, uygulama.sabitlenmis(sabit), "uyari");
  } else if (!sahne.tutulan) {
    const kalan = dizilmeyenSaat(sahne.gecmis.simdi);
    cubukYaz(
      sahne,
      kalan > 0 ? uygulama.dizilmedi(kalan) : uygulama.hazir,
      kalan > 0 ? "eksik" : "hazir",
    );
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

export function bildirimiKapat(sahne: Sahne): void {
  window.clearTimeout(sahne.bildirimSayaci);
  parca(sahne, "bildirim").hidden = true;
}

function omruBaslat(sahne: Sahne, sure: number): void {
  window.clearTimeout(sahne.bildirimSayaci);
  sahne.bildirimSayaci = window.setTimeout(() => {
    if (parca(sahne, "bildirim").matches(":hover, :focus-within")) {
      omruBaslat(sahne, BILDIRIM_EK_MS);
    } else {
      bildirimiKapat(sahne);
    }
  }, sure);
}

/**
 * Olan bitenin haberi, durum yerinin üstünde; süresi dolunca kapanır. `eylem`: yanındaki düğme ("Geri al" ya da
 * "İleri al"). Ders eldeyken bildirim çıkmaz: neyin elde olduğu görünür kalsın diye söz şeritte yazar.
 */
export function bildir(sahne: Sahne, metin: string, eylem?: "geri" | "ileri"): void {
  if (sahne.tutulan) {
    cubukYaz(sahne, metin, "uyari");
    return;
  }
  const kutu = parca(sahne, "bildirim");
  const dugme = parca(sahne, "bildirim-eylem");
  kutu.dataset.tur = eylem ? "bilgi" : "uyari";
  kutu.toggleAttribute("data-uzun", metin.length > UZUN);
  yaz(parca(sahne, "bildirim-metni"), metin);
  dugme.hidden = !eylem;
  dugme.dataset.bildirimEylem = eylem ?? "";
  yaz(dugme, eylem === "ileri" ? uygulama.ileriAl : uygulama.geriAl);
  kutu.hidden = false;
  omruBaslat(sahne, BILDIRIM_MS);
}
