// KVKK aydınlatma metni; yalnız Türkçedir (6698 sayılı Kanun md. 10). Maddeler 27 Aralık 2026'da
// mevzuat.gov.tr'deki güncel metinle karşılaştırıldı. Hukukçu gözünden geçmedi (RISKS.md).
// Gerçekte yapılmayan bir şey yazılmaz: form, posta, sunucu kaydı ya da uygulamanın verisi değişince bu metin de değişir.
export const kvkk = {
  bagi: "KVKK",
  uzunAd: "KVKK aydınlatma metni",
  seoBaslik: "KVKK aydınlatma metni",
  seoAciklama:
    "ASDers’e ulaşan kişisel bilgileri neden aldığımız, kime gittiği, hangi hukuki sebebe dayandığı ve bilgileriniz üzerindeki haklarınız.",
  baslik: "KVKK aydınlatma metni",
  ozet: "6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 10. maddesi, kişisel bilgilerinizi neden ve nasıl kullandığımızı size anlatmamızı ister. Bu sayfa onun için yazıldı.",
  bolumler: [
    {
      baslik: "Kim sorumlu?",
      metin:
        "Bize ulaşan kişisel bilgilerden, ASDers’i kuran Adem Semiz ve Alparslan Semiz birlikte sorumludur. Kanun buna “veri sorumlusu” der: bilgilerinizin neden ve nasıl kullanılacağına karar veren. Bize {eposta} adresinden ulaşabilirsiniz.",
    },
    {
      baslik: "Hangi bilgileri alırız?",
      metin: "Yalnız sizin gönderdikleriniz ve sitenin çalışması için gereken teknik bilgiler:",
      maddeler: [
        "Form ya da e-posta gönderirseniz: adınız, e-posta adresiniz ya da telefonunuz, mesajınız; yazdıysanız kurumunuz, eklediyseniz dosyalarınız.",
        "Lisans alırsanız: kurumunuzun adı, yetkili kişinin adı, iletişim ve fatura bilgileri.",
        "Çizelge’de hesap açar ya da bulut yedeğini kurarsanız: e-posta adresiniz, kurumunuzun ve bilgisayarlarınızın adı, lisans bilginiz ve programlarınızın şifreli kopyası. Şifreyi yalnız sizin parolanız ya da kurtarma kâğıdınız açar; biz içini okuyamayız.",
        "Öğretmene telefon bağlantısı verilirse: o öğretmenin haftalık programının şifreli kopyası. Öğretmen e-postasıyla girerse adresini tanımak için adresin şifreli bir özetini tutarız. Okulun ortak bağlantısından girerse yazdığı ad ve e-posta, kurumu yanıt verene kadar bizde durur.",
        "Çizelge’nin içinden bize not gönderirseniz: yazdığınız not ve bıraktıysanız iletişim bilginiz.",
        "Siteyi ya da Çizelge’yi tarayıcıda açarsanız: internet adresiniz (IP), tarayıcı bilginiz ve hangi sayfayı ne zaman açtığınız.",
      ],
    },
    {
      baslik: "Neden kullanırız, neye dayanırız?",
      metin:
        "Her iş için Kanun’un 5. maddesinin 2. fıkrasındaki bir sebebe dayanırız; hangi bent olduğunu parantez içinde yazdık. Bilgilerinizi satmayız, reklam için kullanmayız.",
      maddeler: [
        "Lisans isteğinizi karşılamak: sözleşmenin kurulması ve yerine getirilmesi için gerekli olması (c bendi). Kurumunuz adına yazıyorsanız haklı ihtiyacımız (f bendi).",
        "Öbür sorularınızı yanıtlamak, istediyseniz Çizelge açılınca size haber vermek: haklı ihtiyacımız, kanundaki adıyla meşru menfaat (f bendi).",
        "Hesabınızı, bulut yedeğini, bilgisayarlarınızın aynı kalmasını ve telefon bağlantılarını çalıştırmak: sözleşmenin yerine getirilmesi için gerekli olması (c bendi). Öğretmenlerin bilgilerini kurumun adına işleriz; hangi sebebe dayanıldığına kurum karar verir.",
        "Giriş kodu göndermek ve hesapları kötü kullanıma karşı korumak: haklı ihtiyacımız (f bendi).",
        "Fatura kesmek ve kaydını saklamak: yasanın bizden istemesi (ç bendi).",
        "Siteyi ve formu robotlara ve saldırılara karşı korumak: haklı ihtiyacımız (f bendi).",
        "Bir anlaşmazlıkta hakkımızı korumak: bunun için gerekli olması (e bendi).",
      ],
    },
    {
      baslik: "Nasıl toplarız?",
      metin:
        "Elektronik yolla: siz formu gönderince, bize e-posta yazınca, siteyi veya Çizelge’yi tarayıcıda açınca ya da Çizelge’de hesabı, bulut yedeğini veya telefon bağlantılarını kullanınca. Bu site bilgisayarınıza çerez bırakmaz.",
    },
    {
      baslik: "Kime gider?",
      metin:
        "Siteyi, robot denetimini ve formdan gelen mesajın e-posta kutumuza iletilmesini ABD’li Cloudflare şirketi yürütür. E-posta kutumuzu tutan hizmetin bilgisayarları da yurt dışında olabilir. Yani bilgileriniz bu işler için yurt dışına gidebilir. Fatura kesilirken bilgileriniz fatura ve muhasebe işini yapanlara da gidebilir. Yasanın yetki verdiği kurumlar isterse onlara veririz.",
      maddeler: [
        "Çizelge’nin sunucusu Almanya’dadır. Sunucuya giden istekler Cloudflare’in ağından geçer: Cloudflare internet adresinizi, lisans bilginizi ve bize yazdığınız notu teknik olarak görebilir, şifreli programlarınızın içini göremez. Şifreli güvenlik kopyaları da Cloudflare’in Avrupa Birliği’ndeki deposunda durur.",
        "Giriş kodlarını Fransız şirketi Brevo gönderir; e-posta adresiniz ve kod oradan geçer.",
        "Öğretmenin bağlantısını WhatsApp ile siz gönderirseniz, bağlantı WhatsApp’tan geçer. Bağlantıyı ele geçiren, o öğretmenin haftasını görebilir; bağlantıyı Çizelge’den istediğiniz an kapatabilirsiniz.",
      ],
    },
    {
      baslik: "Ne kadar saklarız?",
      metin:
        "Mesajınızın sitede bir kopyası kalmaz, e-posta kutumuzda durur. İşi bitince sileriz; isterseniz daha önce de sileriz. Lisans kaydınızı lisansınız sürdükçe, faturaları yasanın istediği süre boyunca saklarız. Sitenin teknik kayıtlarını Cloudflare kısa bir süre tutar, sonra kendiliğinden siler.",
      maddeler: [
        "Bulut yedeği: son iki günün bütün hâlleri, 30 güne kadar her günün, 12 aya kadar her ayın sonuncusu. Sildiğiniz yedeği 30 gün içinde geri alabilirsiniz, sonra silinir.",
        "Öğretmen bağlantısı: siz kapatınca hemen, yenilenmezse 120 gün sonra çalışmaz olur. Şifreli kopyası bundan sonra 30 gün içinde silinir.",
        "Öğretmenin yanıtlanmayan giriş isteği: 7 gün.",
        "Çizelge’nin içinden gönderdiğiniz not: en çok bir yıl.",
        "Silinen bilgiler, sunucumuzun şifreli güvenlik kopyalarında yaklaşık 12 ay daha kalabilir.",
      ],
    },
    {
      baslik: "Çizelge’ye yazdıklarınız",
      metin:
        "ASDers Çizelge’ye yazdığınız öğretmen ve sınıf adları, telefonlar ve ders programı kendi bilgisayarınızda durur, bize kendiliğinden gelmez. Bulut yedeğini ya da telefon bağlantılarını siz kurarsanız şifrelenip sunucumuza gönderilir; bunları kurumunuzun adına saklarız, kanundaki adıyla “veri işleyen” oluruz. Yedek dosyanızı bize siz gönderirseniz içindeki adlar ve telefonlar da gelir. Bu bilgilerin veri sorumlusu okulunuz ya da kurumunuzdur; öğretmenlerinizi bilgilendirmek de ona düşer.",
    },
    {
      baslik: "Haklarınız",
      metin: "Kanun’un 11. maddesine göre bize başvurup şunları isteyebilirsiniz:",
      maddeler: [
        "Bizde kişisel bilginiz olup olmadığını öğrenmek, varsa ayrıntısını sormak.",
        "Neden kullandığımızı ve amacına uygun kullanıp kullanmadığımızı öğrenmek.",
        "Yurt içinde ya da yurt dışında kime verdiğimizi bilmek.",
        "Eksik ya da yanlışsa düzeltilmesini istemek.",
        "Kanun’un 7. maddesindeki koşullarda silinmesini ya da yok edilmesini istemek.",
        "Düzeltmenin ya da silmenin, bilgiyi verdiğimiz kişilere de bildirilmesini istemek.",
        "Yalnız otomatik sistemlerle yapılan bir incelemeden aleyhinize çıkan sonuca itiraz etmek.",
        "Kanuna aykırı kullanımdan zarar gördüyseniz zararınızın giderilmesini istemek.",
      ],
    },
    {
      baslik: "Nasıl başvurursunuz?",
      metin:
        "{eposta} adresine adınızı ve ne istediğinizi yazın. En kısa sürede, en geç otuz gün içinde ücretsiz yanıtlarız; işin ayrıca bir maliyeti olursa Kişisel Verileri Koruma Kurulu’nun belirlediği ücret alınabilir. Yanıtımız size yetmezse bu Kurul’a şikâyet edebilirsiniz.",
    },
  ],
  tarih: "Bu metni en son 30 Aralık 2026’da güncelledik.",
};
