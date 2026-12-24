// Ana sayfa (ADR 0016): marka kendini tanıtır, ürünler yana kayar, Biz kimiz, iletişim satırı. Sözcük bütçesi
// çerçevelerin dışında 170, ilk ekranda 25'tir (e2e/ortak/sozcuk.spec.ts). Gelecek ürünlerin yalnız adı yazılır.
// Ürünün adı "ASDers Çizelge"dir; başka yerde "Çizelge".
import { cizelge } from "../../lib/site";

export const ana = {
  seoBaslik: "Okullar, kurslar ve dershaneler için yazılım",
  seoAciklama:
    "ASDers okullara, kurslara ve dershanelere yazılım yapar. İlk ürünü ASDers Çizelge haftalık ders programını dizer; örneğini sayfada deneyebilirsiniz.",
  /** Markanın tek tanıtım cümlesi; ana sayfada bir kez yazar. */
  tanitim: "ASDers okullara, kurslara ve dershanelere yazılım yapar.",
  urunler: {
    baslik: "Ürünler",
    /** Ürünün ne olduğu; kartın başında adıyla. */
    tanim: cizelge.tanim,
    /** Ürün yayımlanana kadar, eylemin yanında; sayfada bir kez. */
    kapali: "Henüz yayında değil.",
    dugmeTani: "Çizelge’yi tanıyın",
    // İletişim'e konusu seçili gider. Liste ya da söz yok.
    dugmeHaber: "Açılınca haber verin",
    sirada: "Sırada",
    durum: "Hazırlanıyor",
    // Adından başka bilgi yok: açıklama, tarih ve bağlantı yazılmaz.
    hazirlanan: ["Akıllı tahta uygulaması", "Soru üretim atölyesi"],
    /** Şeridin ekran okuyucudaki sözleri. */
    serit: {
      karusel: "kayan şerit",
      slayt: "slayt",
      secici: "Ürün seçin",
      yol: "Yana kaydırılan ürünler",
    },
  },
  biz: {
    baslik: "Biz kimiz",
    // İki kurucu adlarını ve görevlerini henüz onaylamadı; onaysız yayımlanmaz (RISKS.md).
    cumle: "Baba oğuluz.",
    kurucular: [
      { ad: "Adem Semiz", gorev: "Öğretmen ve idareci" },
      { ad: "Alparslan Semiz", gorev: "Yazılımcı" },
    ],
  },
  iletisim: { soru: "Sorunuz mu var?", bag: "Bize yazın" },
};
