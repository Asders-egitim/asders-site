// Ana sayfa. Kaynak: metin/asders-v2.md §1; üstüne tur 2 listesi ve kararları (tur2/metin2-asders.md). Kitle
// "kurs, dershane ve etüt merkezi"dir (okullar için söz verilmez, Ç7). Yazılıma adıyla "Derzaman" denir; genel
// söz gerekince ilk geçişte "bilgisayar programı", sonra "ürün"; tek başına "program" ders programıdır (Ç6).
export const ana = {
  seoBaslik: "Kurs, dershane ve etüt merkezleri için yazılım",
  seoAciklama:
    "ASDers’i bir dershane sahibi ile yazılımcı oğlu kurdu. Kurs, dershane ve etüt merkezleri için bilgisayar programları yapıyoruz. İlk ürünümüz Derzaman.",
  ilkEkran: {
    baslik: "Kurs, dershane ve etüt merkezleri için bilgisayar programları",
    alt: "Biz baba oğuluz: biri dershane sahibi, öbürü yazılımcı. İlk ürünümüz Derzaman: haftalık ders programını dizer.",
    dugme1: "Ürünlere bakın",
    dugme2: "Bize yazın",
  },
  urunler: {
    baslik: "Ürünler",
    giris: "Şimdilik tek ürünümüz var.",
    // Derzaman'ın sitesi açılana kadar (derzamanAcik: false): düğmelerin yerine ürünün durumu, deneme
    // koşulunun gelecek zamanlı hâli (açıkken `guven`, site.config.json) ve soru için iletişim bağlantısı.
    sitesiYok:
      "Derzaman henüz yayımlanmadı; 6.1 sürümü ve sitesi birlikte açılacak. Bilgisayarda çalışır: Windows’a kurulur ya da Chrome, Edge gibi bir tarayıcıda açılır. Telefonda kullanılmaz.",
    sitesiYokGuven:
      "Açıldığında 7 gün deneyebilirsiniz; süre Derzaman’ı ilk açtığınızda başlar, bu sürede her şeyi kullanırsınız, hesap ve kart gerekmez. Sonrası için bir yıllık, ücretli lisans gerekir.",
    sitesiYokSoru: "Derzaman hakkında sorunuz mu var?",
    sitesiYokBag: "Bize yazın",
  },
  // Derzaman kartındaki örnek program kâğıdı. Adlar uydurmadır; renk, paketin kimlik rengi numarasıdır.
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
    // Satır ders saati, sütun gün. Derzaman canlı örneğinin dizilmiş haftasının ilk dört günü ve ilk beş saati
    // (derzaman-site/src/demo; aynı öğretmenler ve renkler). Salı sütununda Matematik yoktur: kural satırı.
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
        cumle: "Bir kurumda çok zaman alan bir iş varsa onun için ürün yapmayı düşünürüz.",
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
          "Ders programı bilgilerinizi bizim görmemiz gerekmez. Derzaman onları sizin bilgisayarınızda tutar.",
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
      "ASDers’i bir dershane sahibi ile yazılımcı oğlu kurdu: Adem Semiz ve Alparslan Semiz.",
      "Dershanede her dönem başında aynı iş masaya gelir: haftalık ders programı. Bir öğretmenin günü değişir, yerleşmiş dersler oynar. İlk ürünümüz Derzaman’ı bu iş için yaptık.",
      "Dershanenin işi okulunkinden ayrıdır: hafta sonu ders vardır, öğretmen başka kurumda da çalışır.",
      "Bize yazarsanız mesajınızı Alparslan Semiz yanıtlar.",
    ],
    ad: "ASDers adı kurucuların baş harflerinden ve “ders” sözünden gelir.",
    imzalar: [
      { ad: "Adem Semiz", gorev: "Dershane sahibi" },
      { ad: "Alparslan Semiz", gorev: "Yazılımcı" },
    ],
    donus: "Derzaman’ın sitesine gidin",
  },
  yaz: {
    baslik: "Bize yazın",
    metin:
      "Bir sorunuz mu var, kurumunuzda çok zaman alan bir iş mi var? Yazın, yanıtlayalım. Derzaman’ın lisansı ya da kullanımı için Derzaman’ın sitesinden yazın.",
    metinSitesiz:
      "Bir sorunuz mu var, kurumunuzda çok zaman alan bir iş mi var? Yazın, yanıtlayalım. Derzaman hakkında da buradan yazabilirsiniz.",
    dugme: "Bize yazın",
    derzaman: "Derzaman’la ilgili yazın",
    derzamanAdresi: "https://derzaman.com/tr/iletisim/",
  },
};
