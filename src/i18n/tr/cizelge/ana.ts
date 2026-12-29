// ASDers Çizelge sayfası (ADR 0020), ürün yayımlanmadan da açıktır: canlı ekran, üç adım, neyle ayrıldığı, kâğıtlar,
// dahası, sıradaki işler (ADR 0026), indirme yeri ve sorular. Görsellerin sözleri gorseller.ts dosyasındadır; yeni iddia uydurulmaz.
// Sekme başlığı ve açıklaması kısadır: SEO kapısı 60 ve 160 harfle sınırlar.
import { denemeSozu } from "../iletisim";
import type { GorselAdi } from "./gorseller";

/** Uygulamanın bir görüntüsü ve yanındaki sözler. */
type Goruntulu<Soz extends string> = { ad: GorselAdi } & Record<Soz, string>;

export const ana = {
  seoBaslik: "Dershane ve kurs ders programı hazırlama",
  seoAciklama:
    "ASDers Çizelge; kurs, dershane ve etüt merkezinin ders programını dizer. Bir öğretmeni aynı saatte iki sınıfa koymaz. 7 gün deneyin, hesap gerekmez.",
  /** Ürün kapalıyken: indirme ve deneme süresi sözü vermez. */
  seoKapali:
    "ASDers Çizelge kurs, dershane ve etüt merkezinin haftalık ders programını dizer. Bir öğretmeni aynı saatte iki sınıfa koymaz. Örneğini sayfada deneyin.",
  ilkEkran: {
    baslik: "Ders programınızı Çizelge dizer.",
    metin:
      "Öğretmenleri, sınıfları ve kuralları yazın. Haftayı Çizelge dizer, son sözü siz söylersiniz.",
    indir: "İndir",
    /** Başlığın altındaki tek satır: deneme ve ücret baştan görünür. */
    deneme: "7 gün deneyin; sonrası ücretli lisans.",
    /** "Büyüt" bağlantısının ve penceresinin adı (ikinci adımın görüntüsü aynı haftadır). */
    gorselAdi: "Program ekranı görseli",
  },
  adimlar: {
    baslik: "Üç adımda program",
    liste: [
      { baslik: "Yazın", metin: "Öğretmen, sınıf ve derslerinizi girin ya da Excel’den alın." },
      { baslik: "Dizdirin", metin: "Tek düğmeye basın; hafta, kurallarınıza göre dizilsin." },
      { baslik: "Gönderin", metin: "Yazdırın ya da öğretmene PDF’sini gönderin." },
    ],
    /** İkinci çizimdeki düğme: uygulamada yazdığı gibi. */
    diz: "Programı diz",
  },
  /** Çizelge'yi ayıran dört iş; her biri uygulamanın kendi görüntüsüyle. Ayrıntısı Özellikler'dedir. */
  ayrilan: {
    baslik: "Nerede ayrılıyor?",
    metin: "Programı dizmek işin yarısı. Çizelge, sonradan değişenlerde de yanınızda.",
    liste: [
      {
        gorsel: "sigmayinca",
        baslik: "Sığmayınca yol gösterir",
        metin:
          "Çizelge kaç saatin dizilmediğini yazar. Bulabilirse neyi değiştirirseniz sığacağını da önerir; “Dene” ile görür, beğenmezseniz geri alırsınız.",
      },
      {
        gorsel: "tasi-neden",
        baslik: "Olmuyorsa nedenini yazar",
        metin:
          "Dersi sürükleyin; uygun saatler işaretlenir. Konamayan yerde nedeni yazar: örneğin öğretmen o saatte başka sınıftadır.",
      },
      {
        gorsel: "bugun",
        baslik: "Öğretmen gelmeyince kim girer?",
        metin:
          "“Bugün” sekmesinde gelmeyenin adına basın. Çizelge her boş ders için o saatte dersi olmayan öğretmenleri önerir; haftalık program değişmez.",
      },
      {
        gorsel: "kurallar",
        baslik: "Kuralı siz koyarsınız",
        metin:
          "Kurala “Şart” derseniz hiç bozulmaz. “Mümkünse” derseniz Çizelge uymaya çalışır, gerekirse esnetir.",
      },
    ] as { gorsel: GorselAdi; baslik: string; metin: string }[],
    hepsi: "Bütün özellikler",
  },
  kagit: {
    baslik: "Herkese kendi kâğıdı",
    metin: "Üçü de aynı haftadan çıkar.",
    ciktilar: [
      { ad: "carsaf", baslik: "Pano" },
      { ad: "kagit-sinif", baslik: "Sınıf" },
      { ad: "kagit-ogretmen", baslik: "Öğretmen" },
    ] as Goruntulu<"baslik">[],
  },
  /** Altı kutu ve altındaki kısa adlar: yalnız uygulamada çalıştığı görülen işler (ADR 0021). */
  dahasi: {
    baslik: "Dahası da var",
    liste: [
      {
        baslik: "433 saat",
        metin: "Örnek okulumuzda 25 öğretmen ve 20 sınıfın haftası birkaç saniyede dizildi.",
      },
      { baslik: "Zil", metin: "Her günün zili ayrı olabilir; tatil ve yarım gün de girilir." },
      {
        baslik: "Kurallar",
        metin:
          "Öğretmen günde en çok kaç ders versin, haftada kaç gün gelsin? Herkese ya da tek kişiye yazın.",
      },
      {
        baslik: "Müsaitlik",
        metin:
          "Öğretmenin günü değişince baştan dizmezsiniz; yalnız kapanan saatlerdeki dersleri taşırsınız.",
      },
      {
        baslik: "Derslik",
        metin: "Derse laboratuvar gibi bir derslik türü seçin; dersliklerin doluluğunu görün.",
      },
      { baslik: "Ay sonu", metin: "Kim kaç derse girdi, kim kaç gün gelmedi? Döküm hazırdır." },
    ],
    kisa: [
      "5 dil",
      "Excel’e aktarma",
      "İnternetsiz çalışma",
      "Klavyeyle taşıma",
      "Koyu görünüm",
      "Logo ve imza yeri",
    ],
  },
  /** Yol haritası (ADR 0026): tarih ve sürüm numarası yazılmaz, her madde sözdür. "Şimdi" tek iştir, "Sonra" sıralıdır. */
  sirada: {
    baslik: "Sırada ne var?",
    metin: "Bunlar henüz yok. Sırayla yapacağız; tarih veremiyoruz.",
    simdi: {
      ad: "Şimdi",
      baslik: "Bulut yedeği",
      rozet: "Üzerinde çalışıyoruz",
      metin:
        "Programınızın yedeği internette de duracak. Bilgisayar bozulursa oradan geri alacaksınız.",
    },
    sonra: {
      ad: "Sonra",
      liste: [
        {
          baslik: "Hesap ve lisans",
          metin:
            "İsterseniz e-postanızla gireceksiniz; lisans kendiliğinden gelecek. Hesap ekranında cihazlarınızı ve son yedeği göreceksiniz.",
        },
        {
          baslik: "Eşitleme",
          metin:
            "Evde değiştirdiğiniz program kurumda da açılacak. Aynı anda iki kişi düzenleyemeyecek.",
        },
        {
          baslik: "Öğretmenin telefonunda",
          metin:
            "Öğretmen kendi haftasını bağlantıyla görecek. Herkese tek seferde e-posta gidecek.",
        },
        {
          baslik: "Şubeler ve yönetim",
          metin:
            "Merkez bütün şubeleri tek ekranda görecek. Kimin neyi göreceğini siz seçeceksiniz.",
        },
        {
          baslik: "Büyük okullar",
          metin:
            "Sınıf gruplara bölünecek, iki sınıf bir derste birleşecek. Seçmeli ders de dizilecek.",
        },
      ],
    },
    dahaSonra: {
      ad: "Daha sonra",
      metin: "Birebir ve etüt, deneme sınavı, ek ders dökümü.",
    },
    degismez: {
      baslik: "Bunlar değişmeyecek",
      liste: [
        "Çizelge internetsiz çalışmaya devam edecek.",
        "Bulut yalnız isteyen için olacak.",
        "Yedek cihazınızda şifrelenecek; içindeki öğretmen adlarını biz göremeyeceğiz.",
      ],
    },
  },
  /** İndirme yeri; düğmeler dosyalar yayımlanınca çıkar. */
  indirme: {
    baslik: "İndirin ya da tarayıcıda açın",
    metin: "Çizelge bilgisayar için yapıldı. Size uyanı seçin.",
    bekliyor: "Çizelge bilgisayar için yapıldı. Henüz inmiyor; dosyaları hazırlıyoruz.",
    sizin: "Sizin bilgisayarınız",
    windows: { baslik: "Windows", metin: "Bilgisayarınıza kurulur, internetsiz açılır." },
    linux: { baslik: "Linux", metin: "Tek dosya iner; kurulum istemez." },
    tarayici: { baslik: "Tarayıcı ve Mac", metin: "Bir şey kurmadan Chrome ya da Edge’de açılır." },
    ayrinti: "Kurulum adımları ve öbür dosyalar",
  },
  /** Ürün kapalıyken sorular: Yardım yayımlanmadığı için yanıtları burada yazar. */
  kapaliSorular: [
    {
      soru: "Bizim kuruma uyar mı?",
      yanit:
        "Haftalık sabit sınıf dersi veren kurs, dershane ve etüt merkezine uyar. Seçmeli ders ve sınıfı bölme gerekmiyorsa okula da uyar. Nöbet yerlerini yazarsanız nöbetleri de dağıtır.",
    },
    {
      soru: "Ücretli mi?",
      yanit: denemeSozu,
    },
    {
      soru: "Bütün dersler kendiliğinden dizilir mi?",
      yanit:
        "Çoğunlukla evet, ama buna söz veremeyiz. Çok sıkışık haftada bazı dersler dizilmeyebilir; o zaman Çizelge kaç saat kaldığını yazar.",
    },
    {
      soru: "Dizilen programı elle değiştirebilir miyim?",
      yanit: "Evet. Dersi başka saate sürüklersiniz; uygun saatler işaretlenir.",
    },
  ],
  sorular: {
    baslik: "Sorular",
    /** Yardım'daki dört sorunun kimliği; metin oradan okunur. */
    sirayla: ["ogretmen-degisti", "hepsi-yerlesir-mi", "deneme", "fiyat"],
    hepsi: "Bütün sorular",
    uyar: "Size uyar mı?",
    obur: "Çizelge’nin öbür sayfaları",
  },
};
