// Tek yapılandırma okuyucusu: site.config.json (alan adı, ana dil, diller, yasal bilgiler).
// Başka hiçbir yerde alan adı ya da yasal bilgi yazılmaz.
import { epostaAdresi, type IletisimAyari } from "@asders/tarz/form/kanallar";
import yapilandirma from "../../site.config.json";
import type { Dil } from "./adres";

export type { Dil } from "./adres";

export interface Urun {
  /** Sınıf adı ve bağlantı için kısa ad. */
  kimlik: string;
  /** Tam ad. */
  ad: string;
  /** Cümle içinde, karışmayacağı yerde kullanılan kısa ad. */
  kisaAd: string;
  /** Yayındaki uygulamanın bugünkü adı; yalnız yapısal veride (`alternateName`). */
  eskiAd: string;
  /** Ürünün bu sitedeki ana sayfası; yalnız `cizelgeAcik` iken basılır. */
  adres: string;
  /** Tarayıcıda açılan hâli. */
  uygulama: string;
  tanim: string;
  /** @asders/tarz içindeki css/urun/<vurgu>.css dosyasının adı. */
  vurgu: string;
}

export const site = {
  ad: yapilandirma.ad,
  /** Görünen marka adı (üst bilgi, alt bilgi, telif). */
  marka: yapilandirma.marka,
  alanAdi: yapilandirma.alanAdi,
  anaDil: yapilandirma.anaDil as Dil,
  diller: yapilandirma.diller as Dil[],
  yasal: yapilandirma.yasal,
  /** Boş alan sitede hiç çizilmez. */
  iletisim: yapilandirma.iletisim as IletisimAyari,
  urunler: yapilandirma.urunler as Urun[],
};

function urunBul(kimlik: string): Urun {
  const urun = site.urunler.find((u) => u.kimlik === kimlik);
  if (urun === undefined) throw new Error(`site.config.json urunler içinde ${kimlik} yok`);
  return urun;
}

/**
 * Ürün sayfalarının adı, kısa adı ve uygulama adresi. Marka (`site.marka`) her sayfada ASDers'tir; ürün kodu
 * ürünün adını buradan okur.
 */
export const cizelge: Urun = urunBul("cizelge");

/**
 * ASDers Çizelge yayımlandı mı. Kapalıyken siteden ürüne giden hiçbir bağlantı basılmaz (README "7.0 günü").
 * `CIZELGE_ACIK` yalnız testlerin öbür hâli derlemesi içindir; yayında `site.config.json` geçer.
 */
const cizelgeAcik: boolean =
  import.meta.env.CIZELGE_ACIK === undefined
    ? yapilandirma.cizelgeAcik
    : import.meta.env.CIZELGE_ACIK === "true";

/** Ürün sayfalarının yayımlandığı diller; ürün kapalıyken boş (ADR 0017). */
export const urunDilleri: readonly Dil[] = cizelgeAcik
  ? (yapilandirma.cizelgeDilleri as Dil[])
  : [];

export const urunAcik = (dil: Dil): boolean => urunDilleri.includes(dil);

/** Yapılandırmadaki e-posta adresi (boşsa ""). Sözlerdeki `{eposta}` yerine yazılır. */
export const eposta = epostaAdresi(site.iletisim, site.alanAdi);

export const epostaIle = (cumle: string): string => cumle.replace("{eposta}", eposta);

/** Sitenin kökü (sonda eğik çizgi yok). */
export const kok = `https://${site.alanAdi}`;

/**
 * "Bağlantıyı kendinize gönderin" (paketin BaglantiGonder'i) ürün sayfalarında neyi gönderir: ürünün adresi,
 * elle yazılacak kısa hâli ve iletinin başı.
 */
export const cizelgeGonder = {
  adres: `${kok}${cizelge.adres}`,
  kisaAdres: `${site.alanAdi}${cizelge.adres.replace(/\/$/, "")}`,
  baslik: `${cizelge.ad}, ${cizelge.tanim.toLocaleLowerCase("tr")}`,
  /** Giden iletinin tamamı: ne işe yaradığı, deneme ve adres. */
  metin: `${cizelge.ad} haftalık ders programını dizer; öğretmenin gelemediği saate ders koymaz. 7 gün denenir. Bilgisayarda açın: ${kok}${cizelge.adres}`,
};

/** `[dil]` dinamik yolu için getStaticPaths çıktısı: her dil bir sayfa kümesi üretir. */
const yollar = (diller: readonly Dil[]) => diller.map((dil) => ({ params: { dil } }));

export const dilYollari = () => yollar(site.diller);
/** Ürün ve rehber sayfaları: yalnız yayımlandıkları diller. */
export const urunYollari = () => yollar(urunDilleri);

/** Tablodan eklenen sayfalarda (src/urun/butunlesme.ts) dil adresin ilk parçasıdır. */
export function yolunDili(yol: string): Dil {
  const dil = site.diller.find((d) => yol.startsWith(`/${d}/`));
  if (dil === undefined) throw new Error(`adresin dili yok: ${yol}`);
  return dil;
}

/** Künyedeki ülke, sayfanın dilinde. */
export const ulke = (dil: Dil): string =>
  ({ tr: yapilandirma.yasal.adres, ...yapilandirma.yasal.adresCevirisi })[dil];
