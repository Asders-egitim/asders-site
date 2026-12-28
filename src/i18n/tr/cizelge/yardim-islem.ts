// Yardım: "Dizme ve kurallar", "Yazdırma ve gönderme", "Lisans ve ödeme" soruları.
import { lisans, sureBitince } from "./lisans";
import type { YardimBolumu } from "./yardim-tip";

export const dizme: YardimBolumu = {
  kimlik: "dizme",
  baslik: "Dizme, kurallar ve günlük işler",
  sorular: [
    {
      kimlik: "hepsi-yerlesir-mi",
      soru: "Bütün dersler kendiliğinden dizilir mi?",
      yanit: [
        "Kapalı saatler ve kurallar yer bırakıyorsa çoğunlukla evet, ama buna söz veremeyiz. Çok sıkışık haftada bazı dersler dizilmeyebilir. O zaman Çizelge kaç ders saatinin dizilmediğini yazar; bulabilirse nedenini ve neyi değiştirirseniz sığacağını gösterir.",
      ],
    },
    {
      kimlik: "dersler-sigmiyor",
      soru: "Dersler sığmıyor, bazıları dizilmedi.",
      yanit: [
        "Çizelge bir öneri bulduysa ona bakın; öneri uygulanınca haftanın nasıl olacağını görür, beğenmezseniz geri alırsınız. Sonra sırayla şunları denetleyin:",
      ],
      maddeler: [
        "Öğretmenin vereceği ders saati, gelebildiği saatten çok mu?",
        "Sınıfın haftalık ders saati, açık saatinden çok mu?",
        "“Şart” dediğiniz kurallardan “Mümkünse” yapabileceğiniz var mı?",
        "Aynı dersliği ya da derslik türünü çok ders mi istiyor?",
      ],
      son: "Düzelttikten sonra “Kalanı diz”e yeniden basın.",
    },
    {
      kimlik: "elle-degistirme",
      ara: "taşırım taşımak nasıl taşırım yerini değiştirmek sürükleme",
      soru: "Dizilen programı elle değiştirebilir miyim?",
      yanit: [
        "Evet. Dersi sürükleyip başka saate götürürsünüz; uygun saatler işaretlenir, dersin konamayacağı yerde nedeni yazar. Dolu bir saate bırakırsanız ve kurallar izin verirse Çizelge “Dersler yer değiştirsin mi?” diye sorar. “Yer değiştir” derseniz ikisi de sabitlenir. Elle koyduğunuz ders de sabitlenir. Çizelge’yi kapatmadan “Geri al” ile son 30 işlemi geri alabilirsiniz.",
      ],
    },
    {
      kimlik: "yanlis-bastim",
      soru: "Yanlış bir yere basarsam ne olur?",
      yanit: [
        "“Geri al” düğmesine basın; Çizelge açıkken, aynı gün içinde son 30 işlem geri alınır. Sildiğiniz program 30 gün “Silinenler”de durur. Üzerinde çalıştığınız son 7 günden birine de “Eski hâllerine bak…” ile dönersiniz.",
        "Alışmak için önce “Örnek okula bak” ile denerseniz kendi bilgileriniz karışmaz.",
      ],
      baglanti: { ad: "Programım kayboldu, geri gelir mi?", yol: "cizelge/yardim/#kayip-program" },
      ara: "yanlış yanlışlıkla sildim siliyor bozuldu bozdum bozulur geri al geri alma hata korkuyorum",
    },
    {
      kimlik: "ogretmen-degisti",
      soru: "Öğretmenin günü değişti, baştan mı dizeceğim?",
      ara: "öğretmen ayrıldı değişti gitti yeni öğretmen geldi günü değişti baştan",
      yanit: [
        "Hayır. Öğretmenin sayfasında “Müsaitliği değiştir” ile yeni kapalı saatleri işaretleyip “Başka saate diz” düğmesine basın: Çizelge yalnız o saatlerde kalan dersleri açık ve boş saatlere taşır. Sabit dersler, elle koyduklarınız da, yerinde kalır.",
        "Öğretmen ayrıldıysa dersi yeni öğretmene aktarın: ona uyan saatler yerinde kalır, uymayanlar dizilmeyen derslere döner.",
      ],
      baglanti: {
        ad: "Öğretmen değişince ders programı nasıl düzeltilir?",
        yol: "rehber/ogretmen-degisince-ders-programi/",
      },
    },
    {
      kimlik: "deneme-saati",
      soru: "Deneme sınavı ve soru çözüm saatlerini nasıl ayırırım?",
      yanit: [
        "Soru çözüm için öğretmenin sayfasında “Daha fazla”ya, sonra “Ek saatler…”e basın. “Ekle” deyip günü, ders saatini ve adını seçin. O saate ders konmaz; saat öğretmen kâğıdında görünür, sınıf kâğıdında görünmez.",
        "Çizelge deneme saati planlamaz ve öğrenciye etüt yazmaz. Her hafta yapılan deneme için sınıfın sayfasında “Müsaitliği değiştir” ile o saati kapatın.",
      ],
      baglanti: {
        ad: "Deneme, soru çözüm ve etüt saatleri",
        yol: "cizelge/ozellikler/#deneme-etut",
      },
    },
    {
      kimlik: "grup-bitti",
      soru: "Bir sınıf bitti, yenisi açıldı. Ne yapacağım?",
      yanit: ["Öbür derslerin yeri değişmesin istiyorsanız sırayla:"],
      maddeler: [
        "Programınızı dosyaya kaydedin.",
        "“Program” sekmesinde “Daha fazla”dan “Bütün dersleri sabitle” deyin.",
        "Biten sınıfı silin, yeni sınıfı ve derslerini ekleyin.",
        "“Kalanı diz” düğmesine basın; sabitlenen dersler yerinde kalır.",
        "İşiniz bitince “Daha fazla”dan “Sabitlenen dersler…”i açıp “Hepsinin sabitliğini kaldır” deyin. Kaldırmazsanız “Baştan diz” ve “Başka saate diz” bu dersleri oynatmaz.",
      ],
      ara: "yeni grup grup dersi sınıf kapandı",
    },
    {
      kimlik: "ogretmen-gelmedi",
      soru: "Öğretmen bugün gelmedi, ne yapacağım?",
      yanit: [
        "“Bugün” sekmesinde adına basarsınız. Boş kalan her ders için girebilecek öğretmenler, nedeniyle birlikte sıralanır. Seçtikten sonra günün listesini siz gönderirsiniz. Haftalık program değişmez.",
      ],
      ara: "yerine kim girecek gelemiyor gelmiyor gelmedi hoca gelmedi izin günü izinli raporlu hasta vekil",
    },
    {
      kimlik: "onceden-izin",
      soru: "Öğretmen ileriki bir gün gelemeyeceğini bildirdi, bugünden girebilir miyim?",
      yanit: [
        "Evet. “Bugün” sekmesinde tarihi o güne getirin (oklarla, haftanın günlerinden ya da üstteki tarih düğmesiyle), sonra öğretmenin adına basın. O günkü derslere girecekleri önceden seçersiniz. Haftalık program değişmez.",
      ],
      ara: "izin günü izinli raporlu mazeret yerine kim gelemiyor gelmiyor vekil",
    },
    {
      kimlik: "tek-hafta",
      soru: "Yalnız bu haftaya özel bir değişiklik yapabilir miyim?",
      yanit: [
        "Aynı gün içinde evet: “Bugün” sekmesinde o günü seçip dersin yerine birini koyar, dersi boş geçirir ya da “Bir dersi değiştir…” ile başka saate alırsınız.",
        "Bir dersi yalnız bu haftalığına başka güne taşıyamazsınız. Bunun için “Programlarım” ekranında “Daha fazla”, sonra “Kopyasını çıkar…” deyip kopyayı değiştirebilirsiniz; asıl programınız olduğu gibi kalır.",
      ],
      ara: "geçici telafi bir haftalık",
    },
    {
      kimlik: "baska-kurum",
      soru: "Bir öğretmenim başka kurumda da çalışıyor.",
      yanit: [
        "Oradaki saatlerini öğretmenin sayfasında “Müsaitliği değiştir” ile kapatın, o saatlere ders konmaz. Çizelge öbür kurumun programını göremez; saatleri değişirse öğretmenin size söylemesi gerekir.",
      ],
      ara: "başka kursta da çalışan öğretmen yarı zamanlı iki yerde",
    },
    {
      kimlik: "bos-saat",
      soru: "Öğretmenin boş saatini sınırlayabilir miyim?",
      yanit: [
        "Evet, “Mümkünse” olarak. “Program” sekmesinde “Kurallar”ı açıp “Öğretmenler dersler arasında az beklesin” kuralını işaretleyin. Kuralın adına basıp sayıyı seçin, örneğin günde en çok 1 boş saat.",
        "Çizelge boş saatleri azaltmaya çalışır ve kurala uymayan yerleri gösterir. Bu kural “Şart” yapılamaz, boş saatsiz program sözü de vermeyiz.",
      ],
    },
    {
      kimlik: "klavye",
      soru: "Klavyeyle ve ekran okuyucuyla kullanılır mı?",
      yanit: [
        "Klavyeyle kullanılır: dersi T tuşuyla alır, ok tuşlarıyla götürür, Enter ile bırakır, P ile sabitlersiniz. Ders sabitse T’den önce P ile sabitliğini kaldırın. “?” tuşuna basınca bütün tuşların listesi açılır. Düğmeleri ve ekrandaki uyarıları, ekran okuyucunun (ekranı sesli okuyan program) söyleyebileceği biçimde hazırladık. Ama gerçek bir ekran okuyucuyla henüz denemedik. Kullanıyorsanız 7 günlük denemede bakın ve bize yazın.",
      ],
      baglanti: { ad: "Tuşlar ve görünüm ayarları", yol: "cizelge/ozellikler/#klavye" },
      ara: "büyütme büyütmek yakınlaştırma",
    },
  ],
};

export const yazdirmaVeGonderme: YardimBolumu = {
  kimlik: "yazdirma-ve-gonderme",
  baslik: "Yazdırma ve gönderme",
  sorular: [
    {
      kimlik: "ogretmene-gonderme",
      soru: "Programı öğretmenlere nasıl ulaştırırım?",
      yanit: [
        "Kâğıda basar ya da PDF olarak gönderirsiniz. “Yazdır ve gönder” sekmesinde “Gönder”e geçin. Telefon numarası ya da e-posta adresi yazılı öğretmenin satırındaki WhatsApp ya da E-posta düğmesine basın. Çizelge PDF’yi kaydeder, sohbeti ya da e-postayı açar; dosyayı siz ekleyip gönderirsiniz. “Sırayla gönder” öğretmenleri tek tek getirir.",
        "Bilgisayarınızda WhatsApp uygulaması ya da WhatsApp Web açık olmalıdır.",
      ],
    },
    {
      kimlik: "veliye",
      soru: "Programı velilere nasıl ulaştırırım?",
      yanit: [
        "“Yazdır ve gönder” sekmesinde “Gönder”e geçip sınıfın satırındaki “A4 PDF” düğmesine basın. Çizelge PDF’yi kaydeder, veliye siz gönderirsiniz.",
        "Velilere kendiliğinden ileti gitmez, veli bilgisi de tutulmaz.",
      ],
      ara: "veli öğrenci sınıf kâğıdı PDF",
    },
    {
      kimlik: "whatsapp-grubu",
      soru: "WhatsApp grubuna tek dosya atabilir miyim?",
      yanit: [
        "Evet, bütün kurumun tek sayfalık programıyla. “Bir kâğıtta” altında “Çarşaf”ı seçin. Bunun hazır bir “A4 PDF” düğmesi yoktur: “Yazdır” düğmesine basın, yazıcı penceresinde “PDF olarak kaydet” seçeneğini işaretleyin. Çıkan dosyayı gruba siz eklersiniz.",
      ],
    },
    {
      kimlik: "yalniz-degisen",
      soru: "Program değişti, herkese yeniden mi göndereceğim?",
      yanit: [
        "Hayır. Programı daha önce ASDers Çizelge’den gönderdiyseniz, o günden beri programı değişen öğretmenleri seçip yalnız onların kâğıdını basar ya da yalnız onlara gönderirsiniz. Kâğıda basıp elden verdikleriniz ve sınıflar bu ayrıma girmez. “Geçerli olduğu tarih” kutusunu doldurun ki eski kâğıtla karışmasın.",
      ],
    },
    {
      kimlik: "yazdirma",
      soru: "Kâğıda sığmıyor ya da renksiz çıkıyor.",
      yanit: [
        "“Yazdır ve gönder” sekmesinde kişi kâğıdı için “Bir kâğıtta” altından 1’i seçin. “Çarşaf”ta “Kâğıt boyu” için “A3 yatay” seçin. Yazıcı penceresinde de aynı kâğıt boyu ve yönü seçili olsun; Safari’de bunu elle seçmeniz gerekir. Renk çıkmıyorsa “Renk” altında “Siyah beyaz”ın seçili olmadığına bakın. Yine olmazsa “Gönder”deki tabloda “A4 PDF” deyip PDF’yi yazdırın.",
      ],
      ara: "yazdıramıyorum yazıcı basmıyor çıktı alamıyorum",
    },
    {
      kimlik: "pdf-resim",
      soru: "PDF yerine resim gönderebilir miyim?",
      yanit: [
        "Çizelge resim dosyası hazırlamaz, PDF hazırlar. PDF WhatsApp’ta dosya olarak eklenir ve telefonda açılır.",
      ],
    },
  ],
};

export const lisansVeOdeme: YardimBolumu = {
  kimlik: "lisans-ve-odeme",
  baslik: "Lisans ve ödeme",
  sorular: [
    {
      kimlik: "fiyat",
      soru: "Lisans kaç para, nasıl ödenir?",
      yanit: [
        "Lisans ücretli ve bir yıllıktır. Fiyatı şimdilik sitede belirtmiyoruz. Lisans sayfasından yazın; Alparslan Semiz size fiyatı ve nasıl ödeneceğini yazar, fatura ve belge sorularınızı yanıtlar. Yazmak sizi bağlamaz.",
      ],
      baglanti: { ad: "Lisans için yazın", yol: "cizelge/lisans/#yaz" },
      ara: "lisans ne kadar fiyat ücret kaç lira kaç para ödeme",
    },
    {
      kimlik: "deneme",
      soru: "Deneme nasıl işliyor?",
      yanit: [
        "Kendi bilgilerinizi girdiğiniz ya da dosyadan aldığınız ilk günden başlayarak 7 gün boyunca her şeyi kullanabilirsiniz. Açıp gezmek süreyi başlatmaz. “Örnek okula bak” süreyi başlatmaz; “Örnek okulu yükle” başlatır. Hesap açmanız, kart bilgisi vermeniz gerekmez.",
        sureBitince,
      ],
      baglanti: { ad: "Süre bitince ne olur?", yol: "cizelge/lisans/#sure-bitince" },
    },
    {
      kimlik: "lisans-bitti",
      soru: "Süre bitince programım silinir mi?",
      yanit: [
        `Hayır. ${sureBitince}`,
        "Programlarınızı dosyaya kaydedebilirsiniz. Kaydettiğiniz dosyayı ve eski hâli de yalnız bakmak için açarsınız.",
      ],
      baglanti: {
        ad: "Açık kalanlar ve lisans gerektirenler",
        yol: "cizelge/lisans/#sure-bitince",
      },
      ara: "deneme süresi bitti süre doldu lisans süresi bitince",
    },
    {
      kimlik: "lisans-yukleme",
      soru: "Lisans dosyasını nasıl yüklerim?",
      yanit: [
        "“Ayarlar ve yardım” düğmesine basın, “Lisans” bölümünde “Lisans dosyası yükle…” deyin ve size gönderdiğimiz dosyayı seçin; adı .cizelge-lisans ile biter. İnternet gerekmez. Dosya kaybolursa bize yazın.",
      ],
      baglanti: { ad: "Adım adım", yol: "cizelge/lisans/#yukleme" },
    },
    {
      kimlik: "kac-bilgisayar",
      ara: "kaç bilgisayar kaç bilgisayarda kullanılır",
      soru: "Lisansı evdeki bilgisayarda da kullanabilir miyim?",
      yanit: [
        "Lisansın kaç bilgisayarı kapsadığını fiyatla birlikte söylüyoruz. Evdeki bilgisayarda da kullanacaksanız lisans isterken yazın. Dosya her bilgisayara ve her tarayıcıya ayrı yüklenir.",
      ],
    },
    {
      kimlik: "kim-yapiyor",
      soru: "ASDers Çizelge’yi kim yapıyor?",
      yanit: [
        "Bir öğretmen ve idareci ile yazılımcı oğlu. Adem Semiz ders programı işini bilir, Alparslan Semiz ASDers Çizelge’yi buna göre geliştirir. Yazarsanız mesajınızı Alparslan Semiz yanıtlar.",
      ],
      ara: "kimsiniz geliştirici firma şirket kurucu",
    },
    {
      kimlik: "asders-birakirsa",
      soru: "ASDers bu işi bırakırsa ne olur?",
      yanit: [
        lisans.birakirsa.metin,
        lisans.birakirsa.tarayici,
        "Kâğıt, PDF ve Excel çıktınızı süre bitmeden alın.",
      ],
    },
  ],
};
