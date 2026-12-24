// Ana sayfa. Kaynak: metin/asders-v2.md §1; üstüne tur 2 listesi ve kararları (tur2/metin2-asders.md). Marka
// okullar, kurslar ve dershaneler için yazılım yapar; ASDers Çizelge'nin kapsamı daha dardır ve ürün sözünde
// yazar (site.config.json `metin`). İki kapsam karıştırılmaz. Gelecek ürünlerin yalnız adı yazılır. Ürünün adı "ASDers Çizelge"dir: her bölümde ilk geçişte ve "ders programı" sözünün
// olduğu cümlede tam ad, başka yerde "Çizelge". Genel
// söz gerekince ilk geçişte "bilgisayar programı", sonra "ürün"; tek başına "program" ders programıdır (Ç6).
export const ana = {
  seoBaslik: "Okullar, kurslar ve dershaneler için yazılım",
  seoAciklama:
    "ASDers’i bir öğretmen ve idareci ile yazılımcı oğlu kurdu. Okul, kurs ve dershaneler için yazılım yapıyoruz. İlk ürünümüz ASDers Çizelge.",
  ilkEkran: {
    baslik: "Okullar, kurslar ve dershaneler için eğitim yazılımları",
    alt: "İlk ürünümüz ASDers Çizelge, kursların ve dershanelerin haftalık ders programını dizer; hesap açmadan örnek bir haftada deneyebilirsiniz. Akıllı tahta uygulaması ve soru üretim atölyesi hazırlanıyor.",
    altKapali:
      "İlk ürünümüz ASDers Çizelge, kursların ve dershanelerin haftalık ders programını dizer. Akıllı tahta uygulaması ve soru üretim atölyesi hazırlanıyor.",
    // Düğmelerin altındaki tek satır; ayrıntısı "Biz kimiz"dedir.
    kim: "Bir öğretmen ve idareci ile yazılımcı oğlu yapıyor.",
    // Açıkken ana düğme canlı örneğe gider; kapalıyken asıl iş yazmaktır.
    dugmeDene: "Örnek haftayı deneyin",
    dugmeYaz: "Bize yazın",
    dugmeUrunler: "Ürünlere bakın",
    // Kapalıyken ilk ekranda ve ürün kartında: İletişim'e konusu seçili gider. Liste ya da söz yok.
    haber: "Açılınca haber isterseniz yazın",
  },
  // İlk ekrandaki iki aygıtın (ekran ve telefon) altındaki söz (ürün açıkken).
  gorsel: "Uygulamanın gerçek ekranı ve öğretmenin telefonundaki PDF. Adlar örnektir.",
  urunler: {
    baslik: "Ürünler",
    giris: "Bugün bir ürünümüz var, ikisi hazırlanıyor.",
    girisKapali: "Üç yazılım hazırlıyoruz; ilki ASDers Çizelge.",
    ozellikBag: "Özelliklere bakın",
    // Hazırlanan ürünlerin adından başka bilgi yok: açıklama, tarih ve bağlantı yazılmaz.
    sirada: {
      baslik: "Hazırlanan iki yazılım",
      durum: "hazırlanıyor",
      adlar: ["Akıllı tahta uygulaması", "Soru üretim atölyesi"],
      not: "Ayrıntı ve tarih henüz vermiyoruz.",
      yaz: "Bu konularda bir ihtiyacınız varsa yazın.",
    },
    // Ürün yayımlanana kadar (cizelgeAcik: false): düğmelerin yerine ürünün durumu, deneme
    // koşulunun gelecek zamanlı hâli (açıkken `guven`, site.config.json) ve soru için iletişim bağlantısı.
    kapali:
      "ASDers Çizelge henüz yayında değil. Bilgisayarda çalışır: Windows’a kurulur ya da Chrome, Edge gibi bir tarayıcıda açılır. Telefonda kullanılmaz.",
    kapaliGuven:
      "Açıldığında 7 gün deneyebilirsiniz; süre kendi bilgilerinizi girdiğiniz ilk gün başlar, bu sürede her şeyi kullanırsınız, hesap ve kart gerekmez. Sonrası için bir yıllık, ücretli lisans gerekir.",
  },
  // Kapalı hâlde ilk ekranda duran örnek program kâğıdı. Adlar örnektir; renk, paketin kimlik rengi numarasıdır.
  ornek: {
    sinif: "Mezun Sayısal A",
    // `kisa`: dar kâğıtta görünen hâl; ekran okuyucu her genişlikte tam adı okur.
    gunler: [
      { ad: "Salı", kisa: "Sal" },
      { ad: "Çarşamba", kisa: "Çar" },
      { ad: "Perşembe", kisa: "Per" },
      { ad: "Cuma", kisa: "Cum" },
    ],
    // Kutuda uygulamadaki gibi öğretmenin soyadı ve dersin kısaltması; açılımı altta yazar.
    dersler: {
      mat: { ad: "Matematik", kisa: "Mat", soyad: "Uçar", ogretmen: "Ayşe Uçar", renk: 1 },
      tur: { ad: "Türkçe", kisa: "Trk", soyad: "Kaya", ogretmen: "Hasan Kaya", renk: 2 },
      geo: { ad: "Geometri", kisa: "Geo", soyad: "Acar", ogretmen: "Kemal Acar", renk: 4 },
      fiz: { ad: "Fizik", kisa: "Fzk", soyad: "Ünal", ogretmen: "Murat Ünal", renk: 3 },
      kim: { ad: "Kimya", kisa: "Kim", soyad: "Koç", ogretmen: "Zeynep Koç", renk: 5 },
      biy: { ad: "Biyoloji", kisa: "Biy", soyad: "Avcı", ogretmen: "Elif Avcı", renk: 6 },
    },
    // Satır ders saati, sütun gün. ASDers Çizelge canlı örneğinin dizilmiş haftasının ilk dört günü ve ilk dört saati
    // (ürün deposundaki src/demo; aynı öğretmenler ve renkler). Salı sütununda Matematik yoktur: kural satırı.
    satirlar: [
      ["biy", "mat", "kim", "mat"],
      ["biy", "mat", "kim", "mat"],
      ["tur", "fiz", "geo", "kim"],
      ["tur", "fiz", "geo", "kim"],
    ],
    kural: "Ayşe Uçar salı gelmiyor",
    resimAlti: "Örnek bir haftalık program: dört gün, ilk dört saat. Sınıf ve adlar örnektir.",
  },
  ilkeler: {
    baslik: "Nasıl çalışırız",
    maddeler: [
      {
        baslik: "Bilgileriniz sizde kalır",
        cumle: "ASDers Çizelge ders programınızı bilgisayarınızda tutar; biz görmeyiz.",
      },
      {
        baslik: "Son söz sizindir",
        cumle: "Ürünümüz önerir, siz değiştirirsiniz. Sizin yerinize kimseye mesaj göndermeyiz.",
      },
      {
        baslik: "Yapamadığımızı yazarız",
        cumle: "Denemeden önce neyin eksik olduğunu bilirsiniz.",
        // Yalnız ürün açıkken: ürün sayfasındaki liste.
        baglanti: { ad: "ASDers Çizelge neyi yapmaz", yol: "cizelge/#neyi-yapmaz" },
      },
      {
        baslik: "Herkes okuyabilsin isteriz",
        cumle:
          "Sade yazarız. Yazıyı büyütebilirsiniz; bilgiyi yalnız renkle anlatmamaya çalışırız.",
      },
    ],
  },
  biz: {
    baslik: "Biz kimiz",
    // İki kurucu bu notu henüz onaylamadı; onaysız yayımlanmaz (RISKS.md).
    not: [
      "Biz baba oğuluz: biri öğretmen ve idareci, öbürü yazılımcı.",
      "Kurslarda, dershanelerde, okullarda her dönem başında aynı iş masaya gelir: haftalık ders programı. Bir öğretmenin günü değişir, yerleşmiş dersler oynar. İlk ürünümüz ASDers Çizelge’yi bu iş için yaptık.",
      "Bize yazarsanız mesajınızı Alparslan Semiz yanıtlar.",
    ],
    // Yalnız ürün açıkken: rehber sayfaları o zaman vardır.
    rehber: "Rehber yazılarımızı okuyun",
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
    // Yan kartlar: başka yollar ve yazdıklarınızın nereye gittiği.
    eposta: "E-posta",
    formSozu:
      "Formla yazmak isterseniz İletişim sayfasında ad, kurum ve e-posta ya da telefon sorulur.",
    nereyeBaslik: "Yazdıklarınız nereye gider?",
    nereye: "Mesajınız e-posta kutumuza gelir. Sitede ayrıca bir kopyası tutulmaz.",
    nereyeBag: "Gizlilik sayfasını okuyun",
  },
};
