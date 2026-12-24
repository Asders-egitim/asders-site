// İngilizce ve Almanca marka sayfaları (yol tablosu src/lib/adres.ts). Ürün açık olsa da aynıdırlar (site.config.json
// `cizelgeDilleri`): testleri kapalı projede bir kez koşar.
export const YABANCI_SAYFALAR = [
  "/en/",
  "/en/contact/",
  "/en/legal-notice/",
  "/en/privacy/",
  "/en/no-such-page/",
  "/de/",
  "/de/kontakt/",
  "/de/impressum/",
  "/de/datenschutz/",
  "/de/keine-seite/",
] as const;
