// Ana sayfa. Kaynak: metin/asders-v2.md §1; üstüne tur 2 listesi ve kararları (tur2/metin2-asders.md). Marka
// okullar, kurslar ve dershaneler için yazılım yapar; ASDers Çizelge'nin kapsamı daha dardır ve ürün sözünde
// yazar (site.config.json `metin`). İki kapsam karıştırılmaz. Gelecek ürünlerin yalnız adı yazılır. Ürünün adı "ASDers Çizelge"dir: her bölümde ilk geçişte ve "ders programı" sözünün
// olduğu cümlede tam ad, başka yerde "Çizelge". Genel
// söz gerekince ilk geçişte "bilgisayar programı", sonra "ürün"; tek başına "program" ders programıdır (Ç6).
export const ana = {
  seoBaslik: "Okullar, kurslar ve dershaneler için yazılım",
  seoAciklama:
    "ASDers’i bir öğretmen ile yazılımcı oğlu kurdu. Okullar, kurslar ve dershaneler için bilgisayar programları yapıyoruz. İlk ürünümüz ASDers Çizelge.",
  ilkEkran: {
    baslik: "Okullar, kurslar ve dershaneler için eğitim yazılımları",
    alt: "Biz baba oğuluz: biri öğretmen ve idareci, öbürü yazılımcı. İlk ürünümüz ASDers Çizelge: haftalık ders programını dizer.",
    // Ana düğme: ürün yayımlanana kadar Ürünler bölümüne, açılınca doğrudan ürün sayfasına.
    dugme1: "Ürünlere bakın",
    dugmeDene: "ASDers Çizelge’yi deneyin",
    dugme2: "Bize yazın",
  },
  urunler: {
    baslik: "Ürünler",
    giris: "Bugün bir ürünümüz var, ikisi hazırlanıyor.",
    ozellikBag: "Özelliklere bakın",
    // Hazırlanan ürünlerin adından başka bilgi yok: açıklama, tarih ve bağlantı yazılmaz.
    sirada: {
      baslik: "Sırada",
      durum: "hazırlanıyor",
      adlar: ["Akıllı tahta uygulaması", "Soru üretim atölyesi"],
    },
    // Ürün yayımlanana kadar (cizelgeAcik: false): düğmelerin yerine ürünün durumu, deneme
    // koşulunun gelecek zamanlı hâli (açıkken `guven`, site.config.json) ve soru için iletişim bağlantısı.
    kapali:
      "ASDers Çizelge henüz yayımlanmadı; 6.1 sürümüyle birlikte bu sitede açılacak. Bilgisayarda çalışır: Windows’a kurulur ya da Chrome, Edge gibi bir tarayıcıda açılır. Telefonda kullanılmaz.",
    kapaliGuven:
      "Açıldığında 7 gün deneyebilirsiniz; süre kendi bilgilerinizi girdiğiniz ilk gün başlar, bu sürede her şeyi kullanırsınız, hesap ve kart gerekmez. Sonrası için bir yıllık, ücretli lisans gerekir.",
    kapaliSoru: "Çizelge hakkında sorunuz mu var?",
    kapaliBag: "Bize yazın",
  },
  // ASDers Çizelge kartındaki örnek program kâğıdı. Adlar uydurmadır; renk, paketin kimlik rengi numarasıdır.
  ornek: {
    sinif: "Mezun Sayısal A",
    // `kisa`: dar kâğıtta görünen hâl; ekran okuyucu her genişlikte tam adı okur.
    gunler: [
      { ad: "Salı", kisa: "Sal" },
      { ad: "Çarşamba", kisa: "Çar" },
      { ad: "Perşembe", kisa: "Per" },
      { ad: "Cuma", kisa: "Cum" },
    ],
    dersler: {
      mat: { ad: "Matematik", kisa: "Mat", hoca: "Ayşe Hoca", renk: 8 },
      tur: { ad: "Türkçe", kisa: "Tür", hoca: "Hasan Hoca", renk: 6 },
      fiz: { ad: "Fizik", kisa: "Fiz", hoca: "Murat Hoca", renk: 3 },
      kim: { ad: "Kimya", kisa: "Kim", hoca: "Zeynep Hoca", renk: 7 },
      biy: { ad: "Biyoloji", kisa: "Biy", hoca: "Elif Hoca", renk: 11 },
    },
    // Satır ders saati, sütun gün. ASDers Çizelge canlı örneğinin dizilmiş haftasının ilk dört günü ve ilk beş saati
    // (ürün deposundaki src/demo; aynı öğretmenler ve renkler). Salı sütununda Matematik yoktur: kural satırı.
    satirlar: [
      ["tur", "mat", "mat", "mat"],
      ["tur", "mat", "mat", "mat"],
      ["fiz", "tur", "fiz", "fiz"],
      ["fiz", "tur", "fiz", "kim"],
      ["kim", "biy", "biy", "kim"],
    ],
    kural: "Ayşe Hoca salı gelmiyor",
    resimAlti: "Örnek bir haftadan dört gün, ilk beş saat. Sınıf ve adlar uydurmadır.",
  },
  ilkeler: {
    baslik: "Nasıl çalışırız",
    maddeler: [
      {
        baslik: "Yeni ürünü gerçek bir ihtiyaç için yaparız",
        cumle: "Bir eğitim kurumunda çok zaman alan bir iş varsa onun için ürün yapmayı düşünürüz.",
      },
      {
        baslik: "Açıkça söyleriz",
        cumle: "Bir şeyi yapamıyorsak bunu açıkça yazarız.",
      },
      {
        baslik: "Son söz sizindir",
        cumle: "Ürünümüz önerir, siz karar verirsiniz. Sizin yerinize kimseye mesaj göndermeyiz.",
      },
      {
        baslik: "Bilgileriniz sizde kalır",
        cumle:
          "Ders programı bilgilerinizi bizim görmemiz gerekmez. ASDers Çizelge onları sizin bilgisayarınızda tutar.",
      },
      {
        baslik: "Herkes okuyabilsin isteriz",
        cumle:
          "Herkes ilk okuyuşta anlasın diye sade yazarız. Yazıyı büyütebilirsiniz; bilgiyi yalnız renkle anlatmamaya çalışırız.",
      },
    ],
  },
  biz: {
    baslik: "Biz kimiz",
    // İki kurucu bu notu henüz onaylamadı; onaysız yayımlanmaz (RISKS.md).
    not: [
      "ASDers’i bir öğretmen ile yazılımcı oğlu kurdu: Adem Semiz ve Alparslan Semiz.",
      "Dershanede her dönem başında aynı iş masaya gelir: haftalık ders programı. Bir öğretmenin günü değişir, yerleşmiş dersler oynar. İlk ürünümüz ASDers Çizelge’yi bu iş için yaptık.",
      "Bize yazarsanız mesajınızı Alparslan Semiz yanıtlar.",
    ],
    ad: "ASDers adı kurucuların baş harflerinden ve “ders” sözünden gelir.",
    imzalar: [
      { ad: "Adem Semiz", gorev: "Öğretmen ve idareci" },
      { ad: "Alparslan Semiz", gorev: "Yazılımcı" },
    ],
  },
  yaz: {
    baslik: "Bize yazın",
    metin:
      "Bir sorunuz mu var, kurumunuzda çok zaman alan bir iş mi var? Yazın, yanıtlayalım. ASDers Çizelge hakkında da buradan yazabilirsiniz.",
    dugme: "Bize yazın",
  },
};
