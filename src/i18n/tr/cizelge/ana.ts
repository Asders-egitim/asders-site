// Ana sayfa. Metin sitenin metin belgesinden (ikinci sürüm, bölüm 1) gelir; ikinci denetim turunda
// kısaltıldı ve düzeltildi. Görsellerin sözleri gorseller.ts dosyasındadır.
// Sekme başlığı ve açıklaması belgeden kısadır: SEO kapısı 60 ve 160 harfle sınırlar.
import { basimOlcusu, gelecekEki } from "./surum-sozu";
import { uygunDegil, yapmaz } from "./yapmaz";

export const ana = {
  seoBaslik: "Dershane ve kurs ders programı hazırlama",
  seoAciklama:
    "ASDers Çizelge; kurs, dershane ve etüt merkezinin ders programını dizer. Bir öğretmeni aynı saatte iki sınıfa koymaz. 7 gün deneyin, hesap gerekmez.",
  ilkEkran: {
    baslik: "Kursunuzun, dershanenizin ders programını ASDers Çizelge dizsin",
    alt: "Öğretmenleri, dersleri ve kimin ne zaman gelemediğini yazın. Çizelge dersleri haftaya yerleştirir, bir öğretmeni aynı saatte iki sınıfa koymaz.",
    acilir: "Kurmadan, Chrome gibi bir tarayıcıda açılır.",
    kurulanBekliyor: "Bilgisayara kurulan sürüm {surum} ile gelecek.",
    guven:
      "7 günlük deneme, kendi bilgilerinizi girdiğiniz ilk gün başlar; bu sürede her şeyi kullanırsınız, hesap ve kart gerekmez. Sonrası için bir yıllık, ücretli lisans gerekir.",
    ilkKez: "İlk kez mi? Adım adım başlayın",
    kimeUyar: "Kimlere uyar, kimlere uymaz?",
    mac: "Mac’te tarayıcıdan kullanılır.",
    macBaglanti: "Mac için bilgi",
    telefon:
      "Çizelge bilgisayar ekranı için yapıldı. Bağlantıyı kendinize gönderin, bilgisayarınızda açın.",
    telefonOrnek: "Aşağıda bir örnek hafta var; dokunup deneyin.",
  },
  ornekSonra: {
    baslik: "Şimdi kendi sınıflarınızla deneyin",
    metin:
      "Bilgisayarda bilgilerinizi girin ya da önce hazır örnek okula bakın; örneğe bakmak denemeyi başlatmaz. Öğretmenlerin gelebildiği gün ve saatleri önceden toplayın.",
  },
  adimlar: {
    baslik: "Çizelge’de 3 adım",
    liste: [
      {
        baslik: "Listenizi yazın",
        metin:
          "Günleri, ders saatlerini, öğretmenleri, sınıfları ve dersleri girin; ilk açılışta Çizelge sırayla sorar. Listeniz Excel’deyse dosyadan alın.",
      },
      {
        baslik: "Programı dizdirin",
        metin:
          "“Programı diz” düğmesine basın. Çizelge dersleri kurallarınıza göre yerleştirir; en büyük denememizde dizme birkaç saniye sürdü. İçinize sinmeyen dersi başka saate götürün.",
      },
      {
        baslik: "Yazdırın ve gönderin",
        metin:
          "Pano, sınıf ve öğretmen kâğıtlarını basın ya da PDF kaydedin. Öğretmene PDF’yi WhatsApp ya da e-postayla ulaştırabilirsiniz.",
      },
    ],
  },
  /** Gün değişikliği ve gelmeyen öğretmen: tek bölüm, tek görsel. */
  gun: {
    baslik: "Öğretmenin günü değişti ya da gelmedi",
    degisti: [
      "Gelemediği günü, saati “Müsaitlik” tablosunda kapatın. O saatlerde kalan dersler silinmez, “!” ile işaretlenir; “Başka saate diz” yalnız onları boş saatlere taşır, sabitledikleriniz oynamaz.",
      "Öğretmen ayrılırsa dersini başka öğretmene aktarırsınız: ona uyan saatler yerinde kalır, uymayanlar bekleyen derslere döner.",
    ],
    gelmediBaslik: "O gün gelmediyse",
    gelmedi:
      "“Bugün” sekmesinde adına basın. Boş kalan her ders için o saatte boş olan öğretmenler, branşlarıyla sıralanır; gelip gelemeyeceğini siz sorun. Haftalık programınız değişmez.",
  },
  kagit: {
    baslik: "Panoya çarşaf, öğretmene kendi programı",
    metin:
      "Aynı haftadan panoya çarşaf, sınıfın ve dersliğin kapısına kendi kâğıdı, öğretmene de kâğıt ya da telefonda okunacak PDF çıkar. Çizelge PDF’yi kaydedip WhatsApp’ı ya da e-postayı açar; dosyayı ekleyip siz gönderirsiniz.",
    /** Üç çıktı; `kime`: kâğıdın kime gittiği, tek cümle. */
    ciktilar: {
      carsaf: {
        baslik: "Pano çarşafı",
        kime: "Panoya asılır: her satır bir sınıf; tek saatlik dersin yazısı dar kutuya yan yazılır.",
      },
      sinif: {
        baslik: "Sınıf kâğıdı",
        kime: "O sınıfın kapısına asılır; öğrenciler kendi haftasını buradan okur.",
      },
      ogretmen: {
        baslik: "Öğretmenin kâğıdı ve telefondaki PDF",
        kime: "Kâğıdı elden verirsiniz ya da PDF’sini gönderirsiniz.",
      },
    },
    olcu: "Sınıf, öğretmen ve derslik programı bir A4 kâğıda 1, 2 ya da 4 tane, çarşaf A3 ya da A4 kâğıda yatay basılır.",
    baglanti: "Yazdırma ayrıntıları",
    basim: basimOlcusu,
  },
  excel: {
    baslik: "Excel’deki listenizi yeniden yazmayın",
    metin:
      "Öğretmen, sınıf, ders ve gelemediği gün listelerinizi Excel dosyasından alın, tablonuzdan yapıştırın ya da boş şablonu doldurun. Neyin yeni olduğunu, neyin değişeceğini önce görürsünüz; var olan kaydınız silinmez.",
    sinir:
      "Başka programdan: listeler gelir, kurallar ve dizilmiş hafta gelmez. Dizdiğiniz haftayı Excel dosyası olarak indirebilirsiniz.",
    hepsi: "Bütün özelliklere bakın",
  },
  yapmaz: {
    baslik: "Çizelge neyi yapmaz",
    uyar: "Haftalık sabit grup dersi veren kurs, dershane ve etüt merkezine uyar.",
    giris:
      "Çizelge haftalık sabit sınıf derslerini dizer; her grubunuz Çizelge’de bir sınıftır. Ders günlerini siz seçersiniz; her günün ders saatleri ayrı olabilir.",
    uygunDegilBaslik: "Bunlar gerekiyorsa size uygun değildir",
    uygunDegil,
    yapmazBaslik: "Bunları yapmaz",
    liste: yapmaz,
    uyarBaglanti: "Kurum türünüze göre yanıtlar: Çizelge kurumuma uyar mı?",
  },
  veri: {
    baslik: "Programınız sizde kalır",
    metin:
      "Ders programınız, öğretmen adları ve telefon numaraları kendi bilgisayarınızda durur. Bize gelmez, biz göremeyiz.",
    uyari:
      "Tarayıcıda ders programı tarayıcının içinde saklanır; site verilerini silerseniz programınız da silinir. Chrome ya da Edge’de “Programlarım…” ekranından bir yedek klasörü seçin ya da değişiklikten sonra dosyaya kaydedin.",
    baglanti: "Yedek nasıl alınır?",
  },
  lisansOzet: {
    baslik: "7 gün deneyin; fiyatı şimdiden sorabilirsiniz",
    liste: [
      {
        baslik: "7 gün her şey açık",
        metin: "Dizme, yazdırma, PDF ve Excel denemeye dâhildir.",
      },
      {
        baslik: "Lisans ücretli ve bir yıllıktır",
        metin: "Fiyatı şimdilik sitede belirtmiyoruz. Bize yazın, söyleyelim.",
      },
      {
        baslik: "Süre bitti diye programınız silinmez",
        metin:
          `Açıp bakar, dosyaya kaydedersiniz; o dosya ve eski hâli de yalnız bakmak için açılır${gelecekEki}. Değiştirmek, yazdırmak, PDF ya da Excel almak ve göndermek için lisans gerekir; kâğıdınızı süre bitmeden alın.`,
      },
    ],
    dugme: "Lisans için yazın",
    dugmeNot: "Yanıtı beklerken süre uzamaz; süre bitmeden yazın.",
  },
  sss: {
    baslik: "En çok sorulanlar",
    hepsi: "Bütün sorulara bakın",
  },
  kurucu: {
    baslik: "Çizelge’yi bir öğretmen ve idareci ile yazılımcı oğlu yapıyor",
    metin:
      "Kurslarda ve dershanelerde her dönem başında aynı iş masaya gelir: haftalık ders programı. Adem Semiz öğretmen ve idareci olarak bu işi bilir, Alparslan Semiz ASDers Çizelge’yi buna göre geliştirir.",
    yanit: "Bize yazarsanız mesajınızı Alparslan Semiz yanıtlar.",
    baglanti: "ASDers kimdir?",
  },
  kapanis: {
    baslik: "Ders programınızı bir de ASDers Çizelge’ye dizdirin",
  },
};
