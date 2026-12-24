// Özellikler bölümünün biçimi: `ozet` görünür (görüntülüde tek cümle), gerisi "Ayrıntılar" kutusundadır. Görsel adları
// gorseller.ts sahneleridir.
import type { GorselAdi } from "./gorseller";
import type { Madde } from "./madde";

export interface Bolum {
  kimlik: string;
  baslik: string;
  ozet: string;
  /** Görüntüsü olan bölüm bir karttır; olmayanlar sayfanın sonundaki kapalı bölümdedir. */
  gorsel?: GorselAdi;
  maddeler?: readonly Madde[];
  /** İlk sütun satır başlığıdır; `sutunlar` kalan sütunların adlarıdır. */
  tablo?: {
    baslik: string;
    sutunlar: readonly string[];
    satirlar: readonly (readonly string[])[];
    hepTablo?: boolean;
  };
  son?: readonly string[];
  /** Ara başlıklı uzun liste ve açıklamalar. */
  ayrintilar?: readonly {
    baslik: string;
    paragraflar?: readonly string[];
    maddeler?: readonly string[];
  }[];
}
