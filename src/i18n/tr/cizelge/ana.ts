// Ürün ana sayfası: uygulamanın gerçek ekranı ve dört kısa bölüm (ADR 0015). Sözcük bütçesi çerçevelerin dışında 260'tır
// (e2e/ortak/sozcuk.spec.ts); uzun anlatım Özellikler, Yardım ve Lisans'tadır. Görsellerin sözleri gorseller.ts dosyasındadır.
// Sekme başlığı ve açıklaması kısadır: SEO kapısı 60 ve 160 harfle sınırlar.
import type { GorselAdi } from "./gorseller";
import { yapmazKisa } from "./yapmaz";

/** Uygulamanın bir görüntüsü ve yanındaki sözler. */
type Goruntulu<Soz extends string> = { ad: GorselAdi } & Record<Soz, string>;

export const ana = {
  seoBaslik: "Dershane ve kurs ders programı hazırlama",
  seoAciklama:
    "ASDers Çizelge; kurs, dershane ve etüt merkezinin ders programını dizer. Bir öğretmeni aynı saatte iki sınıfa koymaz. 7 gün deneyin, hesap gerekmez.",
  ilkEkran: {
    baslik: "Kurs, dershane ve okul programını Çizelge dizsin.",
    /** Başlığın altındaki tek satır: deneme ve ücret baştan görünür. */
    deneme: "7 gün deneyin; sonrası ücretli lisans.",
    /** "Büyüt" bağlantısının ve penceresinin adı (ikinci adımın görüntüsü aynı haftadır). */
    gorselAdi: "Program ekranı görseli",
  },
  adimlar: {
    baslik: "Üç adımda program",
    liste: [
      {
        ad: "sihirbaz-ogretmen",
        baslik: "Yazın",
        metin: "Öğretmen, sınıf ve derslerinizi girin ya da Excel’den alın.",
      },
      {
        ad: "hafta",
        baslik: "Dizdirin",
        metin:
          "“Programı diz” düğmesine basın; hafta kurallarınıza göre dizilsin. Hiçbir öğretmen aynı saatte iki sınıfa yazılmaz.",
      },
      {
        ad: "kagit-telefon",
        baslik: "Gönderin",
        metin: "Yazdırın ya da öğretmene PDF’sini gönderin.",
      },
    ] as Goruntulu<"baslik" | "metin">[],
  },
  gelmedi: {
    baslik: "Öğretmen gelmediyse",
    cumleler: [
      "“Bugün” sekmesinde adına basın; boş kalan her derse o saatte boş olan öğretmenler önerilir.",
      "Siz seçersiniz, haftalık program değişmez.",
    ],
    hepsi: "Bütün özellikler",
  },
  kagit: {
    baslik: "Herkese kendi kâğıdı",
    metin: "Üçü de aynı haftadan çıkar.",
    ciktilar: [
      { ad: "carsaf", baslik: "Pano" },
      { ad: "kagit-sinif", baslik: "Sınıf" },
      { ad: "kagit-ogretmen", baslik: "Öğretmen" },
    ] as Goruntulu<"baslik">[],
  },
  sorular: {
    baslik: "Sorular",
    /** Yardım'daki dört sorunun kimliği; metin oradan okunur. */
    sirayla: ["ogretmen-degisti", "hepsi-yerlesir-mi", "deneme", "fiyat"],
    hepsi: "Bütün sorular",
    yapmaz: yapmazKisa,
    uyar: "Size uyar mı?",
    obur: "Çizelge’nin öbür sayfaları",
  },
};
