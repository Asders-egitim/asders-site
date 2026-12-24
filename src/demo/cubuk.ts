// Söz söyleyen yerler. Neden çubuğu ve bildirim uygulamadaki gibidir ve yalnız gösterir; ekran okuyucuya tek
// canlı bölge (`data-durum`) konuşur. Çerçevenin dışındaki yönerge sitenin sesidir.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { dizildiMi, parca, type Sahne, yaz } from "./sahne";

export type Ton = "sade" | "olur" | "uyari" | "engel";

/** `uzun`: uzun cümle daha küçük yazılır; yine de sığmazsa çubuk aşağı doğru uzar, ızgara oynamaz. */
const UZUN = 70;

export function cubukYaz(sahne: Sahne, metin: string, ton: Ton = "sade"): void {
  const cubuk = parca(sahne, "cubuk");
  cubuk.dataset.tur = ton;
  cubuk.toggleAttribute("data-uzun", metin.length > UZUN);
  yaz(parca(sahne, "cubuk-metni"), metin);
}

/** Çubuğun hafta hâline göre yazdığı söz: dizmeden önce yol, dizilince sonuç, sonra taşıma ipucu. */
export function cubuguTazele(sahne: Sahne): void {
  const { uygulama, site } = demoTr;
  const dizili = dizildiMi(sahne);
  parca(sahne, "tamam").hidden = !sahne.sonucta || sahne.tutulan !== null;
  parca(sahne, "vazgec").hidden = sahne.tutulan === null;
  parca(sahne, "bitti").hidden = !dizili;
  if (sahne.tutulan) {
    yaz(parca(sahne, "yonerge"), site.yonerge.tutuyor);
    return;
  }
  yaz(parca(sahne, "yonerge"), dizili ? site.yonerge.dizili : site.yonerge.once);
  if (sahne.sonucta) {
    cubukYaz(sahne, uygulama.sonuc(sahne.gecmis.simdi.dersler.length * 2), "olur");
  } else {
    cubukYaz(sahne, dizili ? uygulama.ipucu[sahne.kip] : uygulama.once);
  }
}

/** Ekran okuyucuya tek yerden, tek cümleyle. */
export function duyur(sahne: Sahne, metin: string): void {
  yaz(parca(sahne, "durum"), metin);
}

/** Çerçevenin içindeki bildirim; `geri` verilirse "Geri al" da durur. */
export function bildir(sahne: Sahne, metin: string, { geri }: { readonly geri: boolean }): void {
  const kutu = parca(sahne, "bildirim");
  kutu.dataset.tur = geri ? "bilgi" : "uyari";
  yaz(parca(sahne, "bildirim-metni"), metin);
  parca(sahne, "bildirim-geri").hidden = !geri;
  kutu.hidden = false;
  // Dar çerçevede kutu havuzdan aşağı taşar: "Geri al" ekranın altında kalmasın (görünüyorsa sayfa oynamaz).
  kutu.scrollIntoView({ block: "nearest" });
}

export function bildirimiKapat(sahne: Sahne): void {
  parca(sahne, "bildirim").hidden = true;
}
