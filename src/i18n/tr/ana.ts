// Ana sayfa (ADR 0019): açılış, kayan ürünler, üç adım, Biz kimiz, sorular, kapanış. Gelecek ürünlerin yalnız adı
// yazılır. Ürünün yaptığı işler ürün sayfalarındaki ve Yardım'daki cümlelerin kısasıdır; yenisi uydurulmaz.
export const ana = {
  seoBaslik: "Okullar, kurslar ve dershaneler için yazılım",
  seoAciklama:
    "ASDers okullara, kurslara ve dershanelere yazılım yapar. İlk ürünü ASDers Çizelge haftalık ders programını dizer; örneğini sayfada deneyebilirsiniz.",
  acilis: {
    /** Başlık iki parçadır: ikincisi vurgu rengiyle yazılır. */
    baslik: ["Okullar için", "yazılım yapıyoruz."],
    metin:
      "ASDers; okulların, kursların ve dershanelerin işini kolaylaştıran programlar geliştirir.",
    urunler: "Ürünleri görün",
  },
  urunler: {
    baslik: "Ürünler",
    /** Şeridin düğmeleri: telefonda yan yana sığan kısa adlar. */
    kisa: ["Akıllı tahta", "Soru atölyesi"],
    soz: "Ders programını Çizelge dizsin.",
    metin: "Hafta kurallarınıza göre dizilir; isterseniz elle değiştirirsiniz.",
    /** Ürün yayımlanana kadar, eylemin yanında; sayfada bir kez. */
    kapali: "Henüz yayında değil.",
    dugmeTani: "Çizelge’yi tanıyın",
    // İletişim'e konusu seçili gider. Liste ya da söz yok.
    dugmeHaber: "Açılınca haber verin",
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
    oklar: { sonraki: "Sonraki ürün", onceki: "Önceki ürün" },
  },
  adimlar: {
    baslik: "Üç adımda program",
    liste: [
      { baslik: "Yazın", metin: "Öğretmen, sınıf ve derslerinizi girin ya da Excel’den alın." },
      { baslik: "Dizdirin", metin: "Tek düğmeye basın; hafta, kurallarınıza göre dizilsin." },
      { baslik: "Gönderin", metin: "Yazdırın ya da öğretmene PDF’sini gönderin." },
    ],
  },
  biz: {
    baslik: "Biz kimiz",
    /** Kurucuların yakınlığı sayfada yalnız burada yazar. */
    soz: "Bir öğretmen ile yazılımcı oğlu kurdu.",
    // İki kurucu adlarını ve görevlerini henüz onaylamadı; onaysız yayımlanmaz (RISKS.md).
    kurucular: [
      { ad: "Adem Semiz", gorev: "Öğretmen ve idareci" },
      { ad: "Alparslan Semiz", gorev: "Yazılımcı" },
    ],
  },
  sorular: {
    baslik: "Sık sorulanlar",
    /** Ürün yayımlanınca kalkar. */
    neZaman: {
      soru: "Çizelge ne zaman çıkacak?",
      yanit: "Tarihi henüz belli değil. Haber isterseniz açılınca size yazarız.",
    },
    liste: [
      {
        soru: "Çizelge kimler için?",
        yanit: "Okullar, kurslar, dershaneler ve etüt merkezleri için.",
      },
      {
        soru: "Bütün dersler kendiliğinden dizilir mi?",
        yanit:
          "Çoğunlukla evet, ama buna söz veremeyiz. Çok sıkışık haftada dizilmeyen ders kalırsa Çizelge kaç saat kaldığını yazar.",
      },
      {
        soru: "Dizilen programı elle değiştirebilir miyim?",
        yanit: "Evet. Dersi başka saate sürüklersiniz; uygun saatler işaretlenir.",
      },
    ],
  },
  kapanis: {
    haber: "Çizelge açılınca haber verelim.",
    tani: "Çizelge’ye bir göz atın.",
    yazin: "Bize yazın",
  },
};
