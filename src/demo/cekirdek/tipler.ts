// Canlı dizmenin düz verisi. Günler ve saatler 0'dan başlayan sıra numaralarıdır; adları arayüz verir.

/** Bir dersin yeri: gün ve ilk saati. */
export interface Yer {
  readonly gun: number;
  readonly saat: number;
}

export interface Ogretmen {
  /** Uygulamadaki kısa ad; örnekte kimliktir. */
  readonly kod: string;
  readonly ad: string;
  readonly soyad: string;
  readonly brans: string;
  /** Kimlik rengi (1..12): kartın rengi öğretmenindir. */
  readonly renk: number;
}

export interface Sinif {
  readonly id: string;
  readonly ad: string;
  readonly renk: number;
  /** Sınıfın dersliği: öğretmenin PDF'inde yazar. */
  readonly derslik: string;
}

/** İki saatlik ders (blok): ızgarada tek kart. */
export interface Ders {
  readonly id: string;
  readonly sinif: Sinif;
  readonly ogretmen: Ogretmen;
  /** Dizilmediyse null. */
  readonly yer: Yer | null;
  /** Elle konan ya da "Yerine sabitle" denen ders: sabitleme kaldırılmadan yerinden oynamaz. */
  readonly sabit: boolean;
}

export interface Durum {
  readonly gunSayisi: number;
  readonly siniflar: readonly Sinif[];
  /** Öğretmenlerin gelmediği günler. */
  readonly kapali: readonly { readonly ogretmen: string; readonly gun: number }[];
  /** Bir sınıf aynı dersten bir günde en çok kaç saat görür. */
  readonly gunlukSinir: number;
  readonly dersler: readonly Ders[];
}

/** Bir dersin bir yere konmasını engelleyen şey. */
export type Engel =
  /** İki saatlik ders uzun teneffüsü bölüyor. */
  | { readonly tur: "ara"; readonly gun: number }
  /** Yer değiştirirken sınıfın o saati öbür derse kalıyor ya da ders iki dersin üstüne biniyor. */
  | { readonly tur: "dolu"; readonly ders: Ders; readonly yer: Yer }
  /** O saatteki ders sabitlenmiş. */
  | { readonly tur: "sabit"; readonly ders: Ders; readonly yer: Yer }
  | { readonly tur: "kapali"; readonly ogretmen: Ogretmen; readonly yer: Yer }
  | {
      readonly tur: "mesgul";
      readonly ogretmen: Ogretmen;
      readonly yer: Yer;
      readonly sinif: Sinif;
    }
  | {
      readonly tur: "gunluk";
      readonly ders: Ders;
      readonly gun: number;
      readonly sinir: number;
      /** Konsaydı o gün kaç saat olurdu. */
      readonly olan: number;
    };
