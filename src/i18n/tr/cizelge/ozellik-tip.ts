// Özellikler bölümünün biçimi. Görsel adları gorseller.ts sahneleridir.
import type { GorselAdi } from "./gorseller";
import type { Madde } from "./madde";

export interface Bolum {
  kimlik: string;
  baslik: string;
  giris?: string;
  maddeler?: readonly Madde[];
  /** İlk sütun satır başlığıdır; `sutunlar` kalan sütunların adlarıdır. */
  tablo?: {
    baslik: string;
    sutunlar: readonly string[];
    satirlar: readonly (readonly string[])[];
    hepTablo?: boolean;
    /** Uzun tablo açılır kutudadır: görüntülü bölümü uzatmaz. */
    kapali?: boolean;
  };
  son?: readonly string[];
  /** Açılır kutular: okuyanın çoğuna gerekmeyen uzun liste ve açıklama. */
  ayrintilar?: readonly {
    baslik: string;
    paragraflar?: readonly string[];
    maddeler?: readonly string[];
  }[];
  gorseller?: readonly GorselAdi[];
}
