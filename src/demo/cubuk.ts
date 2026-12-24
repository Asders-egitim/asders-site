// Söz söyleyen yerler. Neden çubuğu ve bildirim uygulamadaki gibidir ve yalnız gösterir; ekran okuyucuya tek
// canlı bölge (`data-durum`) konuşur. Çerçevenin dışındaki yönerge sitenin sesidir.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { dizildiMi, parca, type Sahne, yaz } from "./sahne";

type Ton = "sade" | "olur" | "uyari" | "engel";

/** `uzun`: uzun cümle daha küçük yazılır; yine de sığmazsa çubuk uzar, hiçbir şeyi örtmez. */
const UZUN = 70;
/** Sürükleyip bırakınca reddin nedeni çubukta bu kadar kalır. */
const RET_MS = 5500;
/** Bildirimin ömrü; üstünde durulunca ya da odak içindeyken uzar. */
const BILDIRIM_MS = 10_000;
const BILDIRIM_EK_MS = 2000;

export function cubukYaz(sahne: Sahne, metin: string, ton: Ton = "sade"): void {
  window.clearTimeout(sahne.retSayaci);
  const cubuk = parca(sahne, "cubuk");
  cubuk.dataset.tur = ton;
  cubuk.toggleAttribute("data-uzun", metin.length > UZUN);
  yaz(parca(sahne, "cubuk-metni"), metin);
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

/** Reddedilen sürüklemenin nedeni birkaç saniye çubukta kalır, sonra çubuk kendi sözüne döner. */
export function retiGoster(sahne: Sahne, neden: string, bitince: () => void): void {
  cubukYaz(sahne, neden, "engel");
  sahne.retSayaci = window.setTimeout(() => {
    bitince();
    cubuguTazele(sahne);
  }, RET_MS);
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

/** Reddin bildirimi yalnız o ret içindir: yeni hedefe geçince kapanır. */
export function uyariyiKapat(sahne: Sahne): void {
  if (parca(sahne, "bildirim").dataset.tur === "uyari") {
    bildirimiKapat(sahne);
  }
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

/** Çerçevenin içindeki bildirim; `geri` verilirse "Geri al" da durur. Süresi dolunca kapanır. */
export function bildir(sahne: Sahne, metin: string, { geri }: { readonly geri: boolean }): void {
  const kutu = parca(sahne, "bildirim");
  kutu.dataset.tur = geri ? "bilgi" : "uyari";
  yaz(parca(sahne, "bildirim-metni"), metin);
  parca(sahne, "bildirim-geri").hidden = !geri;
  kutu.hidden = false;
  omruBaslat(sahne, BILDIRIM_MS);
}
