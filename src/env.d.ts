/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  /** Yalnız testler: `cizelgeAcik` ayarının öbür hâlini derler (src/lib/site.ts). */
  readonly CIZELGE_ACIK?: string;
}

/** Ürün açıkken konu alanları, kapalıyken boş parça (src/urun/butunlesme.ts). */
declare module "virtual:urun/konu-alanlari" {
  const Parca: (props: { dil: "tr" }) => unknown;
  export default Parca;
}

/** Ana sayfanın ilk ekranındaki aygıt üçlüsü (gerçek ekran görüntüleri); ürün kapalıyken boş parça. */
declare module "virtual:urun/ana-uclu" {
  const Parca: (props: { dil: "tr" }) => unknown;
  export default Parca;
}
