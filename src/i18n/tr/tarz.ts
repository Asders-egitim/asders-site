// Tarz sayfası. İlkeler metin/asders.md §6'dan; parça başlıkları ve örnek sözler @asders/tarz'ın
// docs/TASARIM-DILI.md ve ornek/asders.html dosyalarından.
export const tarz = {
  seoBaslik: "ASDers tarzı: masa ve kâğıt",
  seoAciklama:
    "ASDers araçlarının ve sitelerinin ortak görünüşü: üç düzlem, renkler, yazı, hareket, simetri, söz ve az gören kullanıcı için ölçüler.",
  baslik: "Masa ve kâğıt",
  giris:
    "Program hazırlayan kişinin önünde bir masa, masanın üstünde kâğıtlar durur. Araçlarımızı ve sitelerimizi bu düzene göre çiziyoruz. Birini kullanan, öbüründe düğmenin yerini yeniden aramasın istiyoruz. Bu sayfada uyduğumuz yedi ilke ve kullandığımız parçalar var.",
  gezinti: "Bu sayfada",
  ilkeler: {
    baslik: "Yedi ilke",
    maddeler: [
      {
        baslik: "Üç düzlem: masa, araç, kâğıt",
        metin:
          "Zemin masadır, düğmeler ve şeritler araçtır, okuduğunuz her şey beyaz bir kâğıdın üstündedir. Bir sayfaya bakınca nerede okuyacağınızı, nereye basacağınızı ayırırsınız.",
      },
      {
        baslik: "Renk kimliktir",
        metin:
          "Her ürünün bir ana rengi vardır, Derzaman'ınki çivit mavisidir. Yeşil, sarı ve kırmızıyı süs için kullanmayız: yeşil olur, sarı dikkat, kırmızı olmaz demektir.",
      },
      {
        baslik: "İki ses",
        metin:
          "Düğmeler, tablolar ve metinler IBM Plex Sans ile yazılır. Sitedeki başlıklarda ve mektuplarda aynı ailenin tırnaklı yazısı IBM Plex Serif konuşur.",
      },
      {
        baslik: "Tek hareket",
        metin:
          "Bir sayfada kendiliğinden kıpırdayan en çok bir şey olur, gerisi siz dokununca hareket eder. Bilgisayarınızda hareketi azalttıysanız o da durur.",
      },
      {
        baslik: "Simetri",
        metin:
          "İçerik ortadaki tek eksene dizilir, yan yana duran kutular eşit genişliktedir. Göz bir sonraki satırı aynı yerde bulur.",
      },
      {
        baslik: "Söz",
        metin:
          "“Siz” deriz, düğmeye yapacağı işin adını yazarız. İddia yerine ölçü koyarız: “433 ders saati, 3 saniyeden kısa” gibi.",
        dipnot: "25 öğretmenli örnek okul, kendi bilgisayarımızda üç deneme.",
      },
      {
        baslik: "Az gören için ölçü",
        metin:
          "Sitelerimizde metin en az 18 piksel, yazı ile zemin arasındaki karşıtlık en az 7'ye 1'dir. Simge tek başına durmaz, yanında adı yazar.",
      },
    ],
  },
  bolum: {
    duzlemler: "Üç düzlem",
    renkler: "Renkler",
    kimlik: "Kimlik renkleri",
    yazi: "Yazı: iki ses",
    dugmeler: "Düğmeler",
    kagit: "Kâğıt türleri",
    rozet: "Rozet ve not",
    adimlar: "Adımlar",
    form: "Form alanları",
    tablo: "Tablo",
    urunBasina: "Ürün başına ne değişir, ne sabit kalır",
    ayrilmis: "Ayrılmış vurgu adayları",
    ustMarka: "Üst marka",
    kacinilacaklar: "Kaçınılacaklar",
  },
  duzlem: [
    { ad: "Masa", metin: "Zemin. Yalnız ilk ekranda ve kapanışta görünür." },
    { ad: "Araç", metin: "Üst bilgi, şeritler ve alt bilgi bu zeminde durur." },
    { ad: "Kâğıt", metin: "Okunan her şey burada durur." },
  ],
  yazi: {
    ornek: "Çağrı Işık’ın İngilizce dersi 09.40’ta. ğ ş ı İ ö ü ç 0123456789",
    anlati: "Anlatı sesi",
    arac: "Araç sesi",
  },
  ornek: {
    birincil: "Dersleri yerleştir",
    ikincil: "Listeyi yazdır",
    buyuk: "Büyük düğme",
    kapali: "Kapalı",
    kagitlar: ["Düz kâğıt", "Yüksek", "Geniş", "Gömülü"],
    rozetler: ["24 ders", "Yerleşti", "Salı gelemiyor", "Çakışma var"],
    notlar: {
      bilgi: ["Bilgi:", "program bu bilgisayarda saklanır."],
      olur: ["Tamam:", "bütün dersler yerleşti."],
      uyari: ["Dikkat:", "dosyaya kaydetmeyi unutmayın."],
    },
    adimlar: [
      { baslik: "Bilgileri girin", metin: "Öğretmenleri, sınıfları ve ders saatlerini yazın." },
      { baslik: "Dizin", metin: "Tek düğmeyle bütün hafta yerleşir." },
      { baslik: "Yazdırın", metin: "Sınıfa ve öğretmene ayrı kâğıt çıkar." },
    ],
    form: {
      ad: "Adınız",
      adIpucu: "Örnek: İlknur Şahin",
      adYardim: "Size böyle sesleneceğiz.",
      eposta: "E-posta adresiniz",
      epostaYarim: "ilknur@",
      epostaHata: "Adres yarım kalmış. @ işaretinden sonrasını yazın.",
      kurum: "Kurum türü",
      kurumlar: ["Dershane", "Okul"],
    },
    tablo: {
      basliklar: ["Öğretmen", "Ders", "Saat"],
      satirlar: [
        ["Ayşe Yıldız", "Matematik", "24"],
        ["Murat Çelik", "Fizik", "18"],
        ["Yeliz Güneş", "Kimya", "16"],
      ],
    },
    kimlik: "kimlik",
    renkAdi: "Belirteç",
    renkDegeri: "Değer",
  },
};
