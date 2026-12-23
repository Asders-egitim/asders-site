// İletişim formu alanlarının saf denetimleri. Hata kodları sayfadaki durum iletisinin kimliğine dönüşür
// (`#gecersiz-<kod>`). Uzunluk her zaman düzenli ifadeden ÖNCE bakılır (uzun girdide işlemci harcanmaz).

export const SINIRLAR = { ad: 100, kurum: 150, adres: 200, mesaj: 5000 } as const;

const EPOSTA = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const TELEFON = /^\+?[\d\s()./-]+$/;
/** "-------" gibi dönülemeyen yazılar telefon sayılmasın. */
const EN_AZ_RAKAM = 7;

export const metin = (v: unknown): string => (typeof v === "string" ? v.trim() : "");

/**
 * Konu ve gövde başı için tek satır: satır sonları boşluğa çevrilir; denetim ve biçim karakterleri (yön
 * değiştiren U+202E gibi) silinir. Başlık enjeksiyonunu ve yanıltıcı konu satırını önler.
 */
export const tekSatir = (m: string): string =>
  m.replace(/[\r\n\t\u2028\u2029]+/g, " ").replace(/[\p{Cc}\p{Cf}]/gu, "");

export const epostaMi = (v: string): boolean => v.length <= SINIRLAR.adres && EPOSTA.test(v);

const telefonMu = (v: string): boolean =>
  TELEFON.test(v) && v.replace(/\D/g, "").length >= EN_AZ_RAKAM;

export function adHatasi(ad: string): string[] {
  return ad === "" || ad.length > SINIRLAR.ad ? ["ad"] : [];
}

export function adresHatasi(adres: string): string[] {
  if (adres === "") return ["iletisim-bos"];
  if (adres.length > SINIRLAR.adres) return ["iletisim-yanlis"];
  return EPOSTA.test(adres) || telefonMu(adres) ? [] : ["iletisim-yanlis"];
}

export function mesajHatasi(mesaj: string): string[] {
  if (mesaj === "") return ["mesaj"];
  return mesaj.length > SINIRLAR.mesaj ? ["uzun"] : [];
}
