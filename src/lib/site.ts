// Tek yapılandırma okuyucusu: site.config.json (alan adı, ana dil, diller, yasal bilgiler).
// Başka hiçbir yerde alan adı ya da yasal bilgi yazılmaz.
import { epostaAdresi, type IletisimAyari } from "@asders/tarz/form/kanallar";
import yapilandirma from "../../site.config.json";

export type Dil = "tr";

export interface Urun {
  /** Sınıf adı ve bağlantı için kısa ad. */
  kimlik: string;
  ad: string;
  /** Ürünün sitesi. */
  adres: string;
  /** Tarayıcıda açılan hâli. */
  uygulama: string;
  /** Siteye götüren düğmenin sözü. */
  dugme: string;
  /** Uygulamayı açan düğmenin sözü. */
  uygulamaDugme: string;
  tanim: string;
  metin: string;
  /** Deneme ve lisans koşulu. */
  guven: string;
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

/** Yapılandırmadaki e-posta adresi (boşsa ""). Sözlerdeki `{eposta}` yerine yazılır. */
export const eposta = epostaAdresi(site.iletisim, site.alanAdi);

export const epostaIle = (cumle: string): string => cumle.replace("{eposta}", eposta);

/** Sitenin kökü (sonda eğik çizgi yok). */
export const kok = `https://${site.alanAdi}`;

/** `[dil]` dinamik yolu için getStaticPaths çıktısı: her dil bir sayfa kümesi üretir. */
export function dilYollari(): { params: { dil: Dil } }[] {
  return site.diller.map((dil) => ({ params: { dil } }));
}
