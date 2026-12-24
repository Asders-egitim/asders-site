// Lisans isteği (saf): alanlar, doğrulama ve e-posta metni. Kurum, ad ve e-posta zorunlu; telefon,
// öğretmen, şube ve bilgisayar sayısı ile mesaj isteğe bağlıdır. Yazılmış ama okunamayan telefon ya da sayı
// geri çevrilir.
import { adHatasi, adresHatasi, cokSatir, metin, SINIRLAR, tekSatir, telefonMu } from "./alanlar";

export interface LisansAlanlari {
  kurum: string;
  ad: string;
  eposta: string;
  telefon: string;
  /** Boş ya da rakam. */
  ogretmen: string;
  /** Kaç şubede kullanılacağı: boş ya da rakam. */
  sube: string;
  /** Kaç bilgisayarda kullanılacağı: boş ya da rakam. */
  bilgisayar: string;
  mesaj: string;
}

/** 1-9999 arası tam sayı. Sayfadaki denetim (LisansFormu.astro) aynı kuralı uygular. */
const SAYI = /^[1-9]\d{0,3}$/;
const sayiHatasi = (ad: string, deger: string): string[] =>
  deger !== "" && !SAYI.test(deger) ? [ad] : [];

export function lisansAyristir(ham: Record<string, unknown>): {
  alanlar: LisansAlanlari;
  hatalar: string[];
} {
  const alanlar: LisansAlanlari = {
    kurum: metin(ham.kurum),
    ad: metin(ham.ad),
    eposta: metin(ham.eposta),
    telefon: metin(ham.telefon),
    ogretmen: metin(ham.ogretmen),
    sube: metin(ham.sube),
    bilgisayar: metin(ham.bilgisayar),
    mesaj: metin(ham.mesaj),
  };
  const { kurum, telefon, ogretmen, sube, bilgisayar, mesaj } = alanlar;
  const hatalar = [
    ...(kurum === "" || kurum.length > SINIRLAR.kurum ? ["kurum"] : []),
    ...adHatasi(alanlar.ad),
    ...adresHatasi(alanlar.eposta, false),
    ...(telefon !== "" && !telefonMu(telefon) ? ["telefon"] : []),
    ...sayiHatasi("ogretmen", ogretmen),
    ...sayiHatasi("sube", sube),
    ...sayiHatasi("bilgisayar", bilgisayar),
    ...(mesaj.length > SINIRLAR.mesaj ? ["uzun"] : []),
  ];
  return { alanlar, hatalar };
}

/** Konu satırı sabittir; yalnız rakamdan oluştuğu doğrulanmış öğretmen sayısı eklenir (ADR 0004). */
export function lisansMetni(a: LisansAlanlari): { konu: string; metin: string } {
  const sayi = a.ogretmen === "" ? "" : `, ${a.ogretmen} öğretmen`;
  const satirlar = [
    `Kurum: ${tekSatir(a.kurum)}`,
    `Ad: ${tekSatir(a.ad)}`,
    `E-posta: ${tekSatir(a.eposta)}`,
    `Telefon: ${tekSatir(a.telefon) || "yazılmadı"}`,
    `Öğretmen sayısı: ${a.ogretmen || "yazılmadı"}`,
    `Şube sayısı: ${a.sube || "yazılmadı"}`,
    `Bilgisayar sayısı: ${a.bilgisayar || "yazılmadı"}`,
  ];
  return {
    konu: `Lisans isteği (ASDers Çizelge${sayi})`,
    metin: `${satirlar.join("\n")}\n\n${cokSatir(a.mesaj)}\n`,
  };
}
