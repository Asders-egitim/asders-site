// Ürün sayfaları kapalıyken (site.config.json `cizelgeAcik`, `cizelgeDilleri`) ürün ve rehber adresleri (saf).
// Dışarıda kalmış bir bağlantı 404 görmesin: Worker bunları geçici olarak o dilin ana sayfasındaki Ürünler bölümüne
// gönderir. Ürünün tanıtım sayfası kapalıyken de yayımlanır.

/** Ürünün tanıtımı (`/tr/cizelge/`) dışındaki ürün ve rehber adresleri; tanıtım hep açıktır (ADR 0020). */
const URUN_YOLU = /^\/([a-z]{2})\/(?:cizelge\/.|rehber(?:\/|$))/;

/** Ürünün alt sayfası ya da rehber adresiyse dil parçası, değilse undefined. */
export const urunYolununDili = (yol: string): string | undefined => URUN_YOLU.exec(yol)?.[1];

/** Ana sayfadaki Ürünler bölümü. */
export const urunlerBolumu = (dil: string): string => `/${dil}/#urunler`;
