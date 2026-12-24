// "Bağlantıyı kendinize gönderin" (paketin BaglantiGonder'i) ürün sayfalarında neyi gönderir: ürünün o dildeki adresi,
// elle yazılacak kısa hâli ve iletinin tamamı (ne işe yaradığı, deneme ve adres).
import { adres, type Dil } from "../lib/adres";
import { doldur } from "../lib/metin";
import { kok, site } from "../lib/site";
import { urunSozleri } from "./index";

export function gonderOzellikleri(dil: Dil) {
  const { baslik, metin, sozler } = urunSozleri(dil).gonder;
  const yol = adres(dil, "cizelge/");
  const tam = `${kok}${yol}`;
  return {
    adres: tam,
    kisaAdres: `${site.alanAdi}${yol.replace(/\/$/, "")}`,
    baslik,
    metin: doldur(metin, { adres: tam }),
    sozler,
  };
}
