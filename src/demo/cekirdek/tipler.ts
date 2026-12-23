// Canlı dizmenin düz verisi. Günler ve saatler 0'dan başlayan sıra numaralarıdır; adları arayüz verir.

export interface Yer {
  readonly gun: number;
  readonly saat: number;
}

/** Bir ders saati: ızgarada bir göz kaplar. */
export interface Ders {
  readonly id: string;
  readonly ad: string;
  readonly ogretmen: string;
  /** Kimlik rengi (1..12). */
  readonly renk: number;
  /** Yerleşmediyse null. */
  readonly yer: Yer | null;
}

interface OgretmenGunu {
  readonly ogretmen: string;
  readonly gun: number;
}

interface Kurallar {
  readonly gelmez: readonly OgretmenGunu[];
  /** Öğretmenin başka bir kursta olduğu günler. */
  readonly baskaKurs: readonly OgretmenGunu[];
  /** Aynı dersten bir günde en çok saat. */
  readonly gunlukSinir: number;
}

export interface Durum {
  readonly gunSayisi: number;
  readonly saatSayisi: number;
  /** Dizerken her günün kaç saati doldurulur. Kural değildir: elle daha alta taşınabilir. */
  readonly dizimSaati: readonly number[];
  readonly kurallar: Kurallar;
  readonly dersler: readonly Ders[];
}

/** Bir dersin bir güne konmasını engelleyen kural. */
export type Engel =
  | { readonly tur: "gelmiyor"; readonly ogretmen: string; readonly gun: number }
  | { readonly tur: "baskaKurs"; readonly ogretmen: string; readonly gun: number }
  | { readonly tur: "gunluk"; readonly ad: string; readonly sinir: number };

export type Neden = Engel | { readonly tur: "uygun" } | { readonly tur: "dolu" };
