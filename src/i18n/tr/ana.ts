// Ana sayfa (ADR 0020): marka kendini anlatır: açılış, kayan ürünler, ilkeler, Biz kimiz, genel sorular, kapanış. Çizelge'nin
// ayrıntısı kendi sayfasındadır (tr/cizelge/ana.ts). Gelecek ürünlerin yalnız adı yazılır; yeni iddia uydurulmaz.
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
    dugmeTani: "Çizelge’yi keşfedin",
    /** İletişim'e konusu seçili gider. */
    dugmeHaber: "Açılınca haber verin",
    durum: "Hazırlanıyor",
    /** Adından başka bilgi yok: açıklama, tarih ve bağlantı yazılmaz. */
    hazirlanan: ["Akıllı tahta uygulaması", "Soru üretim atölyesi"],
    /** Tahtanın çizimindeki ipucu, yalnız fareyle. */
    cizin: "Tahtaya çizebilirsiniz.",
    serit: {
      karusel: "kayan şerit",
      slayt: "slayt",
      secici: "Ürün seçin",
      sonraki: "Sonraki ürün",
      onceki: "Önceki ürün",
      durdur: "Kaymayı durdur",
      baslat: "Kendiliğinden kaysın",
    },
  },
  /** Uygulamanın gerçek hâli üç cihazda (components/cihaz/Cihazlar.astro); Çizelge sayfası da bunu kullanır. */
  cihazlar: {
    ad: "Çizelge’nin canlı örneği",
    adBugun: "Bugün sayfasının canlı örneği",
    secici: "Cihaz seçin",
    adlar: { ekran: "Bilgisayar", tablet: "Tablet", telefon: "Telefon" },
    dene: "Canlı deneyin",
    aciliyor: "Açılıyor…",
    olmadi: "Şu an açılamadı. Yeniden deneyin.",
    not: "Uygulamadan üç sayfa, örnek bir okulla. Yaptıklarınız kaydedilmez.",
    resim: "Çizelge’nin haftalık program ekranı",
  },
  ilkeler: {
    baslik: "Nelere dikkat ediyoruz",
    liste: [
      { baslik: "Kolay olsun", metin: "Zor iş arkada kalır; siz bir düğmeye basarsınız." },
      { baslik: "Nedenini söylesin", metin: "Bir şey olmuyorsa program nedenini yazar." },
      {
        baslik: "Geri alınabilsin",
        metin: "Beğenmediğiniz adımı geri alırsınız; çekinmeden deneyin.",
      },
    ],
    diz: { ilk: "Dizdir", sonra: "Bir daha dizdir" },
    geri: { tasi: "Dersi taşı", geri: "Geri al" },
    neden: {
      soru: "Ayşe Uçar’ın dersi nereye?",
      yerler: [
        { ad: "Sal 3", sonuc: "Ayşe Uçar salı günü gelmiyor.", olur: false },
        { ad: "Çar 2", sonuc: "Ayşe Uçar o saatte başka sınıfta.", olur: false },
        { ad: "Cum 4", sonuc: "Olur, buraya konabilir.", olur: true },
      ],
      basin: "Bir saate basın.",
    },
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
        soru: "ASDers kimler için yazılım yapıyor?",
        yanit: "Okullar, kurslar, dershaneler ve etüt merkezleri için.",
      },
      {
        soru: "Hangi ürünler var?",
        yanit:
          "İlki, haftalık ders programı dizen Çizelge. Akıllı tahta uygulaması ve soru üretim atölyesi hazırlanıyor.",
      },
      {
        soru: "Çizelge hangi dillerde?",
        yanit: "Türkçe, İngilizce, Almanca, İspanyolca ve Fransızca.",
      },
    ],
  },
  kapanis: {
    haber: "Çizelge açılınca haber verelim.",
    tani: "Çizelge’ye bir göz atın.",
    yazin: "Bize yazın",
  },
};
