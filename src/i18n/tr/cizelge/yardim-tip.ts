// Yardım sorusunun biçimi. `yanit` paragraflardır; liste gereken cevapta `maddeler` paragraflardan sonra,
// `son` listeden sonra basılır. `baglanti.yol` dil önekinden sonraki yoldur.
import type { Madde } from "./madde";

export interface YardimSorusu {
  kimlik: string;
  soru: string;
  yanit: readonly string[];
  maddeler?: readonly Madde[];
  /** Maddeler sırayla yapılacak adımlar değilse noktalı liste. */
  sirasiz?: boolean;
  son?: string;
  baglanti?: { ad: string; yol: string };
  ek?: { ad: string; yol: string };
  /** Sayfada görünmeyen arama sözleri: süzme kutusuna yazılabilecek eş anlamlılar. */
  ara?: string;
  /** Sayfa açılınca yanıtı görünen soru. */
  acik?: boolean;
}

export interface YardimBolumu {
  kimlik: string;
  baslik: string;
  /** Bölüm başlığının altında, sorulardan önce görünen paragraf. */
  giris?: string;
  /** Girişin altında açıkça yazan "uygun değildir" listesi. */
  uymaz?: { baslik: string; maddeler: readonly Madde[] };
  sorular: readonly YardimSorusu[];
}
