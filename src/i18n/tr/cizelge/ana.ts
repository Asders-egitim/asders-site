// Ana sayfa. Metin sitenin metin belgesinden (ikinci sürüm, bölüm 1) gelir; ikinci denetim turunda
// kısaltıldı ve düzeltildi. Görsellerin sözleri gorseller.ts dosyasındadır.
// Sekme başlığı ve açıklaması belgeden kısadır: SEO kapısı 60 ve 160 harfle sınırlar.
import { okulKapsami, uygunDegil, yapmaz } from "./yapmaz";

export const ana = {
  seoBaslik: "Dershane ve kurs ders programı hazırlama",
  seoAciklama:
    "ASDers Çizelge; kurs, dershane ve etüt merkezinin ders programını dizer. Bir öğretmeni aynı saatte iki sınıfa koymaz. 7 gün deneyin, hesap gerekmez.",
  ilkEkran: {
    baslik: "Dershane ve kurs programını ASDers Çizelge dizsin",
    /** Geniş ekranda tek satırdır (en çok 80 harf); denemenin sözü de öyle. */
    alt: "Öğretmenlerin gelemediği saatleri yazın; kimse aynı saatte iki sınıfa konmaz.",
    /** Bilgisayarda düğmenin yanında durur: deneme ne zaman başlar, sonrası ne. */
    guven: "7 gün deneme, bilgilerinizi girince başlar; sonrası ücretli.",
    /** Dokunmatikte uygulama açılmaz: bilgisayara gönderilir. */
    guvenDokunma:
      "Bilgisayarda 7 gün deneyin; hesap ve kart gerekmez. Sonrası yıllık, ücretli lisans.",
    fiyat: "Lisans ve ücret",
    acilir: "Kurmadan, Chrome gibi bir tarayıcıda açılır.",
    telefon: "Çizelge bilgisayar ekranı için yapıldı.",
  },
  /** Örneğin hemen altı: üç özet kutu, sürüm notu ve kurum türüne göre altı kısa yanıt. */
  ornekOzet: {
    baslik: "Kısaca",
    kutular: [
      {
        baslik: "Kime uyar",
        metin: `Haftalık sabit grup dersi veren kurs, dershane ve etüt merkezine uyar. ${okulKapsami} Laboratuvar gibi ortak yerler dersine bağlanır.`,
        baglar: [{ ad: "Kimlere uyar, kimlere uymaz?", yol: "yardim/#uyar-mi" }],
      },
      {
        kimlik: "programiniz-sizde",
        baslik: "Programınız sizde kalır",
        metin:
          "Ders programınız, öğretmen adları ve telefon numaraları bilgisayarınızda durur, bize gelmez. Tarayıcının site verilerini silerseniz programınız da silinir; yedek alın.",
        baglar: [{ ad: "Yedek nasıl alınır?", yol: "yardim/#yedek" }],
      },
      {
        kimlik: "deneme-ve-lisans",
        baslik: "Deneme ve ücret",
        metin:
          "7 günlük deneme, kendi bilgilerinizi girdiğiniz ilk gün başlar; bu sürede her şey açıktır. Süre bitince programınız silinmez; açıp bakabilirsiniz. Değiştirmek, yazdırmak, PDF almak ve göndermek için bir yıllık, ücretli lisans gerekir.",
        baglar: [
          { ad: "Lisans için yazın", yol: "lisans/#yaz" },
          { ad: "Süre bitince ne olur?", yol: "lisans/#sure-bitince" },
        ],
      },
    ],
    /** Her satır Yardım'daki yanıtına bağlıdır; sözler o yanıtların kısasıdır. */
    kurum: {
      baslik: "Kurumunuza göre",
      liste: [
        {
          kimlik: "iki-sube",
          ad: "İki şubeniz varsa",
          metin: "Her şube kendi programını yapacaksa uyar; şubeler merkezden yönetilmez.",
        },
        {
          kimlik: "kac-ogretmen",
          ad: "40 öğretmeniniz varsa",
          metin:
            "En büyük denememizde 40 öğretmen, 24 sınıf ve 864 ders saati vardı; hepsi dizildi.",
          dipnot: "Örnek bir kurumun bilgileriyle ölçtük.",
        },
        {
          kimlik: "aksam-hafta-sonu",
          ad: "Akşam ve hafta sonu kursuysanız",
          metin: "Günleri ve saatleri siz yazarsınız; hafta sonuna ayrı saat verirsiniz.",
        },
        {
          kimlik: "baska-kurum",
          ad: "Öğretmeniniz başka kursta ya da okulda da çalışıyorsa",
          metin: "Oradaki saatlerini “Müsaitlik” tablosunda kapatırsınız; o saatlere ders konmaz.",
        },
        {
          kimlik: "dil-kursu",
          ad: "Dil kursuysanız",
          metin:
            "Gruplarınızı ve yarı zamanlı öğretmenlerinizi dizer. Gruplara ayrı ders süresi verilmez.",
        },
        {
          kimlik: "ogretmenim",
          ad: "Öğretmenseniz",
          metin:
            "Uygulama kurmazsınız; gelemediğiniz saatleri kurumunuza bildirirsiniz. PDF’nizi kurumunuz gönderir.",
        },
      ],
    },
    bekliyor: "Bugün tarayıcıda kullanılır; bilgisayara kurulan sürüm {surum} ile gelecek.",
    mac: "Mac’te tarayıcıda kullanılır.",
    macBaglanti: "Mac için bilgi",
  },
  adimlar: {
    baslik: "Çizelge’de 3 adım",
    liste: [
      {
        baslik: "Listenizi yazın ya da Excel’den alın",
        metin:
          "İlk açılışta Çizelge bilgilerinizi sırayla sorar. Listeniz Excel’deyse dosyadan alırsınız; kurallar ve dizilmiş hafta alınmaz.",
      },
      {
        baslik: "Programı dizdirin",
        metin:
          "“Programı diz” düğmesine basın, dersler kurallarınıza göre dizilsin. İçinize sinmeyen dersi başka saate götürün.",
      },
      {
        baslik: "Yazdırın ve gönderin",
        metin:
          "Pano, sınıf ve öğretmen kâğıtlarını basın ya da PDF kaydedin. Öğretmene PDF’yi WhatsApp ya da e-postayla ulaştırabilirsiniz.",
      },
    ],
    once: "Başlamadan öğretmenlerin gelebildiği gün ve saatleri toplayın.",
    onceBaglanti: "Nasıl isteyeceğinizi okuyun",
    ilkKez: "İlk kez mi? Adım adım başlayın",
  },
  /** Gün değişikliği ve gelmeyen öğretmen: tek bölüm, tek görsel. */
  gun: {
    baslik: "Öğretmenin günü değişti ya da gelmedi",
    degisti: [
      "“Öğretmenler” sekmesindeki “Müsaitlik” tablosunda yeni kapalı saatini işaretleyin. “Başka saate diz” yalnız o saatlerde kalan dersleri taşır, sabitledikleriniz oynamaz.",
      "Öğretmen ayrılırsa dersini başka öğretmene aktarırsınız; uyan saatler yerinde kalır.",
      "Programı değişen öğretmenleri seçip yalnız onlara yeni PDF gönderirsiniz; gönderen sizsiniz.",
    ],
    musaitlik: "“Müsaitlik” tablosunu görün",
    hepsi: "Bütün özelliklere bakın",
    gelmediBaslik: "O gün gelmediyse",
    saatGoster: "Saat girme ekranını göster",
    saatGizle: "Saat girme ekranını gizle",
    gelmediGoster: "Gelmeyen öğretmen için ne yapılır?",
    gelmediGizle: "Gelmeyen öğretmen yanıtını gizle",
    gelmedi:
      "“Bugün” sekmesinde adına basın. Boş kalan her ders için o saatte boş olan öğretmenler, branşlarıyla sıralanır; gelip gelemeyeceğini siz sorun. Haftalık programınız değişmez.",
  },
  kagit: {
    baslik: "Panoya, sınıfa ve öğretmene ayrı kâğıt",
    metin: "Aynı haftadan üçü de çıkar. PDF’yi WhatsApp ya da e-postaya ekleyip siz gönderirsiniz.",
    /** Üç çıktı; `kime`: kâğıdın kime gittiği, tek cümle. */
    ciktilar: {
      carsaf: {
        baslik: "Pano çarşafı",
        kime: "Bütün sınıfların haftası tek sayfada (çarşaf); her satır bir sınıftır.",
      },
      sinif: {
        baslik: "Sınıf kâğıdı",
        kime: "Sınıfın ders programı çıktısı; kapısına asarsınız.",
      },
      ogretmen: {
        baslik: "Öğretmenin kâğıdı ya da PDF’si",
        kime: "Yalnız kendi dersleri yazar; kâğıtta ya da telefonda okur.",
      },
    },
    baglanti: "Kâğıt boyları ve yazdırma ayrıntıları",
  },
  yapmaz: {
    baslik: "Çizelge neyi yapmaz",
    giris: "Çizelge haftalık sabit sınıf derslerini dizer; her grubunuz Çizelge’de bir sınıftır.",
    uygunDegilBaslik: "Bunlar gerekiyorsa size uygun değildir",
    uygunDegil,
    yapmazBaslik: "Bunları yapmaz",
    goster: "Yapmadığı öbür işler",
    gizle: "Öbür işleri gizle",
    liste: yapmaz,
    uyarBaglanti: "Çizelge kurumuma uyar mı?",
  },
  sss: {
    baslik: "En çok sorulanlar",
    hepsi: "Bütün sorulara bakın",
  },
  kurucu: {
    baslik: "Çizelge’yi kim yapıyor?",
    metin:
      "Bir öğretmen ve idareci ile yazılımcı oğlu. Adem Semiz ders programı işini bilir, Alparslan Semiz ASDers Çizelge’yi buna göre geliştirir.",
    yanit: "Bize yazarsanız mesajınızı Alparslan Semiz yanıtlar.",
    baglanti: "ASDers kimdir?",
  },
  kapanis: {
    baslik: "Ders programınızı bir de ASDers Çizelge’ye dizdirin",
  },
};
