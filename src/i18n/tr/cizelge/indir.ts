// İndir sayfası. Ters tırnak arasındaki sözler sayfada `kod` olarak basılır; `{surum}` sıradaki sürümdür.
// "adim" sözleri yalnız yayımlanmış sürüm (ve indirme düğmesi) varken basılır.
import { cizelge } from "../../../lib/site";
import { siradakiSurum, yayinda } from "../../../veri/surum";
import { gelecekEki, surumeGore } from "./surum-sozu";

const uygulamaAlani = new URL(cizelge.uygulama).host;

export const indir = {
  seoBaslik: "İndir",
  seoAciklama: yayinda()
    ? "ASDers Çizelge’yi kurmadan tarayıcıda açın ya da Windows ve Linux bilgisayarınıza kurun. Windows uyarısı, Mac, yedek ve güncelleme de bu sayfada."
    : `ASDers Çizelge’yi kurmadan tarayıcıda açın; Windows ve Linux dosyaları ${siradakiSurum} sürümüyle gelecek. Windows uyarısı, Mac, yedek ve güncelleme de burada.`,
  baslik: "İndir",
  giris:
    "ASDers Çizelge’yi iki yoldan kullanırsınız. Kararsızsanız indirmeyin, tarayıcıda açın; isterseniz sonra kurarsınız.",
  surum: "Sürüm",
  bekliyor:
    "Kurulum dosyaları henüz yayında değil; {surum} sürümüyle gelecek. O zamana kadar Çizelge’yi bilgisayarınızda, tarayıcıda açın.",
  son: {
    baslik: "Şimdilik tarayıcıda açın",
    baslikYayinda: "Ya da önce tarayıcıda deneyin",
    baglanti: "İlk kez mi? Adım adım başlayın",
  },
  cihaz: {
    mac: "Mac kullanıyorsunuz: bu sayfada Mac için kurulum dosyası yok; Mac’te tarayıcıda açın.",
    telefon:
      "Telefondan ya da tabletten bakıyorsunuz: Çizelge bilgisayar ekranı için yapıldı. Bağlantıyı kendinize gönderin, bilgisayarınızda açın.",
  },
  yollar: {
    tarayici: {
      baslik: "Kurmadan tarayıcıda açın",
      /** Telefon ve tablette: açılacağı yer bilgisayardır. */
      baslikDokunma: "Bilgisayarınızda, kurmadan açın",
      metin: "Önerdiğimiz yol budur. Kurulum ve hesap istemez.",
    },
    kurulum: {
      baslik: "Bilgisayarınıza kurun",
      metin: `Bilgisayara kurulu Çizelge${gelecekEki} internet olmadan açılır ve yedeği kendiliğinden bir klasöre yazar.${surumeGore(" Yedeği unutmaktan çekiniyorsanız bunu seçin.", "")}`,
      bekliyor: "Windows kurulumu ({surum} ile gelecek)",
    },
  },
  atla: {
    etiket: "Sayfada atlayın",
    baglar: [
      { yol: "#windows", ad: "Windows" },
      { yol: "#mac", ad: "Mac" },
      { yol: "#linux", ad: "Linux" },
      { yol: "#telefon", ad: "Telefon ve tablet" },
    ],
    don: "Sayfanın başına dön",
  },
  icindekiler: "Bu sayfadaki bölümler",
  hangisi: {
    baslik: "Tarayıcıda mı açmalı, Windows’a mı kurmalı?",
    giris: "Tarayıcı, internete girdiğiniz uygulamadır: Chrome ya da Edge gibi.",
    sutunlar: ["Tarayıcıda", `Bilgisayara kurulu${gelecekEki}`],
    satirlar: [
      ["Kurulum", "Yok", "Dosya iner, kurarsınız"],
      ["İnternet", "İlk açılışta gerekir, sonra gerekmez", "Çalışırken gerekmez"],
      ["Programınız nerede durur", "O tarayıcının içinde", "Bilgisayarınızda"],
      [
        "Yedek",
        "Siz dosyaya kaydedersiniz. Chrome ve Edge’de bir yedek klasörü de seçebilirsiniz; tarayıcı izin isterse “İzin ver”e basmanız gerekir",
        "“Belgeler” klasöründeki “Ders Programı” klasörüne kendiliğinden yazılır",
      ],
      ["Sığmayan derse öneri", "Var", "Var; daha hızlı aranır"],
      [
        "Yeni sürüm (Çizelge’nin yenilenmiş hâli)",
        "“Yeni sürüm hazır” yazınca “Yenile”ye basarsınız",
        "“Güncellemeleri denetle”ye basarsınız, yeni sürümü indirip kurarsınız",
      ],
    ],
    not: "Tarayıcıdaki ve bilgisayara kurulu Çizelge birbirinin programını görmez. Geçmek için “Dosya” menüsünde “Başka bilgisayara götür…” düğmesine (yedek almanın düğmesi de budur) basıp dosyaya kaydedin, öbüründe “Dosyadan aç…” düğmesine basın. Aynı bilgisayarda geçerken de yol budur.",
  },
  /** Dosyalar yayımlanmadan kurulum anlatımının tamamı bu kapalı başlığın altındadır. */
  kapali: {
    baslik: "Kurulum dosyaları geldiğinde",
    giris:
      "Windows kurulumu, kurmadan çalışan dosyalar ve Linux dosyası {surum} sürümüyle gelecek. Nasıl olacağını şimdiden okumak isterseniz açın.",
  },
  windows: {
    baslik: "Windows bilgisayara kurma",
    once: "Kurarken Windows bir uyarı gösterebilir. Bunun nedeni, kurulum dosyamızda Windows’un tanıdığı bir imzanın henüz olmamasıdır. İmza, dosyayı kimin yaptığını gösteren bir onaydır. Uyarı çıkarsa “Daha fazla bilgi” yazısına, sonra “Yine de çalıştır” düğmesine basın.",
    anlatim:
      "Kurulum tek bir dosyadır: “Mozaik-Kurulum.exe”. Yönetici parolası istemez; kurulum penceresi yalnız Türkçedir.",
    adimlar: [
      "“Windows için indir” düğmesine basın. Dosya, dosyalarımızı koyduğumuz GitHub sitesindeki hesabımızdan iner (github.com/AlparslanSemiz/Mozaik).",
      "İnen “Mozaik-Kurulum.exe” dosyasına çift tıklayın.",
      "Ekrandaki adımları izleyin.",
    ],
    eskiAd:
      "Dosyaların adında “Mozaik” yazar, çünkü Çizelge’nin eski adı Mozaik’ti. Masaüstündeki ve Başlat menüsündeki simge de şimdilik bu adı taşır; lisans dosyasının adı .mozaik-lisans ile biter.",
    zararliSoru: "Bu dosya zararlı mı?",
    zararliCevap:
      "Dosyayı biz hazırlıyoruz; dosyalarımız GitHub’daki hesabımızdan (github.com/AlparslanSemiz/Mozaik) iner. İçiniz rahat değilse kurmayın, Çizelge’yi tarayıcıda açın.",
    zararliDugme: "Kuracaksanız yalnız bu sayfadaki bağlantıdan indirin.",
    ozet: "İndirdiğiniz dosyanın değişmediğini denetleyebilirsiniz: her dosyanın SHA-256 özeti (dosyanın parmak izi) “Bilgi işlem sorumlusu için” bölümünde yazar.",
    ozetBekliyor:
      "Sürüm yayımlanınca her dosyanın SHA-256 özeti (dosyanın değişmediğini gösteren parmak izi) “Bilgi işlem sorumlusu için” bölümünde yazacak.",
    kurumPc: "Kurumun bilgisayarı kurulumlara izin vermiyorsa Çizelge’yi tarayıcıda kullanın.",
  },
  mac: {
    baslik: "Mac kullanıyorsanız",
    metin:
      "Bu sayfada Mac için kurulum dosyası yok; Mac’te tarayıcıda açın. Chrome ya da Edge öneriyoruz.",
    safari:
      "Safari’de açılır, ama Safari’nin motoruyla yaptığımız denemelerde bazı şeyler çalışmadı. 7 gün uğramazsanız Safari ders programınızı silebilir; yedek klasörü de seçtirmez. Yine de Safari kullanacaksanız her çalışmadan sonra dosyaya kaydedin.",
  },
  telefon: {
    baslik: "Telefondan ya da tabletten bakıyorsanız",
    metin:
      "Telefon uygulamamız yok. Çizelge bilgisayar ekranı için yapıldı; bağlantıyı kendinize gönderin, bilgisayarınızda açın. Tablette dokunarak ders taşınabilir, ama gerçek bir iPad’de denemedik.",
  },
  baska: {
    baslik: "Başka yollar",
    giris: "Çoğu kişiye gerekmez. Bir nedeniniz varsa açın.",
  },
  kurmadan: {
    baslik: "Kurmadan çalışan Windows dosyası",
    metin:
      "“Mozaik.exe” kurulum istemez, çift tıklayınca ASDers Çizelge açılır. Aynı Windows uyarısı çıkabilir. Bu dosya da yedeği “Belgeler” klasöründeki “Ders Programı” klasörüne yazar. Sığmayan derse öneriyi bilgisayara kurulu Çizelge kadar hızlı aramaz. Açılmazsa kurulum dosyasını kullanın. “Mozaik.exe” dosyasını başka bilgisayara kopyalamak ders programınızı taşımaz.",
    dugme: "Kurmadan çalışan dosyayı indir",
  },
  tekDosya: {
    baslik: "“Mozaik.html” dosyası",
    metin:
      "“Mozaik.html” tek bir dosyadır; bilgisayarınızda durur, çift tıklayınca Çizelge tarayıcınızda açılır. Açmak ve çalışmak için internet gerekmez.",
    uyari:
      "Ders programınız bu dosyanın içine yazılmaz, dosyayı açtığınız tarayıcının içinde durur. Dosyayı USB belleğe kopyalayıp başka bilgisayarda açarsanız programınızı orada bulamazsınız. Taşımak için “Dosya” menüsünde “Başka bilgisayara götür…” düğmesine basıp ayrı bir dosya hazırlayın.",
    dugme: "“Mozaik.html” dosyasını indir",
  },
  linux: {
    baslik: "Linux kullanıyorsanız",
    metin: surumeGore(
      "Linux’ta Çizelge kurulmadan, tek bir dosyayla çalışır.",
      `Linux’ta Çizelge kurulmadan, tek bir dosyayla çalışacak${gelecekEki}.`,
    ),
    adim: "Dosyayı indirin, dosyanın özelliklerinden çalışmasına izin verin, sonra çift tıklayın.",
    ayrintiBaslik: "Teknik bilgi",
    ayrinti:
      "Dosya AppImage biçimindedir; 64 bit Intel ya da AMD işlemci ve glibc 2.35 ya da daha yenisi gerekir. .deb paketi yoktur. Çift tıklayınca açılmıyorsa FUSE paketi eksik olabilir: Ubuntu 24.04’te libfuse2t64, Ubuntu 22.04 ve Debian’da libfuse2, Fedora’da fuse-libs kurun.",
  },
  gerekenler: {
    baslik: "Bilgisayarım yeter mi?",
    maddeler: [
      "Tarayıcıda: güncel bir Chrome ya da Edge. Firefox’ta da açılır, ama yedek klasörü seçilemez.",
      `Bilgisayara kurulu Çizelge’de${gelecekEki}: Windows ölçeği %100 iken ekran çözünürlüğü (ekrandaki nokta sayısı) en az 1024 × 640 olmalı.`,
      "Hangi eski Windows sürümlerinde çalıştığını henüz söyleyemiyoruz. Bilgisayarınız eskiyse önce tarayıcıda açın; orada çalışıyorsa kurmanız gerekmez.",
    ],
  },
  yedek: {
    baslik: "Programınız nerede durur, yedeği nerede?",
    sutunlar: ["Program nerede", "Yedek nasıl alınır"],
    satirlar: [
      [
        "Tarayıcı",
        "O bilgisayardaki o tarayıcının içinde",
        "“Başka bilgisayara götür…” ile dosyaya kaydedersiniz. Chrome ve Edge’de ayrıca “Programlarım…” ekranında “Yerini değiştir…”, sonra “Klasör seç…” deyin: bütün programlar oraya yazılır, son 10 günün yedeği durur. Tarayıcı izni yeniden sorarsa “İzin ver”e basın; basmazsanız klasöre yazılmaz",
      ],
      [
        `Bilgisayara kurulu${gelecekEki}`,
        "Bilgisayardaki kullanıcı hesabınızda",
        "“Belgeler” klasöründeki “Ders Programı” klasörüne kendiliğinden yazılır",
      ],
      ["“Mozaik.html” dosyası", "Dosyayı açtığınız tarayıcının içinde", "Tarayıcıdaki gibi"],
    ],
    uyari:
      "Tarayıcının geçmişini site verileriyle (sitelerin bilgisayarınızda tuttuğu kayıtlarla) birlikte silerseniz içindeki ders programı da silinir. Tarayıcının gizli penceresinde hazırladığınız ders programı, pencereyi kapatınca silinir.",
    telefonUyarisi:
      "Yedek dosyasında öğretmenlerin adları ve telefon numaraları da bulunur; e-postayla gönderirken ya da paylaşırken buna dikkat edin.",
    baglanti: "Programım kayboldu, geri gelir mi?",
  },
  guncelleme: {
    baslik: "Yeni sürüm nasıl gelir?",
    maddeler: [
      "Tarayıcıda “Yeni sürüm hazır” yazınca “Yenile”ye basın; açık duran sayfa kendiliğinden yenilenmez.",
      `Bilgisayara kurulu Çizelge’de ve Linux dosyasında${gelecekEki} “Ayarlar” menüsünden “Hakkında”yı açıp “Güncellemeleri denetle” düğmesine basın. Yeni sürüm varsa “Yeni sürümü indir”, sonra “Şimdi kur” ya da “Şimdi yeniden başlat” düğmesine basın.`,
    ],
    tekDosya: "“Mozaik.html” dosyasını kullanıyorsanız yenisini bu sayfadan indirirsiniz.",
    tekDosyaBekliyor: "“Mozaik.html” dosyasının yeni sürümü de bu sayfada yayımlanacak.",
    uyari:
      "Önce programınızı dosyaya kaydedin. Yeni sürümde kaydettiğiniz dosya, eski sürümde açılmaz; bütün bilgisayarlarınızı birlikte güncelleyin.",
    degisen: "Son sürümde ne değişti?",
  },
  bt: {
    baslik: "Bilgi işlem sorumlusu için",
    giris:
      "Kurulumdan önce sorulan teknik bilgiler. Kendi bilgisayarınıza kuruyorsanız okumanız gerekmez.",
    ac: "Teknik bilgileri gösterin",
    imza: `İmza: Windows dosyaları${gelecekEki} imzasızdır, SmartScreen uyarı verir.`,
    ozet: "{ad}, SHA-256: {sha256}. PowerShell’de `Get-FileHash` ile karşılaştırabilirsiniz.",
    maddeler: [
      `Kurulum${gelecekEki}: yalnız o Windows kullanıcısı için kurulur, yönetici hakkı istemez.`,
      `Veri${gelecekEki}: çalışma kaydı \`%LOCALAPPDATA%\\com.dersprogrami.arac\` altında, yedek “Belgeler” klasöründeki “Ders Programı” klasöründedir. Yedek .json dosyasıdır ve içinde öğretmenlerin adları ve telefon numaraları bulunabilir; paylaşılan klasöre koyarken buna göre davranın.`,
      `Kaldırma${gelecekEki}: Çizelge kaldırılınca çalışma kaydı ve yedekler yerinde kalır. Silmek isterseniz bu iki klasörü elle silersiniz.`,
      `Ağ, bilgisayara kurulu Çizelge (Windows)${gelecekEki}: yalnız “Güncellemeleri denetle”ye basılınca github.com’a bağlanır, indirme githubusercontent.com’a yönlenir. Bilgisayarda Microsoft WebView2 yoksa kurulum onu Microsoft’tan indirir. WhatsApp ve e-posta düğmeleri ilgili programı ya da siteyi açar. Lisans internetsiz doğrulanır.`,
      `Ağ, tarayıcıda açılan sürüm: \`${uygulamaAlani}\` adresinden açılır ve yeni sürüm var mı diye aynı adrese bakar. Ziyaretler çerezsiz Cloudflare Web Analytics ile sayılır (static.cloudflareinsights.com): açılan sayfa, nereden gelindiği, tarayıcı ve ülke. Ders programı gönderilmez.`,
      `Ağ, “Mozaik.html” dosyası${gelecekEki}: kendiliğinden hiçbir adrese bağlanmaz.`,
      `Linux dosyası (AppImage)${gelecekEki}: yedek “Belgeler” klasöründeki “Ders Programı” klasörüne yazılır. Güncelleme “Güncellemeleri denetle” ile yapılır, ağa o zaman bağlanır. Kaldırmak için indirdiğiniz dosyayı silersiniz; yedek klasörü yerinde kalır.`,
      "Ortak çalışma: sunucu, kullanıcı hesabı ve yetki yoktur. İki bilgisayar aynı klasöre yazarsa Çizelge çakışmayı fark eder, iki hâli de saklar ve hangisiyle devam edeceğinizi sorar.",
    ],
  },
};
