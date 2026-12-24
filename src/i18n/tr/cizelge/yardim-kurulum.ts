// Yardım: "Kurulum ve tarayıcı" ve "Listeyi girmek" soruları.
import { surumeGore } from "./surum-sozu";
import type { YardimBolumu } from "./yardim-tip";

// Ana sayfa bu yanıtı da basar: indirme yayında değilken "indirebilirsiniz" denmez.
const indirme = surumeGore(
  "İsterseniz Windows ya da Linux bilgisayarınıza da indirebilirsiniz.",
  "Windows ve Linux kurulum dosyaları henüz yayında değil.",
);

export const kurulumVeTarayici: YardimBolumu = {
  kimlik: "baslarken",
  baslik: "Kurulum ve tarayıcı",
  sorular: [
    {
      kimlik: "kurulum",
      soru: "Bilgisayarıma bir şey kurmam gerekiyor mu?",
      yanit: [
        `Hayır. Çizelge tarayıcınızda (Chrome ya da Edge gibi, internete girdiğiniz uygulamada) açılır. ${indirme}`,
      ],
      baglanti: {
        ad: "Tarayıcıda mı açmalı, Windows’a mı kurmalı?",
        yol: "cizelge/indir/#hangisi",
      },
    },
    {
      kimlik: "hesap",
      soru: "Hesap açmam gerekiyor mu?",
      yanit: [
        "Hayır. “Tarayıcıda aç” düğmesine basıp çalışmaya başlarsınız. Parola ya da kart bilgisi vermeniz gerekmez.",
      ],
    },
    {
      kimlik: "tarayici",
      soru: "Hangi tarayıcıda çalışır?",
      yanit: [
        "Chrome ya da Edge öneriyoruz. Yedek klasörü yalnız bunlarda seçilir. ASDers Çizelge Firefox ve Safari’de de açılır; ama Safari’nin motoruyla yaptığımız denemelerde bazı şeyler çalışmadı. İkisinde de yedeği elle dosyaya kaydedin. 7 gün uğramazsanız Safari ders programınızı silebilir.",
      ],
    },
    {
      kimlik: "mac",
      soru: "Mac’te çalışır mı?",
      yanit: [
        "Evet, tarayıcıda. Mac için kurulum dosyası yok; Chrome ya da Edge öneriyoruz. Safari’de de açılır, ama yaptığımız denemelerde bazı şeyler çalışmadı.",
      ],
      baglanti: { ad: "Mac kullanıyorsanız", yol: "cizelge/indir/#mac" },
      ara: "mac macbook imac apple bilgisayar safari",
    },
    {
      kimlik: "telefon",
      soru: "Telefonda çalışır mı?",
      yanit: [
        "Telefonun tarayıcısında açılır, ama küçük ekran için tasarlanmadı; ayrı bir telefon uygulaması yoktur. Programı bilgisayarda hazırlarsınız. Öğretmenler kendi programlarını telefonda PDF olarak açar.",
      ],
    },
    {
      kimlik: "tablet",
      soru: "Tablette çalışır mı?",
      yanit: [
        "Çizelge bilgisayar ekranı için yapıldı; dar ekranda haftanın yalnız bir kısmı görünür. Tablette dokunarak ders taşınabilir, ama gerçek bir iPad’de denemedik. Programı bilgisayarda hazırlamanızı öneririz: bağlantıyı kendinize gönderin, bilgisayarınızda açın.",
      ],
      baglanti: { ad: "Telefondan ya da tabletten bakıyorsanız", yol: "cizelge/indir/#telefon" },
      ara: "tablet ipad android dokunmatik",
    },
    {
      kimlik: "ogretmenim",
      soru: "Ben öğretmenim. Bir şey kurmam gerekir mi?",
      yanit: [
        "Hayır. Kurumunuz programınızı kâğıt ya da PDF olarak ulaştırır, PDF’yi telefonunuzda açarsınız. Hesap ve lisans gerekmez. Gelemediğiniz saatleri, başka kurumda ders verdikleriniz de içinde, kurumunuza bildirin.",
      ],
      baglanti: {
        ad: "Gelemediğiniz saatleri nasıl yazarsınız?",
        yol: "rehber/ogretmenden-gelemedigi-saatleri-isteme/#öğretmenseniz",
      },
    },
    {
      kimlik: "gozum-zayif",
      soru: "Gözüm zayıf, kullanabilir miyim?",
      yanit: [
        `Çizelge’nin yazısını %150’ye kadar büyütürsünüz; “Yüksek karşıtlık” (yazı ile zemini daha belirgin ayırır) ve “Koyu renk” seçenekleri de vardır. Bilgisayara kurulu Çizelge, Windows ölçeği %100 iken en az 1024 × 640 ekran ister.`,
        "Windows’un kendi büyütme ayarını %150 ya da daha fazla yaptığınızda nasıl göründüğünü henüz denemedik; önce tarayıcıda açıp bakın.",
      ],
      baglanti: { ad: "Tuşlar ve görünüm ayarları", yol: "cizelge/ozellikler/#klavye" },
      ara: "gözlük büyütme büyütmek yakınlaştırma küçük yazı zor okuyorum",
    },
    {
      kimlik: "windows-uyarisi",
      soru: "Windows “bilgisayarınızı korudu” diyor, ne yapayım?",
      yanit: [
        surumeGore(
          "Dosyayı bizim İndir sayfamızdan aldıysanız",
          "Kurulum dosyaları henüz yayında değil. Yayımlandığında, bizim İndir sayfamızdan aldığınız dosyada",
        ) +
          " “Daha fazla bilgi” yazısına, sonra “Yine de çalıştır” düğmesine basın. Uyarı çıkar, çünkü dosyamızda Windows’un tanıdığı bir imza (dosyayı kimin yaptığını gösteren onay) henüz yok. Emin değilseniz kurmayın, Çizelge’yi tarayıcıda açın.",
      ],
      baglanti: { ad: "Windows’a kurma", yol: "cizelge/indir/#windows" },
      ara: "virüs zararlı güvenli mi güvenlik uyarısı",
    },
    {
      kimlik: "mozaik",
      soru: "Dosyanın adı neden Mozaik?",
      yanit: [
        `Çizelge’nin eski adı Mozaik’ti. ${surumeGore("İndirdiğiniz", "İndireceğiniz")} dosyaların adında ve lisans dosyasının adının sonunda (.mozaik-lisans) bu adı görürsünüz. Açılan programın adı ASDers Çizelge’dir; masaüstündeki ve Başlat menüsündeki simge ise şimdilik Mozaik adını taşır.`,
      ],
    },
  ],
};

export const listeyiGirmek: YardimBolumu = {
  kimlik: "liste",
  baslik: "Listeyi girmek",
  sorular: [
    {
      kimlik: "gecis",
      soru: "Başka bir programdan ya da Excel’den geçiyorum, bilgilerimi alabilir miyim?",
      yanit: [
        "Listelerinizi alırsınız, dizilmiş programı alamazsınız. ASDers Çizelge öğretmen, sınıf, ders ve gelemediği gün listelerini Excel dosyasından okur. Başka program kullanıyorsanız listeleri oradan Excel’e çıkarın ya da hazır Excel tablosunu (şablonu) doldurun. Kuralları yeniden yazarsınız, sonra haftayı dizdirirsiniz.",
      ],
      baglanti: { ad: "Excel’den alma", yol: "cizelge/ozellikler/#excel" },
    },
    {
      kimlik: "donem-ortasi",
      soru: "Dönem ortasında geçiyorum, bugünkü saatler aynı kalsın istiyorum.",
      yanit: [
        "Dizilmiş bir hafta dosyadan alınmaz. Listelerinizi girin, sonra dizilmeyen dersleri bugünkü saatlerine elle koyun. Elle koyduğunuz ders sabitlenir; “Kalanı diz” düğmesine bastığınızda yerinden oynamaz.",
      ],
    },
    {
      kimlik: "excel",
      soru: "Excel dosyam alınmıyor, ne yapayım?",
      yanit: [
        "Dosyanın türüne bakın: .xlsx, .xlsm, .xls, .ods, .csv ve .tsv okunur. Dosya en çok 5 MB (megabayt) ve 5000 satır olmalı, parolası olmamalıdır. Çizelge bir sütunu tanımazsa size sorar. Yine olmazsa “Öğretmenler” sekmesinde “Excel’den al”a basıp şablonu indirin. Henüz bilgi girmediyseniz bağlantıda “Boş Excel şablonunu indir” yazar. Girdiyseniz “Listelerinizi Excel olarak indir” yazar. Listenizi şablona yapıştırın, sonra bu dosyayı “Excel’den al” ile seçin.",
      ],
    },
    {
      kimlik: "e-okul",
      soru: "e-Okul’a bağlanır mı?",
      yanit: [
        "Hayır, e-Okul’dan bilgi almaz, oraya bilgi göndermez. Programı dizmek, yazdırmak ve öğretmenlere ulaştırmak için e-Okul gerekmez. Listelerinizi Excel’den alır ya da elle yazarsınız.",
      ],
    },
    {
      kimlik: "gelemedigi-saat",
      soru: "Öğretmenin gelemediği günü ya da saati nasıl girerim?",
      yanit: [
        "“Öğretmenler” sekmesindeki “Müsaitlik” (kim ne zaman gelemiyor) tablosunda güne basın, sonra bütün günü ya da yalnız gelemediği saatleri kapatın. Çizelge oraya ders koymaz.",
      ],
      baglanti: { ad: "“Müsaitlik” tablosu", yol: "cizelge/ozellikler/#musaitlik" },
      ek: {
        ad: "Öğretmenlere gelemedikleri saatleri nasıl sorarsınız?",
        yol: "rehber/ogretmenden-gelemedigi-saatleri-isteme/",
      },
      ara: "boş gün boş gün vermek izin günü izinli gelemiyor gelmiyor raporlu müsait kapalı gün",
    },
    {
      kimlik: "ogretmen-ekleme",
      soru: "Yeni öğretmeni nasıl eklerim?",
      yanit: [
        "“Öğretmenler” sekmesinde “Yeni öğretmen” düğmesine basın, adını yazıp “Ekle” deyin. Listeniz Excel’deyse “Excel’den al” ile hepsini birden alırsınız.",
      ],
      ara: "öğretmen eklemek öğretmen ekle hoca eklemek kayıt",
    },
    {
      kimlik: "ders-saati",
      soru: "Ders saatlerini nasıl değiştiririm?",
      yanit: [
        "“Okul” sekmesinde ilk dersin saatini, kaç ders olduğunu, ders süresini ve teneffüsü yazarsınız. İstediğiniz güne ayrı saat verebilirsiniz.",
      ],
      baglanti: { ad: "Günler, saatler, tatiller", yol: "cizelge/ozellikler/#okul" },
      ara: "ders saatini değiştirmek zil saati başlangıç saati ders süresi",
    },
    {
      kimlik: "teneffus",
      soru: "Teneffüs ve öğle arasını nasıl ayarlarım?",
      yanit: [
        "“Okul” sekmesinde teneffüsün kaç dakika olduğunu yazarsınız. Öğle arasının hangi dersten sonra olacağını ve ne kadar süreceğini de orada seçersiniz.",
      ],
      baglanti: { ad: "Günler, saatler, tatiller", yol: "cizelge/ozellikler/#okul" },
      ara: "teneffüs öğle arası uzun ara yemek arası mola",
    },
    {
      kimlik: "blok-ders",
      soru: "Blok ders (iki ya da üç saat art arda) nasıl ayarlanır?",
      yanit: [
        "Dersi yazarken haftaya nasıl bölüneceğini seçersiniz; haftada 5 saatlik bir ders 2+2+1 diye bölünebilir. İki ya da üç saatlik ders aynı günde art arda konur.",
      ],
      ara: "blok ders ikili ders art arda saat dağılımı",
    },
    {
      kimlik: "ortak-yerler",
      soru: "Laboratuvar ya da spor salonu gibi ortak yerleri nasıl tanımlarım?",
      yanit: [
        "“Okul” sekmesinde “Derslikler”e yeri ekleyin ve “Tür” sütunundan türünü seçin. Sonra “Branşlar”da “Nerede” sütunundan o türü ya da dersliği seçin. Tek bir ders için “Dersi düzenle” penceresindeki “Nerede” kutusunu kullanın. Çizelge aynı dersliğe aynı saatte iki ders koymaz; yer yetmezse söyler.",
      ],
      baglanti: { ad: "Derslikler ve dersin yeri", yol: "cizelge/ozellikler/#derslik" },
      ara: "laboratuvar derslik salon spor salonu bilgisayar sınıfı atölye piyano odası ortak yer",
    },
  ],
};
