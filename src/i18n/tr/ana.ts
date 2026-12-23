// Ana sayfa. Kaynak: metin/asders-v2.md §1.
export const ana = {
  seoBaslik: "Kurs, dershane ve okullar için yazılım",
  seoAciklama:
    "ASDers'i bir dershane sahibi ile yazılımcı oğlu kurdu. Kurs, dershane ve okullar için bilgisayar programları yapıyoruz. İlki, ders programını dizen Derzaman.",
  ilkEkran: {
    baslik: "Bir dershaneci ile yazılımcı oğlundan kurs ve dershaneler için bilgisayar programları",
    alt: "Birimiz dershane işletiyor, birimiz yazılım yapıyor. Kurumunuzun masa başı işleri için bilgisayar programları hazırlıyoruz. İlki haftalık ders programını diziyor.",
    dugme1: "Ürünlere bakın",
    dugme2: "Bize yazın",
  },
  urunler: {
    baslik: "Ürünler",
    giris: "Şimdilik tek ürünümüz var.",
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
      fiz: { ad: "Fizik", kisa: "Fiz", hoca: "Murat Hoca", renk: 4 },
      tur: { ad: "Türkçe", kisa: "Tür", hoca: "Elif Hoca", renk: 1 },
      geo: { ad: "Geometri", kisa: "Geo", hoca: "Can Hoca", renk: 7 },
      kim: { ad: "Kimya", kisa: "Kim", hoca: "Zeynep Hoca", renk: 6 },
      biy: { ad: "Biyoloji", kisa: "Biy", hoca: "Deniz Hoca", renk: 2 },
    },
    // Salı sütununda Matematik yoktur: kural satırı bunu söyler.
    satirlar: [
      ["tur", "mat", "fiz", "mat"],
      ["tur", "mat", "fiz", "mat"],
      ["fiz", "geo", "kim", "biy"],
      ["kim", "geo", "tur", "biy"],
      ["biy", "tur", "mat", "kim"],
    ],
    kural: "Ayşe Hoca salı gelmiyor",
    resimAlti: "Derzaman'da dizilmiş bir hafta. Örnek sınıf, adlar uydurmadır.",
  },
  ilkeler: {
    baslik: "Nasıl çalışırız",
    maddeler: [
      {
        baslik: "Gördüğümüz işe araç yaparız",
        cumle:
          "Bir kurumda gerçekten çok zaman alan bir iş görürsek onun için araç yapmaya başlarız.",
      },
      {
        baslik: "Açıkça söyleriz",
        cumle:
          "Araçlarımız bir şeyi yapamıyorsa bunu açıkça yazar, bulabilirse nedenini de söyler. Biz de bir işi yapmıyorsak sitemizde açıkça söyleriz.",
      },
      {
        baslik: "Son söz sizindir",
        cumle: "Araç önerir, siz karar verirsiniz. Sizin yerinize kimseye ileti göndermeyiz.",
      },
      {
        baslik: "Bilginiz sizde kalır",
        cumle:
          "Ders programı bilgilerinizi bize göndermenizi istemeyiz. Aracımız onları sizin bilgisayarınızda tutar.",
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
      "ASDers'i bir baba ile oğlu kurdu. Adem Semiz dershane sahibi, Alparslan Semiz yazılımcı.",
      "Dershanede her dönem başında aynı iş masaya gelir: haftalık ders programı. Bir öğretmenin günü değişir, yerleşmiş dersler oynar. İlk aracımız Derzaman'ı bu iş için yaptık. Birimiz işin nasıl yürüdüğünü biliyor, öbürümüz Derzaman'ı buna göre geliştiriyor.",
      "Dershanenin işi okulunkinden ayrıdır. Hafta sonu ders vardır, öğretmen başka kurumda da çalışır, grup yalnız akşam gelebilir. Araçlarımızı bu düzeni bilerek hazırlıyoruz.",
      "İki kişilik küçük bir ekibiz. Bize yazdığınızda mesajınızı Alparslan Semiz okur ve kendisi yanıtlar.",
    ],
    ad: "ASDers adı kurucuların baş harflerinden ve “ders” sözünden gelir.",
    imzalar: [
      { ad: "Adem Semiz", gorev: "Dershane sahibi" },
      { ad: "Alparslan Semiz", gorev: "Yazılımcı" },
    ],
  },
  yaz: {
    baslik: "Bize yazın",
    metin:
      "Bir sorunuz mu var, kurumunuzda çok zaman alan bir iş mi var? Yazın, yanıtlayalım. Derzaman'ın lisansı ya da kullanımı için Derzaman'ın sitesinden yazın.",
    dugme: "Bize yazın",
    derzaman: "Derzaman'la ilgili yazın",
    derzamanAdresi: "https://derzaman.com/tr/iletisim/",
  },
};
