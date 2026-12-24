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
  "tarz/": { tr: "tarz/" },
};

/** ASDers'in kendi sayfaları (ürün ve rehber dışında). */
export const MARKA_SAYFALARI: readonly string[] = Object.keys(MARKA);

/** Sayfanın bulunduğu diller; ürün ve rehber sayfaları `urunDilleri`ndedir (site.config.json `cizelgeDilleri`). */
export function sayfaDilleri(yol: string, urunDilleri: readonly Dil[]): Dil[] {
  return MARKA[yol] ? (Object.keys(MARKA[yol]) as Dil[]) : [...urunDilleri];
}

/** `yol`: sayfanın kimliği; sonunda çapa ya da sorgu olabilir ("#biz", "iletisim/?konu=haber"). "/en/contact/". */
export function adres(dil: Dil, yol: string): string {
  const [sayfa = "", son = ""] = yol.split(/(?=[#?])(.*)/s, 2);
  const satir = MARKA[sayfa];
  const karsilik = satir ? satir[dil] : sayfa;
  if (karsilik === undefined) throw new Error(`"${sayfa}" sayfası ${dil} dilinde yok`);
  return `/${dil}/${karsilik}${son}`;
}
