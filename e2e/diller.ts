// Test edilen adresler, üç dilde (yol tablosu src/lib/adres.ts).
import { adres, type Dil } from "../src/lib/adres";

/** Ürün sayfalarının kimlikleri ve bir dildeki adresleri. */
const URUN_YOLLARI = ["", "ozellikler/", "indir/", "lisans/", "yardim/", "yenilikler/"].map(
  (y) => `cizelge/${y}`,
);
export const urunSayfalari = (dil: Dil): string[] => URUN_YOLLARI.map((y) => adres(dil, y));

/** İngilizce ve Almanca ürün sayfaları ile ürün açıkken sözü değişen marka sayfaları: açık projede koşar. */
export const YABANCI_URUN: readonly string[] = (["en", "de"] as const).flatMap((dil) => [
  ...urunSayfalari(dil),
  adres(dil, "iletisim/"),
  adres(dil, "gizlilik/"),
]);

/** İngilizce ve Almanca marka sayfaları ve ürünün tanıtımı: kapalı projede (bugün canlı olan hâl) koşar. */
export const YABANCI_SAYFALAR = [
  "/en/",
  "/en/cizelge/",
  "/en/contact/",
  "/en/legal-notice/",
  "/en/privacy/",
  "/en/no-such-page/",
  "/de/",
  "/de/cizelge/",
  "/de/kontakt/",
  "/de/impressum/",
  "/de/datenschutz/",
  "/de/keine-seite/",
] as const;
