// Ürün sayfalarının yolları. Kaynak dosyalar `src/pages` dışındadır: yalnız `cizelgeAcik` açıkken
// butunlesme.ts bunları `injectRoute` ile ekler ve site haritası yazar. Kapalıyken hiçbiri derlenmez, bu
// yüzden ürün görselleri ve betikleri de derlemeye girmez (ADR 0011). Bu dosya yalnız veridir: sayfa
// modüllerini içe aktarmaz (içe aktarsaydı betikleri kapalı derlemeye de sızardı).
const KLASOR = "src/urun/sayfalar";

export interface UrunSayfasi {
  /** Dil önekinden sonraki yol ("cizelge/ozellikler/"). */
  yol: string;
  /** Kaynak dosya (depo köküne göre). */
  dosya: string;
}

const sayfa = (yol: string, dosya: string): UrunSayfasi => ({ yol, dosya: `${KLASOR}/${dosya}` });

/** Sabit adresli ürün sayfaları; hepsi dizine girer. */
export const URUN_SAYFALARI: readonly UrunSayfasi[] = [
  sayfa("cizelge/", "cizelge/index.astro"),
  sayfa("cizelge/ozellikler/", "cizelge/ozellikler.astro"),
  sayfa("cizelge/indir/", "cizelge/indir.astro"),
  sayfa("cizelge/lisans/", "cizelge/lisans.astro"),
  sayfa("cizelge/yardim/", "cizelge/yardim.astro"),
  sayfa("cizelge/yenilikler/", "cizelge/yenilikler.astro"),
  sayfa("rehber/", "rehber/index.astro"),
];

export interface UrunRotasi {
  /** Astro yol deseni. */
  desen: string;
  dosya: string;
}

/** Açık derlemeye eklenen bütün rotalar: sabit sayfalar, rehber yazıları ve RSS. */
export const URUN_ROTALARI: readonly UrunRotasi[] = [
  ...URUN_SAYFALARI.map((s) => ({ desen: `/[dil]/${s.yol.replace(/\/$/, "")}`, dosya: s.dosya })),
  { desen: "/[dil]/rehber/[slug]", dosya: `${KLASOR}/rehber/[slug].astro` },
  { desen: "/[dil]/rss.xml", dosya: `${KLASOR}/rss.xml.ts` },
];
