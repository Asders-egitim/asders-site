// Söz söyleyen yerler. Neden çubuğu ve bildirim uygulamadaki gibidir ve yalnız gösterir; ekran okuyucuya tek
// canlı bölge (`data-durum`) konuşur. Çerçevenin dışındaki yönerge sitenin sesidir.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { darMi, dizildiMi, parca, type Sahne, yaz } from "./sahne";

type Ton = "sade" | "olur" | "uyari" | "engel";

/** `uzun`: uzun cümle daha küçük yazılır; yine de sığmazsa çubuk uzar, hiçbir şeyi örtmez. */
const UZUN = 70;
/** Reddin nedeni ve kırmızısı bu kadar kalır. */
const RET_MS = 8000;
/** Bildirimin ömrü; üstünde durulunca ya da odak içindeyken uzar. */
const BILDIRIM_MS = 10_000;
const BILDIRIM_EK_MS = 2000;

export function cubukYaz(sahne: Sahne, metin: string, ton: Ton = "sade"): void {
  window.clearTimeout(sahne.retSayaci);
  const cubuk = parca(sahne, "cubuk");
  cubuk.dataset.tur = ton;
  cubuk.toggleAttribute("data-uzun", metin.length > UZUN);
  yaz(parca(sahne, "cubuk-metni"), metin);
  parca(sahne, "cubuk-geri").hidden = true;
}

function yonerge(sahne: Sahne): string {
  const { once, dizili, tutuyor, klavye } = demoTr.site.yonerge;
  if (!dizildiMi(sahne)) {
    return once;
  }
  if (sahne.kip === "klavye") {
    return klavye;
  }
  return sahne.tutulan ? tutuyor : dizili;
}

/** Çubuğun hafta hâline göre yazdığı söz: dizmeden önce yol, dizilince sonuç, sonra taşıma ipucu. */
export function cubuguTazele(sahne: Sahne): void {
  const { uygulama } = demoTr;
  const dizili = dizildiMi(sahne);
  parca(sahne, "tamam").hidden = !sahne.sonucta || sahne.tutulan !== null;
  parca(sahne, "vazgec").hidden = sahne.tutulan === null;
  parca(sahne, "bitti").hidden = !dizili;
  yaz(parca(sahne, "yonerge"), yonerge(sahne));
  if (sahne.tutulan) {
    return;
  }
  if (sahne.sonucta) {
    cubukYaz(sahne, uygulama.sonuc(sahne.gecmis.simdi.dersler.length * 2), "olur");
  } else {
    cubukYaz(sahne, dizili ? uygulama.ipucu[sahne.kip] : uygulama.once);
  }
}

/** Çubuktaki söz birkaç saniye sonra yerini bırakır; araya yeni bir söz girerse sayaç durur (`cubukYaz`). */
export function retBitince(sahne: Sahne, is: () => void): void {
  window.clearTimeout(sahne.retSayaci);
  sahne.retSayaci = window.setTimeout(is, RET_MS);
}

/** Reddedilen sürüklemenin nedeni birkaç saniye çubukta kalır, sonra çubuk kendi sözüne döner. */
export function retiGoster(sahne: Sahne, neden: string, bitince: () => void): void {
  cubukYaz(sahne, neden, "engel");
  retBitince(sahne, () => {
    bitince();
    cubuguTazele(sahne);
  });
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

/** Telefonda bildirim başlığı ve çubuğu örterdi: olan biten çubuğun kendisinde, "Geri al" ile yazar. */
function cubuktaBildir(sahne: Sahne, metin: string, geri: boolean): void {
  cubukYaz(sahne, metin, geri ? "olur" : "sade");
  parca(sahne, "cubuk-geri").hidden = !geri;
  sahne.retSayaci = window.setTimeout(() => cubuguTazele(sahne), BILDIRIM_MS);
}

/**
 * Olan bitenin haberi; `geri` verilirse "Geri al" da durur. Süresi dolunca kapanır. Reddin nedeni burada
 * yinelenmez: yalnız çubukta yazar.
 */
export function bildir(sahne: Sahne, metin: string, { geri }: { readonly geri: boolean }): void {
  if (darMi(sahne)) {
    cubuktaBildir(sahne, metin, geri);
    return;
  }
  const kutu = parca(sahne, "bildirim");
  kutu.dataset.tur = geri ? "bilgi" : "uyari";
  yaz(parca(sahne, "bildirim-metni"), metin);
  parca(sahne, "bildirim-geri").hidden = !geri;
  kutu.hidden = false;
  omruBaslat(sahne, BILDIRIM_MS);
}
