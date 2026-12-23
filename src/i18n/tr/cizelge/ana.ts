// Ana sayfa. Metin sitenin metin belgesinden (ikinci sürüm, bölüm 1) gelir; ikinci denetim turunda
// kısaltıldı ve düzeltildi. Görsellerin sözleri gorseller.ts dosyasındadır.
// Sekme başlığı ve açıklaması belgeden kısadır: SEO kapısı 60 ve 160 harfle sınırlar.
import { yapmadiklari } from "./yapmaz";

export const ana = {
  seoBaslik: "Dershane ve kurs ders programı hazırlama",
  seoAciklama:
    "ASDers Çizelge; kurs, dershane ve etüt merkezinin ders programını dizer. Bir öğretmeni aynı saatte iki sınıfa koymaz. 7 gün deneyebilirsiniz, hesap gerekmez.",
  ilkEkran: {
    baslik: "Kursunuzun, dershanenizin ders programını ASDers Çizelge dizsin",
    alt: "Öğretmenleri, dersleri ve gelemedikleri saatleri yazın; Çizelge haftayı dizer, bir öğretmeni aynı saatte iki sınıfa, iki sınıfı aynı dersliğe koymaz.",
    guven: "7 gün deneyin; hesap ve kart gerekmez. Sonrası yıllık, ücretli lisans.",
    fiyat: "Fiyat ve lisans",
    acilir: "Kurmadan, Chrome gibi bir tarayıcıda açılır.",
    telefon:
      "Çizelge bilgisayar ekranı için yapıldı. Bağlantıyı kendinize gönderin, bilgisayarınızda açın.",
  },
  /** Örneğin hemen altı: üç özet kutu, örneğin ölçüsü ve ürüne geçiş. */
  ornekOzet: {
    baslik: "Kısaca",
    kutular: [
      {
        baslik: "Kime uyar",
        metin:
          "Haftalık sabit grup dersi veren kurs, dershane ve etüt merkezine uyar. Okulda seçmeli ders, grup bölme, derse özel salon ya da nöbet gerekiyorsa size uygun değildir.",
        baglanti: "Kimlere uyar, kimlere uymaz?",
        adres: "/cizelge/yardim/#uyar-mi",
      },
      {
        baslik: "Bilgileriniz",
        metin:
          "Ders programınız bilgisayarınızda kalır, bize gelmez. Tarayıcıda açılan Çizelge ziyaretleri çerezsiz sayar; programınız gönderilmez.",
        baglanti: "Programınız sizde kalır",
        adres: "/cizelge/#programiniz-sizde",
      },
      {
        baslik: "Deneme ve ücret",
        metin:
          "7 günlük deneme, kendi bilgilerinizi girdiğiniz ilk gün başlar; bu sürede her şeyi kullanırsınız, hesap ve kart gerekmez. Sonrası için bir yıllık, ücretli lisans gerekir.",
        baglanti: "Fiyat için yazın",
        adres: "/cizelge/lisans/#yaz",
      },
    ],
    olcek:
      "Bu örnek üç sınıf. ASDers Çizelge bütün sınıfları ve öğretmenleri birlikte dizer: en büyük denememizde 40 öğretmen, 24 sınıf ve 864 ders saati vardı; hepsi yerleşti. Bunu Çizelge 5.0 ile, örnek bir kurumun bilgileriyle, kendi bilgisayarımızda ölçtük.",
  },
  ornekSonra: {
    baslik: "Şimdi kendi sınıflarınızla deneyin",
    metin:
      "Bilgisayarda bilgilerinizi girin ya da önce hazır örnek okula bakın; örneğe bakmak denemeyi başlatmaz. Öğretmenlerin gelebildiği gün ve saatleri önceden toplayın.",
    ilkKez: "İlk kez mi? Adım adım başlayın",
    kurulanBekliyor: "Bilgisayara kurulan sürüm {surum} ile gelecek.",
    mac: "Mac’te tarayıcıdan kullanılır.",
    macBaglanti: "Mac için bilgi",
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
          "Pano için bütün kurumun programını, her sınıf ve öğretmen için de kendi kâğıdını basın. Öğretmene PDF’yi WhatsApp ya da e-postayla siz gönderin.",
      },
    ],
  },
  kurucu: {
    baslik: "Çizelge’yi bir öğretmen ve idareci ile yazılımcı oğlu yapıyor",
    metin:
      "Dershanede her dönem başında aynı iş masaya gelir: haftalık ders programı. Adem Semiz öğretmen ve idareci olarak bu işi bilir, Alparslan Semiz ASDers Çizelge’yi buna göre geliştirir.",
    yanit: "Bize yazarsanız mesajınızı Alparslan Semiz yanıtlar.",
    baglanti: "ASDers kimdir?",
  },
  ozellik: {
    degisiklik: {
      baslik: "Öğretmenin günü değişti",
      metin: [
        "Öğretmenin ya da sınıfın gelemediği günü, saati “Müsaitlik” tablosunda kapatın; Çizelge oraya ders yazmaz.",
        "Gün sonradan değişirse o saatlerde kalan dersler silinmez, “!” ile işaretlenir. “Başka saate diz” yalnız onları boş saatlere taşır, sabitledikleriniz oynamaz; yeri bulunamayanı elle taşırsınız.",
      ],
    },
    bugun: {
      baslik: "Öğretmen gelmedi, derse kim girecek?",
      metin: [
        "“Bugün” sekmesinde gelmeyen öğretmenin adına basın. Çizelge boş kalan her ders için o saatte boş olan öğretmenleri sıralar; her adın yanında branşı, o gün hangi dersler arasında kurumda olduğu ve bu ay kaç kez başkasının dersine girdiği yazar.",
      ],
      sinir:
        "Çizelge yalnız programa ve kapalı saatlere bakar; gelip gelemeyeceğini siz sorun. Haberi öğretmenlere siz gönderirsiniz. Haftalık programınız değişmez.",
    },
    kagit: {
      baslik: "Panoya çarşaf, öğretmene kendi programı",
      metin: [
        "Aynı haftadan panoya çarşaf (A3 ya da A4), sınıfın ve dersliğin kapısına kendi kâğıdı, öğretmene de kâğıt ya da telefonda okunacak PDF çıkar. Program değişince Çizelge, daha önce gönderdiğiniz öğretmenlerden programı değişenleri ayırır.",
      ],
      sinir:
        "Çizelge PDF’yi kaydeder ve WhatsApp’ı ya da e-postayı açar; dosyayı ekleyip siz gönderirsiniz. Veliye de sınıfın PDF’sini siz ulaştırırsınız.",
      /** Üç çıktı; `kime`: kâğıdın kime gittiği, tek cümle. */
      ciktilar: {
        carsaf: {
          baslik: "Pano çarşafı",
          kime: "Panoya asılır; kurumda herkes bütün sınıfların haftasına buradan bakar.",
        },
        sinif: {
          baslik: "Sınıf kâğıdı",
          kime: "O sınıfın kapısına asılır; öğrenciler kendi haftasını buradan okur.",
        },
        ogretmen: {
          baslik: "Öğretmenin kâğıdı ve telefondaki PDF",
          kime: "Öğretmene gider: kâğıdı elden verirsiniz ya da PDF’i WhatsApp veya e-postayla siz gönderirsiniz.",
        },
      },
    },
    excel: {
      baslik: "Excel’deki listenizi yeniden yazmayın",
      metin: [
        "Öğretmen, sınıf, ders ve gelemediği gün listelerinizi Excel dosyasından alın, tablonuzdan yapıştırın ya da boş şablonu doldurun. Neyin yeni olduğunu, neyin değişeceğini önce görürsünüz; var olan kaydınız silinmez.",
      ],
      sinir:
        "Excel’den yalnız listeler alınır, dizilmiş ders programı alınmaz. Dizilen haftayı Excel dosyası olarak indirebilirsiniz.",
    },
    hepsi: "Bütün özelliklere bakın",
  },
  yapmaz: {
    baslik: "Çizelge neyi yapmaz",
    giris:
      "Çizelge haftalık sabit sınıf derslerini dizer; her grubunuz Çizelge’de bir sınıftır. Ders günlerini siz seçersiniz; her günün ders saatleri ayrı olabilir. İşiniz aşağıdakilerden birine bağlıysa size uymayabilir.",
    olcek:
      "En büyük denememizde 40 öğretmen, 24 sınıf ve 864 ders saati vardı; hepsi yerleşti. Bunu Çizelge 5.0 ile, örnek bir kurumun bilgileriyle, kendi bilgisayarımızda ölçtük. Çizelge beş dilde çalışır: Türkçe, İngilizce, Almanca, İspanyolca ve Fransızca.",
    liste: yapmadiklari,
    uyarBaglanti: "Kurum türünüze göre yanıtlar: Çizelge kurumuma uyar mı?",
    ogretmen: {
      baslik: "Bir kurumda öğretmenseniz bir şey kurmanız gerekmez.",
      metin:
        "Programınızı kurumunuz hazırlar, kâğıt ya da PDF olarak verir; hesap ve lisans gerekmez. Gelemediğiniz saatleri, başka kurumda ders verdikleriniz de içinde, kurumunuza bildirin.",
    },
  },
  veri: {
    baslik: "Programınız sizde kalır",
    metin:
      "Ders programınız, öğretmen adları ve telefon numaraları kendi bilgisayarınızda durur. Bize gelmez, biz göremeyiz.",
    uyari:
      "Tarayıcıda kullanıyorsanız ders programı tarayıcının içinde saklanır; site verilerini silerseniz programınız da silinir. Chrome ya da Edge’de “Programlarım…” ekranından bir yedek klasörü seçin; seçmezseniz her değişiklikten sonra dosyaya kaydedin.",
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
          "Açıp bakar, dosyaya kaydedersiniz. Değiştirmek, yazdırmak, PDF ya da Excel almak ve o dosyayı yeniden açmak için lisans gerekir; kâğıdınızı süre bitmeden alın.",
      },
    ],
    dugme: "Lisans için yazın",
    dugmeNot: "Yanıtı beklerken süre uzamaz; süre bitmeden yazın.",
  },
  sss: {
    baslik: "En çok sorulanlar",
    hepsi: "Bütün sorulara bakın",
  },
  kapanis: {
    baslik: "Ders programınızı bir de ASDers Çizelge’ye dizdirin",
  },
};
