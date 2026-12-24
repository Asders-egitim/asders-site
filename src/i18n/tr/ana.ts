// Ana sayfa: sahne ve tek bant. Sözcük bütçesi çerçevelerin dışında 170, ilk ekranda 25'tir (e2e/ortak/sozcuk.spec.ts).
// Marka okullar, kurslar ve dershaneler için yazılım yapar. Gelecek ürünlerin yalnız adı yazılır. Ürünün adı "ASDers
// Çizelge"dir: "ders programı" sözünün olduğu cümlede tam ad, başka yerde "Çizelge".
export const ana = {
  seoBaslik: "Okullar, kurslar ve dershaneler için yazılım",
  seoAciklama:
    "ASDers’i bir öğretmen ve idareci ile yazılımcı oğlu kurdu. Okul, kurs ve dershaneler için yazılım yapıyoruz. İlk ürünümüz ASDers Çizelge.",
  ilkEkran: {
    baslik: "Haftalık ders programınızı ASDers Çizelge dizsin.",
    alt: "Kurslar, dershaneler ve okullar için.",
    dugmeTani: "Çizelge’yi tanıyın",
    dugmeYaz: "Bize yazın",
  },
  urunler: {
    baslik: "Ürünler",
    ozellikler: "Özelliklere bakın",
    // Kapalıyken İletişim'e konusu seçili gider. Liste ya da söz yok.
    haber: "Açılınca haber isterseniz yazın",
    durum: "Hazırlanıyor.",
    // Adından başka bilgi yok: açıklama, tarih ve bağlantı yazılmaz.
    hazirlanan: ["Akıllı tahta uygulaması", "Soru üretim atölyesi"],
  },
  biz: {
    baslik: "Biz kimiz",
    // İki kurucu bu sözleri henüz onaylamadı; onaysız yayımlanmaz (RISKS.md).
    cumleler: [
      "Baba oğuluz: Adem Semiz öğretmen ve idareci, Alparslan Semiz yazılımcı.",
      "Kurslarda, dershanelerde ve okullarda çok zaman alan işler için yazılım yapıyoruz.",
    ],
    kurucular: ["Adem Semiz", "Alparslan Semiz"],
  },
};
