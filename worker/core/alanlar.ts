// Form alanlarının saf denetimleri (iletişim ve lisans isteği ortak kullanır). Hata kodları sayfadaki durum
// iletisinin kimliğine dönüşür (`#gecersiz-<kod>`). Uzunluk her zaman düzenli ifadeden ÖNCE denetlenir:
// aşırı uzun girdi işlemci süresi harcatamasın (ADR 0004 "Sertleştirme").

export const SINIRLAR = {
  ad: 100,
  kurum: 150,
  adres: 200,
  telefon: 40,
  ekran: 500,
  mesaj: 5000,
} as const;

// Virgül, noktalı virgül, tırnak ve ayraçlar yok: tek alana ikinci adres ya da görünen ad sığdırılamaz.
const EPOSTA = /^[^\s@<>,;:"()[\]\\]+@[^\s@<>,;:"()[\]\\]+\.[^\s@<>,;:"()[\]\\]+$/;
const TELEFON = /^\+?[\d\s()./-]+$/;
/** "-------" gibi dönülemeyen yazılar telefon sayılmasın. */
const EN_AZ_RAKAM = 7;

export const metin = (v: unknown): string => (typeof v === "string" ? v.trim() : "");

/**
 * Tek satırlık alan: satır sonu ve sekme boşluğa döner; öbür denetim ve biçim karakterleri (yön değiştiren
 * U+202E gibi) silinir. Başlık enjeksiyonunu ve yanıltıcı satırı önler.
 */
export const tekSatir = (m: string): string =>
  m.replace(/[\r\n\t\u2028\u2029]+/g, " ").replace(/[\p{Cc}\p{Cf}]/gu, "");

/** Çok satırlı ileti: satır sonu ve sekme kalır, öbür denetim ve biçim karakterleri atılır. */
export const cokSatir = (m: string): string => m.replace(/(?![\n\t])[\p{Cc}\p{Cf}]/gu, "");

export const epostaMi = (v: string): boolean => v.length <= SINIRLAR.adres && EPOSTA.test(v);

export const telefonMu = (v: string): boolean =>
  v.length <= SINIRLAR.telefon && TELEFON.test(v) && v.replace(/\D/g, "").length >= EN_AZ_RAKAM;

export function adHatasi(ad: string): string[] {
  return ad === "" || ad.length > SINIRLAR.ad ? ["ad"] : [];
}

/** `telefonOlur` false ise yalnız e-posta kabul edilir. */
export function adresHatasi(adres: string, telefonOlur: boolean): string[] {
  if (adres === "") return ["iletisim-bos"];
  const uygun = epostaMi(adres) || (telefonOlur && telefonMu(adres));
  return uygun ? [] : ["iletisim-yanlis"];
}

export function mesajHatasi(mesaj: string): string[] {
  if (mesaj === "") return ["mesaj"];
  return mesaj.length > SINIRLAR.mesaj ? ["uzun"] : [];
}
