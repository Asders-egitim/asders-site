// Ana sayfa. Kaynak: metin/asders-v2.md §1.
export const ana = {
  seoBaslik: "Dershane ve kurslar için araçlar",
  seoAciklama:
    "ASDers'i bir dershane sahibi ile yazılımcı oğlu kurdu. Kurs, dershane ve okulların masa başı işi için araç yapıyoruz. İlki ders programı: Derzaman.",
  ilkEkran: {
    baslik: "Dershaneci bir baba ile yazılımcı oğlundan kurslara, dershanelere araçlar",
    alt: "Birimiz dershane işletiyor, birimiz yazılım yapıyor. Kurumunuzun masa başında yapılan işlerine araç hazırlıyoruz. İlk aracımız haftalık ders programını diziyor.",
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
    gunler: ["Salı", "Çarşamba", "Perşembe", "Cuma"],
    dersler: {
      mat: { ad: "Matematik", hoca: "Ayşe Hoca", renk: 8 },
      fiz: { ad: "Fizik", hoca: "Murat Hoca", renk: 4 },
      tur: { ad: "Türkçe", hoca: "Elif Hoca", renk: 1 },
      geo: { ad: "Geometri", hoca: "Can Hoca", renk: 7 },
      kim: { ad: "Kimya", hoca: "Zeynep Hoca", renk: 6 },
      biy: { ad: "Biyoloji", hoca: "Deniz Hoca", renk: 2 },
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
        cumle: "Yeni bir araca, bir kurumda gerçekten zaman alan bir iş gördüğümüzde başlarız.",
      },
      {
        baslik: "Nedenini söyleriz",
        cumle:
          "Araçlarımız bir şeyi yapamıyorsa nedenini cümleyle yazar. Biz de bir işi yapmıyorsak sitemizde açıkça söyleriz.",
      },
      {
        baslik: "Son söz sizindir",
        cumle: "Araç önerir, siz karar verirsiniz. Sizin yerinize kimseye ileti göndermeyiz.",
      },
      {
        baslik: "Bilginiz sizde kalır",
        cumle:
          "Öğretmen ve öğrenci bilgilerinizi bize göndermenizi istemeyiz. Araçlarımız onları sizin bilgisayarınızda tutar.",
      },
      {
        baslik: "Herkes okuyabilsin isteriz",
        cumle:
          "Bilgisayarla arası iyi olmayan biri de anlasın diye sade yazarız. Yazı büyür, hiçbir bilgi yalnız renkle anlatılmaz.",
      },
    ],
  },
  biz: {
    baslik: "Biz kimiz",
    // İki kurucu bu notu henüz onaylamadı; onaysız yayımlanmaz (RISKS.md).
    not: [
      "ASDers'i bir baba ile oğlu kurdu. Adem Semiz dershane sahibi, Alparslan Semiz yazılımcı.",
      "Dershanede her dönem başında aynı iş masaya gelir: haftalık ders programı. Bir öğretmenin günü değişir, yerleşmiş dersler oynar. İlk aracımız Derzaman'ı bu iş için yaptık. Birimiz işin nasıl yürüdüğünü anlatıyor, öbürümüz programı yazıyor.",
      "Dershanenin işi okulunkinden ayrıdır. Hafta sonu ders vardır, öğretmen başka kurumda da çalışır, grup yalnız akşam gelebilir. Araçlarımızı bu düzeni bilerek hazırlıyoruz.",
      "Küçük bir ekibiz, iki kişiyiz. Bize yazdığınızda mesajınızı Alparslan okur ve kendisi yanıtlar.",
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
      "Bir sorunuz mu var, kurumunuzda çok zaman alan bir iş mi var? Yazın, okuyalım. Derzaman lisansı ve kullanımı için Derzaman'ın sitesinden yazarsanız sorunuz doğru yere düşer.",
    dugme: "Bize yazın",
    derzaman: "Derzaman için yazın",
    derzamanAdresi: "https://derzaman.com/tr/iletisim/",
  },
};
