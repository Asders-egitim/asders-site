// Sitenin tek yol tablosu (saf, ADR 0017). Kodda bir sayfanın kimliği Türkçe yoludur ("iletisim/"); adresi dile göre
// buradan yazılır. Bağlantılar, dil değiştirici, canonical, hreflang ve site haritası bu tabloyu okur. Worker `src/`
// içe aktarmaz: formun dönüş adresleri orada ayrıca yazılıdır, tests/seo/diller.test.ts ikisini karşılaştırır.

export type Dil = "tr" | "en" | "de";

/** Dile göre yol; satırda olmayan dilde sayfa yayımlanmaz. */
type Yollar = Readonly<Partial<Record<Dil, string>>>;

const MARKA: Readonly<Record<string, Yollar>> = {
  "": { tr: "", en: "", de: "" },
  "iletisim/": { tr: "iletisim/", en: "contact/", de: "kontakt/" },
  "kunye/": { tr: "kunye/", en: "legal-notice/", de: "impressum/" },
  "gizlilik/": { tr: "gizlilik/", en: "privacy/", de: "datenschutz/" },
  // Ürünün tanıtımı yayından önce de açıktır (ADR 0020); alt sayfaları aşağıdadır.
  "cizelge/": { tr: "cizelge/", en: "cizelge/", de: "cizelge/" },
  "tarz/": { tr: "tarz/" },
  // Türk kanununun istediği metin: karşılığı öbür dillerde yoktur (ADR 0025).
  "kvkk/": { tr: "kvkk/" },
};

/** Ürünün alt sayfaları: ürünün adı her dilde aynıdır, alt sayfaların adı çevrilir. */
const URUN: Readonly<Record<string, Yollar>> = {
  "cizelge/ozellikler/": {
    tr: "cizelge/ozellikler/",
    en: "cizelge/features/",
    de: "cizelge/funktionen/",
  },
  "cizelge/indir/": {
    tr: "cizelge/indir/",
    en: "cizelge/download/",
    de: "cizelge/herunterladen/",
  },
  "cizelge/lisans/": { tr: "cizelge/lisans/", en: "cizelge/licence/", de: "cizelge/lizenz/" },
  "cizelge/yardim/": { tr: "cizelge/yardim/", en: "cizelge/help/", de: "cizelge/hilfe/" },
  "cizelge/yenilikler/": {
    tr: "cizelge/yenilikler/",
    en: "cizelge/whats-new/",
    de: "cizelge/neuigkeiten/",
  },
};

/** Rehber yazıları ve akışı yalnız Türkçedir (ADR 0018); yazıların adı dosyalarından gelir. */
const REHBER = /^rehber\//;

/** Sayfanın yol satırı; tabloda olmayan yol yazım hatasıdır. */
function satiri(sayfa: string): Yollar {
  const satir = MARKA[sayfa] ?? URUN[sayfa] ?? (REHBER.test(sayfa) ? { tr: sayfa } : undefined);
  if (satir === undefined) throw new Error(`"${sayfa}" yol tablosunda yok`);
  return satir;
}

/** Her zaman yayımlanan sayfalar: ASDers'in kendi sayfaları ve ürünün tanıtımı. */
export const MARKA_SAYFALARI: readonly string[] = Object.keys(MARKA);

/** Sayfanın bulunduğu diller; ürün ve rehber sayfalarından yalnız `urunDilleri`ndekiler (site.config.json `cizelgeDilleri`). */
export function sayfaDilleri(yol: string, urunDilleri: readonly Dil[]): Dil[] {
  const diller = Object.keys(satiri(yol)) as Dil[];
  return MARKA[yol] ? diller : diller.filter((d) => urunDilleri.includes(d));
}

/** `yol`: sayfanın kimliği; sonunda çapa ya da sorgu olabilir ("#biz", "iletisim/?konu=haber"). "/en/contact/". */
export function adres(dil: Dil, yol: string): string {
  const [sayfa = "", son = ""] = yol.split(/(?=[#?])(.*)/s, 2);
  const karsilik = satiri(sayfa)[dil];
  if (karsilik === undefined) throw new Error(`"${sayfa}" sayfası ${dil} dilinde yok`);
  return `/${dil}/${karsilik}${son}`;
}
