// Saf SEO yardımcıları: kanonik URL, hreflang karşılıkları, JSON-LD. Astro'ya bağımlı değildir.
import { adres, type Dil } from "./adres";

/** Bir sayfanın `<head>`'i için yerleşimlerin Seo'ya verdiği özellikler. */
export interface SayfaOzellikleri {
  /** Dil önekinden sonraki yol ("" ya da "iletisim/"). Verilmezse canonical ve hreflang yazılmaz (404). */
  yol?: string;
  baslik: string;
  aciklama: string;
  noindex?: boolean;
  /** Sayfanın var olduğu diller (öntanım: yol tablosu, lib/adres.ts). */
  diller?: Dil[];
  /** Hazır JSON-LD (öntanım: ana sayfa WebSite, diğerleri WebPage). */
  jsonLdVeri?: Record<string, unknown>;
  /** Başlığın sonuna eklenen ad (öntanım: marka). Ürün sayfaları ürün adını verir. */
  baslikEki?: string;
}

export interface Alternatif {
  hreflang: string;
  href: string;
}

export interface SayfaKonumu {
  kok: string;
  dil: Dil;
  /** Dil önekinden sonraki yol, Türkçe kimliğiyle: "" (ana sayfa) ya da "iletisim/". */
  yol: string;
}

export interface AlternatifGirdisi {
  kok: string;
  /** Sayfanın var olduğu diller. */
  diller: readonly Dil[];
  yol: string;
}

/** Başlığa marka eklenir; başlık markayı zaten söylüyorsa ikinci kez yazılmaz. */
export function tamBaslik(baslik: string, marka: string): string {
  return baslik.includes(marka) ? baslik : `${baslik} | ${marka}`;
}

/** Sayfanın mutlak ve kanonik adresi (`https://alan/dil/yol/`). */
export const sayfaUrl = ({ kok, dil, yol }: SayfaKonumu): string => `${kok}${adres(dil, yol)}`;

/** Her dil için hreflang + x-default: ana sayfada dili seçen kök adres, öbür sayfalarda İngilizcesi (yoksa ilk dil). */
export function alternatifler({ kok, diller, yol }: AlternatifGirdisi): Alternatif[] {
  const liste = diller.map((dil) => ({
    hreflang: dil as string,
    href: sayfaUrl({ kok, dil, yol }),
  }));
  const obur = liste.find((a) => a.hreflang === "en") ?? liste[0];
  if (!obur) return [];
  const varsayilan = yol === "" ? `${kok}/` : obur.href;
  return [...liste, { hreflang: "x-default", href: varsayilan }];
}

const OG_YEREL: Record<Dil, string> = { tr: "tr_TR", en: "en_GB", de: "de_DE" };

/** Open Graph yerel kodu (tr -> tr_TR). */
export const ogYerel = (dil: Dil): string => OG_YEREL[dil];

export interface JsonLdGirdisi {
  kok: string;
  dil: Dil;
  yol: string;
  ad: string;
  baslik: string;
  aciklama: string;
  /** Sayfayla birlikte yazılan düğümler (ana sayfada kuruluş, ürün sayfasında program). */
  ekDugumler?: Record<string, unknown>[];
}

const baglam = "https://schema.org";

/** Düğüm tek başınaysa düz, yanında başka düğüm varsa `@graph` olarak yazılır. */
const belge = (dugum: Record<string, unknown>, ek: Record<string, unknown>[] | undefined) =>
  ek === undefined
    ? { "@context": baglam, ...dugum }
    : { "@context": baglam, "@graph": [dugum, ...ek] };

/** schema.org: ana sayfa WebSite, diğerleri WebPage (isPartOf ile siteye bağlı). */
export function jsonLd(g: JsonLdGirdisi): Record<string, unknown> {
  const url = sayfaUrl({ kok: g.kok, dil: g.dil, yol: g.yol });
  const siteDugumu = {
    "@type": "WebSite",
    name: g.ad,
    url: `${g.kok}/${g.dil}/`,
    inLanguage: g.dil,
  };
  if (g.yol === "") return belge({ ...siteDugumu, description: g.aciklama }, g.ekDugumler);
  const sayfa = {
    "@type": "WebPage",
    name: g.baslik,
    description: g.aciklama,
    url,
    inLanguage: g.dil,
    isPartOf: siteDugumu,
  };
  return belge(sayfa, g.ekDugumler);
}

export interface UrunGirdisi {
  ad: string;
  eskiAd: string;
  aciklama: string;
  /** Ürün ana sayfasının adresi. */
  adres: string;
  /** Yayıncının (ana sayfadaki Organization) `@id`'si. */
  yayinciKimligi: string;
}

/** schema.org SoftwareApplication; yayıncı yalnız `@id` ile bağlanır. Fiyat, teklif ve puan YAZILMAZ. */
export function urunDugumu(g: UrunGirdisi): Record<string, unknown> {
  return {
    "@type": "SoftwareApplication",
    name: g.ad,
    alternateName: g.eskiAd,
    description: g.aciklama,
    url: g.adres,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Windows, Linux",
    publisher: { "@id": g.yayinciKimligi },
  };
}

const KACIS: Record<string, string> = {
  "<": "\\u003c",
  ">": "\\u003e",
  "&": "\\u0026",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029",
};

export interface KurumGirdisi {
  kok: string;
  dil: Dil;
  ad: string;
  aciklama: string;
  eposta: string;
  kurucular: readonly string[];
}

/** schema.org Organization: yalnız bilinen alanlar (kuruluş yılı, çalışan sayısı, telefon yok). */
export function kurumDugumu(g: KurumGirdisi): Record<string, unknown> {
  return {
    "@type": "Organization",
    "@id": `${g.kok}/#kurum`,
    name: g.ad,
    url: `${g.kok}/${g.dil}/`,
    logo: `${g.kok}/simge-512.png`,
    description: g.aciklama,
    email: g.eposta,
    address: { "@type": "PostalAddress", addressCountry: "TR" },
    founder: g.kurucular.map((ad) => ({ "@type": "Person", name: ad })),
  };
}

/** `<script type="application/ld+json">` içine güvenle gömülecek JSON (etiketi kapatamaz). */
export function jsonLdMetni(veri: unknown): string {
  return JSON.stringify(veri).replace(/[<>&\u2028\u2029]/g, (c) => KACIS[c] ?? c);
}
