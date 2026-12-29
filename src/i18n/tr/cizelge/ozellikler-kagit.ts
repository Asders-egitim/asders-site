// Özellikler: listeler, gün ve saatler, kâğıtlar, saklama, erişilebilirlik, dil ve ölçek.
import type { Bolum } from "./ozellik-tip";
import { basimOlcusu } from "./surum-sozu";

export const kagitBolumleri: readonly Bolum[] = [
  {
    kimlik: "dersler",
    baslik: "“Öğretmenler” ve “Sınıflar”",
    ozet: "Her ders bir satırdır: sınıf, öğretmen, haftada kaç saat. Dersi başka öğretmene aktarabilirsiniz.",
    maddeler: [
      [
        "Ders satırı",
        "Her ders bir satırdır: hangi sınıf, hangi öğretmen, haftada kaç saat, günlere nasıl bölünecek.",
      ],
      [
        "Aktarma",
        "Bir dersi başka öğretmene aktarabilirsiniz. Yeni öğretmene uyan saatler yerinde kalır, uymayanlar dizilmeyen derslere döner. Çizelge, kaç saatin döneceğini aktarmadan önce söyler.",
      ],
      ["İki branş", "Öğretmenin iki branşı olabilir."],
      [
        "Öğretmen sayfası",
        "Öğretmenin sayfasında haftalık programı, ek saatleri, dersleri ve kuralları bir arada durur.",
      ],
      ["Derslik", "Her sınıfa kendi dersliğini verirsiniz ya da boş bırakırsınız."],
    ],
    son: ["Bir derse iki öğretmen yazılmaz, sınıf gruplara bölünmez."],
  },
  {
    kimlik: "okul",
    baslik: "Günler, saatler, tatiller",
    ozet: "Ders günlerini ve saatlerini siz yazarsınız. İstediğiniz güne ayrı saat verirsiniz.",
    maddeler: [
      [
        "Günler",
        "Haftanın yedi gününden istediklerinizi seçersiniz. İlk kurulumda kurs ve dershane için salıdan pazara, okul için pazartesiden cumaya hazır gelir. Bir günde 1’den 16’ya kadar ders olabilir.",
      ],
      [
        "Saatler",
        "Ders süresini, teneffüsü, öğle arasını ve ilk dersin saatini yazarsınız. İstediğiniz güne ayrı saat verirsiniz. “Dershane”, “Lise” ve “Ortaokul” için hazır saatler vardır.",
      ],
      [
        "Tatiller",
        "Çizelge’yi Türkçe kullanıyorsanız “Takvim”de Türkiye’nin resmî tatilleri hazır listelenir. İşaretli günler tatildir. Bir yılın dinî bayram tarihleri kayıtlı değilse Çizelge size söyler. O tarihi ve başka tatilleri “Tatil ekle” ile yazarsınız.",
      ],
      ["Türkiye dışı", "Kendi tatillerinizi elle yazarsınız."],
      [
        "Nöbet",
        "“Okul” sekmesinde “Nöbet”e girip “Nöbet yeri ekle” ile yerleri yazarsınız. “Nöbetleri dağıt” nöbetleri olabildiğince eşit dağıtır; elle koyduklarınız yerinde kalır.",
      ],
    ],
  },
  {
    kimlik: "derslik",
    baslik: "Derslikler ve dersin yeri",
    ozet: "Laboratuvar gibi bir yer isteyen dersi oraya bağlarsınız. Aynı dersliğe aynı saatte iki ders konmaz.",
    maddeler: [
      [
        "Derslik türü",
        "“Okul” sekmesinde “Derslikler”de “Tür” seçersiniz: “Laboratuvar”, “Spor salonu”, “Atölye” gibi. Kendi türünüzü “Başka bir tür…” ile yazarsınız.",
      ],
      [
        "Dersin yeri",
        "“Nerede”de “Sınıfın dersliğinde”, bir derslik, bir tür ya da “Birkaç derslikten biri…” seçersiniz: “Branşlar”da ya da “Dersi düzenle”de.",
      ],
      [
        "Dizme",
        "Boş dersliği Çizelge seçer, aynı dersliğe aynı saatte iki ders koymaz. Yer yetmezse söyler. Bir ders aynı anda iki derslik kullanmaz.",
      ],
      [
        "Sayı sınırı",
        "Derslik listesi boşken “Kaç dersliğiniz var?” sorusuna sayı yazarsanız o kadar derslik açılır. Aynı saatte bundan çok ders konmaz.",
      ],
      ["Kâğıtta", "Öğretmen kâğıdında derslik de yazar."],
    ],
  },
  {
    kimlik: "excel",
    baslik: "“Excel’den al”",
    ozet: "Öğretmen, sınıf, ders ve gelemediği gün listelerinizi dosyadan alırsınız. Dizilmiş program alınmaz.",
    maddeler: [
      [
        "Nerede",
        "“Excel’den al” düğmesi “Öğretmenler” ve “Sınıflar” sekmelerindedir. Dosyanızı seçersiniz ya da tablodan kopyaladığınızı yapıştırırsınız. Google E-Tablolar’daki listenizi de Excel dosyası olarak indirip alabilirsiniz.",
      ],
      [
        "Ne alınır",
        "Öğretmenler, sınıflar, dersler ve gelemediği günler. Dosya en çok 5 MB (megabayt) ve 5000 satır olmalı, parolası olmamalıdır.",
      ],
      [
        "Şablon",
        "Aynı pencereden hazır sütunları olan bir Excel dosyası (şablon) indirebilirsiniz. Henüz bilgi girmediyseniz düğmede “Boş Excel şablonunu indir”, bilgi girdiyseniz “Listelerinizi Excel olarak indir” yazar; inen dosya bilgilerinizle gelir. Cinsiyet, telefon ve e-posta boş bırakılabilir.",
      ],
      [
        "Özet",
        "Almadan önce kaç kaydın yeni olduğunu, kaçının değişeceğini ve kaçının aynı kaldığını görürsünüz. Hiçbir kaydınız silinmez. “Geri al” düğmesine bir kez basınca hepsi eski hâline döner.",
      ],
      [
        "Dizilmiş program",
        "Dizilmiş bir ders programı alınmaz; dersleri haftaya ASDers Çizelge’de dizersiniz. Bugünkü saatler aynı kalacaksa dersleri elle koyun: elle konan ders sabitlenir.",
      ],
    ],
    tablo: {
      baslik: "Şablonda neler var",
      sutunlar: ["Sütunlar", "Örnek satır"],
      satirlar: [
        [
          "Öğretmenler",
          "Ad Soyad, Kısa ad, Branş, İkinci branş, Cinsiyet, Telefon, E-posta",
          "Ayşe Yılmaz, AY, Matematik",
        ],
        ["Sınıflar", "Sınıf, Derslik", "Mezun A, 1"],
        [
          "Dersler",
          "Sınıf, Öğretmen, Branş, Haftalık saat, Dağılım",
          "Mezun A, Ayşe Yılmaz, Matematik, 5, 2+2+1",
        ],
        [
          "Gelemediği günler",
          "Öğretmen ve her ders günü için bir sütun",
          "Ayşe Yılmaz; salı: kapalı; perşembe: 3, 4",
        ],
      ],
    },
    son: [
      "Şablonda bir de “Nasıl doldurulur” sayfası vardır. Boş bıraktığınız kutu, kayıtlı bilgiyi silmez.",
    ],
    ayrintilar: [
      {
        baslik: "Ayrıntı: okunan dosya türleri",
        paragraflar: [".xlsx, .xlsm, .xls, .ods, .csv ve .tsv dosyaları okunur."],
      },
    ],
  },
  {
    kimlik: "yazdir",
    baslik: "“Yazdır ve gönder”",
    ozet: "Kâğıda basın, PDF kaydedin ya da öğretmenlere sırayla gönderin.",
    gorsel: "kagit-sinif",
    maddeler: [
      [
        "Kâğıtlar",
        "Öğretmenlerin, sınıfların ve dersliklerin programını bir A4 kâğıda 1, 2 ya da 4 tane basarsınız. Zil çizelgesi de basılır. Sınıfınkini kapısına asarsınız; öğretmeninkinde yalnız kendi dersleri yazar.",
      ],
      [
        "Tek kâğıtta",
        "“Bir kâğıtta” altında “Çarşaf”, bütün sınıfları ya da öğretmenleri tek yatay sayfaya koyar. Kâğıt A3 ya da A4 olur. Tek saatlik dersin yazısı dar kutuya yan yazılır.",
      ],
      ["Ne kadarı sığar", basimOlcusu],
      [
        "Görünüm",
        "Dört görünüm vardır: “Klasik”, “Sade”, “Duvar”, “Kart”. Renk “Dolu”, “Açık renk”, “Koyu” ya da “Siyah beyaz” olur. Boş gün ve saatleri gizleyebilirsiniz.",
      ],
      [
        "Kâğıdın başı ve altı",
        "Kurumun adını, logosunu, geçerli olduğu tarihi, imza yerini ve bir alt not koyabilirsiniz. Basmadan önce kâğıdı ekranda görürsünüz.",
      ],
      [
        "PDF",
        "“Gönder”de satırdaki “A4 PDF” düğmesi tek kişinin PDF dosyasını (telefonda da açılan belge) hazırlar. “Hepsinin PDF’sini kaydet” herkesinkini hazırlar. Resim dosyası (PNG, JPG) çıkmaz.",
      ],
      [
        "WhatsApp grubu",
        "Çarşaf için hazır bir “A4 PDF” düğmesi yoktur. Gruba tek dosya atacaksanız “Çarşaf”ı seçip “Yazdır” düğmesine basın, yazıcı penceresinde “PDF olarak kaydet” seçeneğini işaretleyin. O dosyayı gruba siz eklersiniz.",
      ],
      [
        "Sırayla gönderme",
        "“Sırayla gönder” öğretmenleri tek tek önünüze getirir: her biri için PDF’yi kaydeder, WhatsApp’ı ya da e-postayı açar. Dosyayı ekleyip “Gönder”e siz basarsınız.",
      ],
      [
        "Yalnız değişenler",
        "Programı daha önce ASDers Çizelge’den gönderdiyseniz, o günden beri programı değişen öğretmenleri seçip yalnız onlara yenisini gönderebilirsiniz.",
      ],
      [
        "Veliye",
        "“Gönder”de sınıfın satırındaki “A4 PDF” düğmesine basın; dosyayı veliye siz gönderirsiniz. Çizelge velilere kendiliğinden ileti göndermez.",
      ],
      [
        "Excel",
        "“Excel dosyası indir” haftayı, ders listesini ve öğretmen saatlerini Excel’e çıkarır.",
      ],
    ],
  },
  {
    kimlik: "programlarim",
    baslik: "“Programlarım”: eski hâli ve yeni dönem",
    ozet: "Yeni dönemde listeleriniz kalır, hafta boşalır. Sildiğiniz program 30 gün geri alınabilir.",
    maddeler: [
      [
        "Birden çok program",
        "“Dosya” menüsünde “Yeni program…”, sonra “Yeni dönem” deyin. Öğretmenler, sınıflar, dersler ve kurallar kalır, hafta boşalır. Eski programınız olduğu gibi durur.",
      ],
      [
        "Eski hâli",
        "“Eski hâllerine bak…” ile ders programını, üzerinde çalıştığınız son 7 günden birindeki hâline döndürürsünüz.",
      ],
      ["Silinenler", "Sildiğiniz program 30 gün “Silinenler”de durur, geri alabilirsiniz."],
      [
        "Başka bilgisayar",
        "“Dosya” menüsünde “Yedek al…” programınızı bir dosyaya kaydeder. “Bütün programlarımı koy” kutusunu işaretlerseniz hepsi aynı dosyaya girer.",
      ],
    ],
  },
  {
    kimlik: "klavye",
    baslik: "Klavye ve ekran okuyucu",
    ozet: "Ders taşımak için fare gerekmez. Yazıyı %150’ye kadar büyütürsünüz.",
    maddeler: [
      [
        "Gezme ve taşıma",
        "Haftanın içinde ok tuşlarıyla gezersiniz. T tuşu dersi alır (ders sabitse önce P), oklar götürür, Enter bırakır, Esc vazgeçer. Haftadaki bir derste Enter, dersin menüsünü açar; dizilmeyen bir dersi Enter ile de alırsınız.",
      ],
      [
        "Görünüm",
        "Yazıyı %150’ye kadar büyütürsünüz. “Yüksek karşıtlık” (yazı ile zemini daha belirgin ayırır) ve “Koyu renk” seçenekleri vardır. Ekrandaki hareketi azaltabilir ya da kapatabilirsiniz.",
      ],
      [
        "Renk dışında",
        "Bilgiyi yalnız renkle anlatmamaya çalışırız: ders kutularında ad ya da kısaltma yazar, kapalı saatler taramayla da ayırt edilir.",
      ],
    ],
    ayrintilar: [
      {
        baslik: "Kısayolların listesi",
        paragraflar: [
          "P tuşu dersi sabitler, Delete tuşu dersi haftadan çıkarıp dizilmeyen derslere koyar. Ctrl+Z geri alır, Ctrl+Y ileri alır. Alt tuşuna basılıyken 1’den 6’ya kadar bir sayıya basınca o sekme açılır. Ctrl+K “Ara ve yap” kutusunu, soru işareti (?) bütün kısayolların listesini açar.",
        ],
      },
    ],
    son: [
      "Düğmeleri ve ekrandaki uyarıları, ekran okuyucunun (ekranı sesli okuyan program) söyleyebileceği biçimde hazırladık. Ama gerçek bir ekran okuyucuyla henüz denemedik. Kullanıyorsanız 7 günlük denemede bakın ve takıldığınız yeri bize yazın.",
    ],
  },
  {
    kimlik: "dil",
    baslik: "Beş dilde kullanılır",
    ozet: "Türkçe, İngilizce, Almanca, İspanyolca ve Fransızca çalışır. Kâğıtlar da seçtiğiniz dilde çıkar.",
    son: [
      "Çizelge Türkçe, İngilizce, Almanca, İspanyolca ve Fransızca çalışır. Kâğıtlar da seçtiğiniz dilde çıkar; kendi yazdığınız adlar çevrilmez. Yurt dışındaki bir kurs, haftanın istediği günlerini seçip Çizelge’yi kendi dilinde kullanabilir.",
      `Dil, ilk açılışta cihazınızın dilidir; cihazın dili bu beşinden biri değilse İngilizce açılır. “Ayarlar ve yardım”da “Görünüm” bölümündeki “Dil”den değiştirirsiniz. Windows kurulum penceresi yalnız Türkçedir.`,
    ],
  },
  {
    kimlik: "olcek",
    baslik: "Kaç öğretmene kadar?",
    ozet: "Konmuş bir sınır yok. 5 ile 50 sınıf arasında 120 örnek okul denedik; 108’i eksiksiz dizildi.",
    maddeler: [
      [
        "“Örnek okulu yükle” ile gelen okul",
        "25 öğretmen, 20 sınıf, haftada 433 ders saati. Bu düğme 7 günlük süreyi başlatır; “Örnek okula bak” başlatmaz.",
      ],
      [
        "Örnek bir kurum",
        "40 öğretmen, 24 sınıf, 24 derslik, haftada 864 ders saati. Çizelge’nin 5.0 sürümünde, örnek bir kurumun bilgileriyle, kendi bilgisayarımızda dizdik; hepsi dizildi ve bu birkaç saniye sürdü.",
      ],
      [
        "Daha büyük okullar",
        "Dizilebileceğini bildiğimiz 120 örnek okul hazırladık; 5 ile 50 sınıf arasında. Çizelge 108’ini eksiksiz dizdi, öbürlerinde ders kaldı.",
      ],
    ],
    son: [
      "50 sınıftan büyük okullar için sonuç veremiyoruz. Kapalı saatler çok sıkıysa dizme uzar, bazı dersler dizilmeyebilir. Kurumunuz bundan büyükse karar vermeden önce kendi bilgilerinizle deneyin.",
    ],
  },
];
