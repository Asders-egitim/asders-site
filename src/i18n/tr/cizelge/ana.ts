// ASDers Çizelge sayfası (ADR 0020), ürün yayımlanmadan da açıktır: canlı ekran, üç adım, neyle ayrıldığı, kâğıtlar,
// dahası, yapmadıkları ve sorular. Görsellerin sözleri gorseller.ts dosyasındadır; yeni iddia uydurulmaz.
// Sekme başlığı ve açıklaması kısadır: SEO kapısı 60 ve 160 harfle sınırlar.
import type { GorselAdi } from "./gorseller";
import { okulKapsami } from "./yapmaz";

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
    nasil: "Nasıl çalışır?",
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
  /** Çizelge'yi ayıran beş iş; her biri uygulamanın kendi görüntüsüyle. Ayrıntısı Özellikler'dedir. */
  ayrilan: {
    baslik: "Nerede ayrılıyor?",
    metin: "Programı dizmek işin yarısı. Çizelge, sonradan değişenlerde de yanınızda.",
    liste: [
      {
        gorsel: "tasi-neden",
        baslik: "Olmuyorsa nedenini yazar",
        metin:
          "Dersi sürükleyin; uygun saatler işaretlenir. Konamayan yerde nedeni yazar: örneğin öğretmen o saatte başka sınıftadır.",
      },
      {
        gorsel: "sigmayinca",
        baslik: "Sığmayınca yol gösterir",
        metin:
          "Çizelge kaç saatin dizilmediğini yazar. Bulabilirse neyi değiştirirseniz sığacağını da önerir; “Dene” ile görür, beğenmezseniz geri alırsınız.",
      },
      {
        gorsel: "bugun",
        baslik: "Öğretmen gelmeyince kim girer?",
        metin:
          "“Bugün” sekmesinde gelmeyenin adına basın. Çizelge her boş ders için o saatte dersi olmayan öğretmenleri önerir; haftalık program değişmez.",
      },
      {
        gorsel: "musaitlik",
        baslik: "Günü değişince baştan dizmezsiniz",
        metin:
          "Öğretmenin yeni kapalı saatlerini işaretleyin. Yalnız o saatlerde kalan dersler taşınır, sabitledikleriniz yerinde durur.",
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
  dahasi: {
    baslik: "Dahası da var",
    liste: [
      { baslik: "Excel", metin: "Öğretmen, sınıf ve ders listelerinizi Excel’den alır." },
      { baslik: "5 dil", metin: "Türkçe, İngilizce, Almanca, İspanyolca ve Fransızca çalışır." },
      {
        baslik: "864 saat",
        metin: "En büyük denememizde 40 öğretmen, 24 sınıf ve 864 ders saati vardı; hepsi dizildi.",
      },
      { baslik: "30 işlem", metin: "Çizelge açık kaldığı sürece son 30 işlemi geri alırsınız." },
      { baslik: "İnternetsiz", metin: "İlk açılıştan sonra internet olmadan da çalışır." },
      { baslik: "Klavye", metin: "Ders taşımak için fare gerekmez; yazı %150’ye kadar büyür." },
    ],
  },
  yapmadik: {
    baslik: "Neyi yapmaz?",
    metin: "Baştan bilin, sonra şaşırmayın.",
    liste: [
      "Seçmeli ders planlamaz, sınıfı gruplara bölmez.",
      "Nöbet çizelgesi yapmaz.",
      "İki kişi aynı anda üstünde çalışamaz.",
      "Öğrenci kaydı, yoklama ve ücret tutmaz.",
      "Telefon uygulaması yoktur.",
    ],
  },
  /** Ürün kapalıyken sorular: Yardım yayımlanmadığı için yanıtları burada yazar. */
  kapaliSorular: [
    {
      soru: "Bütün dersler kendiliğinden dizilir mi?",
      yanit:
        "Çoğunlukla evet, ama buna söz veremeyiz. Çok sıkışık haftada bazı dersler dizilmeyebilir; o zaman Çizelge kaç saat kaldığını yazar.",
    },
    {
      soru: "Dizilen programı elle değiştirebilir miyim?",
      yanit: "Evet. Dersi başka saate sürüklersiniz; uygun saatler işaretlenir.",
    },
    {
      soru: "Bilgilerim nerede duruyor?",
      yanit:
        "Kendi bilgisayarınızda. Ders programınız, öğretmen adları ve telefon numaraları bize gelmez.",
    },
    {
      soru: "Bizim kuruma uyar mı?",
      yanit: `Haftalık sabit sınıf dersi veren kurs, dershane ve etüt merkezine uyar. ${okulKapsami}`,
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
