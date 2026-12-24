// Özellikler: listeler, gün ve saatler, kâğıtlar, saklama, erişilebilirlik, dil ve ölçek.
import type { Bolum } from "./ozellik-tip";
import { basimOlcusu } from "./surum-sozu";

export const kagitBolumleri: readonly Bolum[] = [
  {
    kimlik: "dersler",
    baslik: "“Öğretmenler” ve “Sınıflar” sekmeleri",
    maddeler: [
      [
        "Ders satırı",
        "Her ders bir satırdır: hangi sınıf (grup), hangi öğretmen, haftada kaç saat, günlere nasıl bölünecek.",
      ],
      [
        "Aktarma",
        "Bir dersi başka öğretmene aktarabilirsiniz. Yeni öğretmene uyan saatler yerinde kalır, uymayanlar dizilmeyen derslere döner. Çizelge, kaç saatin döneceğini aktarmadan önce söyler.",
      ],
      ["İki branş", "Öğretmenin iki branşı olabilir."],
      [
        "Öğretmen sayfası",
        "Öğretmenin sayfasında haftalık programı, geldiği günler, dersleri ve soru çözüm saatleri bir arada durur.",
      ],
      [
        "Derslik",
        "Her sınıfa kendi dersliğini verirsiniz; derslik kullanmıyorsanız boş bırakırsınız. Başka yerde yapılan dersin yeri ayrıca seçilir.",
      ],
    ],
    son: [
      "Bir derse iki öğretmen yazılmaz ve sınıf gruplara bölünmez. Bir ders aynı anda iki derslik kullanmaz.",
    ],
  },
  {
    kimlik: "okul",
    baslik: "“Okul” sekmesi: günler, saatler, tatiller",
    maddeler: [
      [
        "Günler",
        "Haftanın yedi gününden istediklerinizi seçersiniz; Türkçe kullanımda yeni okul salıdan pazara hazır gelir. Bir günde 1’den 16’ya kadar ders olabilir.",
      ],
      [
        "Saatler",
        "Ders süresini, teneffüsü, öğle arasını ve ilk dersin saatini yazarsınız. İstediğiniz güne ayrı saat verirsiniz. “Dershane”, “Lise” ve “Ortaokul” için hazır saatler vardır.",
      ],
      [
        "Tatiller",
        "Çizelge’yi Türkçe kullanıyorsanız “Resmî tatilleri ekle” Türkiye’nin tatillerini getirir. Bir yılın dinî bayram tarihleri kayıtlı değilse Çizelge size söyler. O tarihi ve başka tatilleri elle eklersiniz.",
      ],
      ["Türkiye dışı", "Kendi tatillerinizi elle yazarsınız."],
    ],
  },
  {
    kimlik: "derslik",
    baslik: "“Derslikler”: dersin yeri",
    giris: "Laboratuvar ya da spor salonu gibi ortak yerleri derse bağlarsınız.",
    maddeler: [
      [
        "Derslik türü",
        "“Okul” sekmesinde “Derslikler” bölümünde dersliğe “Tür” verirsiniz: “Laboratuvar”, “Spor salonu”, “Bilgisayar sınıfı” ya da “Atölye”. Kendi türünüzü “Başka bir tür…” ile yazarsınız.",
      ],
      [
        "Dersin yeri",
        "“Nerede” için “Sınıfın dersliğinde”, belli bir derslik, bir tür, “Birkaç derslikten biri…” ya da “Derslik gerekmez” seçersiniz. Branşın yeri “Branşlar” bölümünde, tek dersin yeri “Dersi düzenle” penceresindedir.",
      ],
      [
        "Dizme",
        "Birden çok uygun derslik varsa boş olanı Çizelge seçer. Aynı dersliğe aynı saatte iki ders koymaz, elle taşırken de. Yer yetmezse söyler.",
      ],
      [
        "Derslik sayısı",
        "İsterseniz ilk kurulumda “Kaç dersliğiniz var?” sorusuna sayıyı yazarsınız. Aynı saatteki ders sayısı sıradan derslik sayınızı geçmez.",
      ],
      [
        "Kâğıtta",
        "Öğretmen kâğıdında sınıf adının altında derslik yazar. Sınıf kâğıdında, başka yerde yapılan dersin kutusunda o yer yazar.",
      ],
    ],
  },
  {
    kimlik: "excel",
    baslik: "“Excel’den al”: listeyi yeniden yazmayın",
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
    baslik: "“Yazdır ve gönder”: herkese kendi kâğıdı",
    maddeler: [
      [
        "Kâğıtlar",
        "Öğretmenlerin, sınıfların ve dersliklerin programını bir A4 kâğıda 1, 2 ya da 4 tane basarsınız.",
      ],
      [
        "Tek kâğıtta",
        "“Bir kâğıtta” altında “Hepsi” (çarşaf), bütün sınıfları ya da öğretmenleri tek yatay sayfaya koyar. Kâğıt A3 ya da A4 olur. Tek saatlik dersin yazısı dar kutuya yan yazılır.",
      ],
      ["Ne kadarı sığar", basimOlcusu],
      [
        "Görünüm",
        "Dört görünüm vardır: “Klasik”, “Sade”, “Duvar”, “Kart”. Renk “Dolu”, “Açık” ya da “Siyah beyaz” olur. Boş gün ve saatleri gizleyebilirsiniz.",
      ],
      [
        "Kâğıdın başı ve altı",
        "Kurumun adını, logosunu, geçerli olduğu tarihi, imza yerini ve bir alt not koyabilirsiniz. Basmadan önce kâğıdı ekranda görürsünüz.",
      ],
      [
        "PDF",
        "“Gönder”de satırdaki “PDF” düğmesi tek kişinin PDF dosyasını (telefonda da açılan belge) hazırlar. “Hepsinin PDF’sini kaydet” herkesinkini hazırlar. Resim dosyası (PNG, JPG) çıkmaz.",
      ],
      [
        "WhatsApp grubu",
        "Çarşaf için hazır bir “PDF” düğmesi yoktur. Gruba tek dosya atacaksanız “Hepsi”yi seçip “Yazdır” düğmesine basın, yazıcı penceresinde “PDF olarak kaydet” seçeneğini işaretleyin. O dosyayı gruba siz eklersiniz.",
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
        "“Gönder”de sınıfın satırındaki “PDF” düğmesine basın; dosyayı veliye siz gönderirsiniz. Çizelge velilere kendiliğinden ileti göndermez.",
      ],
      [
        "Excel",
        "“Excel dosyası indir” haftayı, ders listesini ve öğretmen saatlerini Excel’e çıkarır.",
      ],
    ],
    gorseller: ["kagit-sinif"],
  },
  {
    kimlik: "programlarim",
    baslik: "“Programlarım”: eski hâli ve yeni dönem",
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
        "“Başka bilgisayara götür…” programınızı bir dosyaya kaydeder. “Bütün programlarımı koy” kutusunu işaretlerseniz hepsi aynı dosyaya girer.",
      ],
    ],
  },
  {
    kimlik: "klavye",
    baslik: "Klavye ve ekran okuyucu",
    giris: "Çizelge’de ders taşımak için fare gerekmez.",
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
        "Ders kutularında ad ya da kısaltma yazar; kapalı saatler taramayla da ayırt edilir.",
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
    son: [
      "Çizelge Türkçe, İngilizce, Almanca, İspanyolca ve Fransızca çalışır. Kâğıtlar da seçtiğiniz dilde çıkar; kendi yazdığınız adlar çevrilmez. Yurt dışındaki bir kurs, haftanın istediği günlerini seçip Çizelge’yi kendi dilinde kullanabilir.",
      `Dil, ilk açılışta cihazınızın dilidir; cihazın dili bu beşinden biri değilse İngilizce açılır. “Ayarlar ve yardım”da “Görünüm” bölümündeki “Dil”den değiştirirsiniz. Windows kurulum penceresi yalnız Türkçedir.`,
    ],
  },
  {
    kimlik: "olcek",
    baslik: "Kaç öğretmene kadar?",
    giris:
      "Çizelge’de öğretmen ya da sınıf sayısına konmuş bir sınır yok. Denediğimiz iki büyüklük şunlar:",
    maddeler: [
      ["“Örnek okulu yükle” ile gelen okul", "25 öğretmen, 20 sınıf, haftada 433 ders saati."],
      [
        "En büyük denememiz",
        "40 öğretmen, 24 sınıf, 24 derslik, haftada 864 ders saati. Çizelge’nin 5.0 sürümünde, örnek bir kurumun bilgileriyle, kendi bilgisayarımızda dizdik; hepsi dizildi ve bu birkaç saniye sürdü.",
      ],
    ],
    son: [
      "Daha büyüğünü ölçmedik. Kapalı saatler çok sıkıysa dizme uzar, bazı dersler dizilmeyebilir. Kurumunuz bundan büyükse karar vermeden önce kendi bilgilerinizle deneyin.",
    ],
  },
];
