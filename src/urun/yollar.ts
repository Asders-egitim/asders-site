// Ürün sayfalarının yolları. Kaynak dosyalar `src/pages` dışındadır: yalnız `cizelgeAcik` açıkken
// butunlesme.ts bunları `injectRoute` ile ekler ve site haritası yazar. Kapalıyken hiçbiri derlenmez, bu
// yüzden ürün görselleri ve betikleri de derlemeye girmez (ADR 0011). Bu dosya yalnız veridir: sayfa
// modüllerini içe aktarmaz (içe aktarsaydı betikleri kapalı derlemeye de sızardı).
import { adres, type Dil, sayfaDilleri } from "../lib/adres.ts";
import type { UrunSayfasi } from "../lib/sitemap";

const KLASOR = "src/urun/sayfalar";

const sayfa = (yol: string, dosya: string): UrunSayfasi => ({ yol, dosya: `${KLASOR}/${dosya}` });

/** Sabit adresli ürün sayfaları; hepsi dizine girer. */
export const URUN_SAYFALARI: readonly UrunSayfasi[] = [
  sayfa("cizelge/", "cizelge/index.astro"),
  sayfa("cizelge/ozellikler/", "cizelge/ozellikler.astro"),
  sayfa("cizelge/indir/", "cizelge/indir.astro"),
  sayfa("cizelge/lisans/", "cizelge/lisans.astro"),
  sayfa("cizelge/yardim/", "cizelge/yardim.astro"),
  sayfa("cizelge/yenilikler/", "cizelge/yenilikler.astro"),
  { ...sayfa("rehber/", "rehber/index.astro"), kaynaklar: ["src/content/blog"] },
];

export interface UrunRotasi {
  /** Astro yol deseni. */
  desen: string;
  dosya: string;
}

/**
 * Açık derlemeye eklenen bütün rotalar: sabit sayfalar yayımlandıkları her dilde kendi adresiyle (yol tablosu
 * src/lib/adres.ts), rehber yazıları ve RSS yalnız Türkçe.
 */
export const urunRotalari = (diller: readonly Dil[]): UrunRotasi[] => [
  ...URUN_SAYFALARI.flatMap((s) =>
    sayfaDilleri(s.yol, diller).map((dil) => ({
      desen: adres(dil, s.yol).replace(/\/$/, ""),
      dosya: s.dosya,
    })),
  ),
  { desen: "/tr/rehber/[slug]", dosya: `${KLASOR}/rehber/[slug].astro` },
  { desen: "/tr/rss.xml", dosya: `${KLASOR}/rss.xml.ts` },
];
