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
    alt: "Öğretmenleri, dersleri, gelemedikleri saatleri yazın. Bir öğretmen aynı saatte iki sınıfa konmaz.",
    /** Bilgisayarda düğmenin yanında durur: ne açılacağı ve denemenin ne zaman başladığı. */
    guven:
      "Uygulama bu pencerede açılır; kendi bilgilerinizi girmedikçe 7 gün başlamaz. Sonrası yıllık, ücretli lisans.",
    /** Dokunmatikte uygulama açılmaz: bilgisayara gönderilir. */
    guvenDokunma:
      "Bilgisayarda 7 gün deneyin; hesap ve kart gerekmez. Sonrası yıllık, ücretli lisans.",
    fiyat: "Fiyat ve lisans",
    acilir: "Kurmadan, Chrome gibi bir tarayıcıda açılır.",
    telefon: "Çizelge bilgisayar ekranı için yapıldı.",
  },
  /** Örneğin hemen altı: üç özet kutu, kurum türüne göre dört kısa yanıt, ölçümün dipnotu ve sürüm notu. */
  ornekOzet: {
    baslik: "Kısaca",
    kutular: [
      {
        baslik: "Kime uyar",
        metin: `Haftalık sabit grup dersi veren kurs, dershane ve etüt merkezine uyar. ${okulKapsami}`,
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
          "7 günlük deneme, kendi bilgilerinizi girdiğiniz ilk gün başlar; bu sürede her şey açıktır. Sonrası için bir yıllık, ücretli lisans gerekir. Süre bitince programınız silinmez.",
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
          metin:
            "Her şube kendi programını yapacaksa uyar. Şubeler tek ekranda toplanmaz, merkezden yönetilmez.",
        },
        {
          kimlik: "kac-ogretmen",
          ad: "40 öğretmeniniz varsa",
          metin:
            "En büyük denememizde 40 öğretmen, 24 sınıf ve 864 ders saati vardı; hepsi yerleşti.",
        },
        {
          kimlik: "dil-kursu",
          ad: "Dil kursuysanız",
          metin:
            "Akşam ve hafta sonu gruplarınızı, yarı zamanlı öğretmenlerinizi dizer. Gruplara ayrı ders süresi verilmez.",
        },
        {
          kimlik: "ogretmenim",
          ad: "Öğretmenseniz",
          metin:
            "Uygulama kurmazsınız. Gelemediğiniz saatleri kurumunuza bildirirsiniz. Program değişince yeni PDF’nizi kurumunuz gönderir.",
        },
      ],
      dipnot:
        "40 öğretmenli deneme: Çizelge 5.0, örnek bir kurumun bilgileri, kendi bilgisayarımız.",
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
          "“Programı diz” düğmesine basın, dersler kurallarınıza göre yerleşsin. İçinize sinmeyen dersi başka saate götürün.",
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
      "Yeni kapalı saatini “Müsaitlik” (kim ne zaman gelemiyor) tablosunda işaretleyin. “Başka saate diz” yalnız o saatlerde kalan dersleri taşır, sabitledikleriniz oynamaz.",
      "Öğretmen ayrılırsa dersini başka öğretmene aktarırsınız; uyan saatler yerinde kalır.",
      "Programı değişen öğretmenleri seçip yalnız onlara yeni PDF gönderirsiniz; gönderen sizsiniz.",
    ],
    hepsi: "Bütün özelliklere bakın",
    gelmediBaslik: "O gün gelmediyse",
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
