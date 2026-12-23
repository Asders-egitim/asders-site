// Ürün sayfaları kapalıyken (site.config.json `cizelgeAcik`) ürün ve rehber adresleri (saf). Dışarıda
// kalmış bir bağlantı 404 görmesin: Worker bunları geçici olarak ana sayfadaki Ürünler bölümüne gönderir.

const URUN_YOLU = /^\/[a-z]{2}\/(cizelge|rehber)(\/|$)/;

export const urunYoluMu = (yol: string): boolean => URUN_YOLU.test(yol);

/** Ana sayfadaki Ürünler bölümü. */
export const urunlerBolumu = (dil: string): string => `/${dil}/#urunler`;
