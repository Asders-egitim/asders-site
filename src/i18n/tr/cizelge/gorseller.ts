// Ekran görüntülerinin sözleri, sahne başına bir kayıt. Bütün sayfalar buradan okur. Görüntülerdeki adlar
// örnek bir kursundur; sözler görüntüde gerçekten yazanı söyler. `alt` akıştaki kırpımı (geniş ve dar hâlinin
// ikisinde de doğru olanı), `buyukAlt` pencerede açılan tam ekranı anlatır. `cerceve` görüntünün aygıt
// çerçevesidir: uygulama ekranı (küçük pencere görüntüsü de) ya da kâğıt (PDF de kâğıttır). `ad` görüntünün kısa adıdır ("Büyüt" bağlantısı ve
// pencere bu adı taşır). src/assets/ekran'da yalnız burada adı geçen görüntüler durur.
interface Gorsel {
  ad: string;
  alt: string;
  altyazi: string;
  buyukAlt: string;
  cerceve: "ekran" | "kagit";
}

const sahneler = {
  hafta: {
    ad: "Haftalık program görseli",
    cerceve: "ekran",
    alt: "Dizilmiş haftalık program, her satırda bir sınıf: Mezun Sayısal A’nın cumartesi kutularında “EA Biy”, “Uçar Mat” ve “ZK Kim” yazıyor.",
    altyazi: "Dizilmiş bir haftanın hafta sonu: her kutuda ders, her satırda bir sınıf.",
    buyukAlt:
      "Program ekranı: yedi sınıfın cuma, cumartesi ve pazar dersleri, üstte “Program hazır” yazısı.",
  },
  "tasi-neden": {
    ad: "Ders taşıma görseli",
    cerceve: "ekran",
    alt: "Mezun Sayısal A’da bir Tarih dersi salı günü sürüklenirken Program ekranı: üstte “Nuray Eren Salı 5. saatte Mezun Sayısal B sınıfında” yazıyor.",
    altyazi: "Ders o saate konamıyorsa Çizelge nedenini üstte yazar.",
    buyukAlt:
      "Ders sürüklenirken Program ekranının tamamı, salıdan perşembeye; üstte “Nuray Eren Salı 5. saatte Mezun Sayısal B sınıfında” yazıyor.",
  },
  musaitlik: {
    ad: "Müsaitlik tablosu görseli",
    cerceve: "ekran",
    alt: "Filiz Esen’in müsaitlik tablosu: her satır bir gün, her sütun bir ders saati. Salı ve perşembe bütün saatler kapalı.",
    altyazi: "Öğretmenin gelemediği gün ve saatler tek tabloda.",
    buyukAlt:
      "“Öğretmenler” ekranı: solda liste, ortada Filiz Esen’in haftası, sağda bilgileri ve kuralları.",
  },
  kurallar: {
    ad: "Kurallar görseli",
    cerceve: "ekran",
    alt: "Kurallar: “Öğretmen arka arkaya en çok” kuralı açık ve sayısı 5. “Kapalı”, “Mümkünse” ve “Şart” seçeneklerinden “Şart” seçili.",
    altyazi:
      "Kuralı “Kapalı” (kullanılmaz), “Mümkünse” ya da, çoğunda, “Şart” yaparsınız; sayısını da siz seçersiniz.",
    buyukAlt:
      "Program ekranının sağında “Kurallar” bölümü: her kuralın adı, durumu ve sayısı; bir kuralda “Şart” seçili.",
  },
  sigmayinca: {
    ad: "Sığmayan ders görseli",
    cerceve: "ekran",
    alt: "“Hepsi sığmadı” kutusu: “171 saatin 167 saati dizildi, 4 saat dizilmedi.” Altında nedeni, “Kuralı düzelt” düğmesi ve çözüm yolları.",
    altyazi:
      "Sığmayan ders için Çizelge’nin bulabildiği neden ve öneriler bir arada görünür. MÜ: Murat Ünal.",
    buyukAlt:
      "“Hepsi sığmadı” kutusu: neden ve denenmiş çözüm yolları, altında haftalık program ve dizilmeyen 4 saat.",
  },
  bugun: {
    ad: "Bugün sekmesi görseli",
    cerceve: "ekran",
    alt: "Hasan Kaya gelmedi: dört dersi boş görünüyor, kutularda önerilen öğretmenler yazıyor. Üstte “Önerilenleri onayla” düğmesi.",
    altyazi: "“Bugün” sekmesi: boş kalan derslere öneri gelir, onaylayınca yazılır.",
    buyukAlt:
      "“Bugün” ekranı: solda Hasan Kaya işaretli, ortada boş dersleri ve öneriler, sağda haber verilecekler.",
  },
  "bugun-gonder": {
    ad: "Günün listesi görseli",
    cerceve: "ekran",
    alt: "“Listeyi gönder” penceresi: “Hasan Kaya yerine Sevgi Işık” gibi satırlar, “Yazdır…”, “E-posta” ve “WhatsApp için kopyala” düğmeleri.",
    altyazi: "Günün listesini WhatsApp için kopyalar, e-postayla gönderir ya da yazdırırsınız.",
    buyukAlt:
      "“Bugün” ekranının üstünde “Listeyi gönder” penceresi: dört dersin listesi ve gönderme düğmeleri.",
  },
  "kagit-ogretmen": {
    ad: "Öğretmen kâğıdı görseli",
    cerceve: "kagit",
    alt: "Ayşe Uçar’ın haftalık ders programı: çarşamba 10:00–11:40 Mezun Sayısal A, 101 dersliği; 11:50–13:30 Mezun Sayısal B, 102 dersliği.",
    altyazi: "Öğretmenin eline geçen kâğıt: gün, saat, sınıf ve derslik.",
    buyukAlt:
      "Ayşe Uçar’ın haftalık ders kâğıdının tamamı: günler satırlarda, ders saatleri sütunlarda.",
  },
  "kagit-sinif": {
    ad: "Sınıf kâğıdı görseli",
    cerceve: "kagit",
    alt: "Sınıfın ders kâğıdı: 10:00–11:40 arasında salı Türkçe, çarşamba Matematik, perşembe Fizik. Ders adlarının altında öğretmen kısaltmaları.",
    altyazi: "Sınıfın kapısına asılacak haftalık program. Resimde Mezun Sayısal A sınıfı.",
    buyukAlt:
      "Mezun Sayısal A sınıfının haftalık ders kâğıdının tamamı; altta öğretmen adları açık yazılı.",
  },
  carsaf: {
    ad: "Pano çarşafı görseli",
    cerceve: "kagit",
    alt: "Bütün sınıfların kâğıdı: satırlarda sınıflar, sütunlarda gün ve ders saatleri. Salı günü Mezun Sayısal A’da “Trk HK”, “Tar NE”, “Fzk MÜ”, “Kim ZK”.",
    altyazi: "Bütün sınıfların haftası tek sayfada.",
    buyukAlt:
      "“Bütün sınıflar · Haftalık ders programı” kâğıdı: yedi sınıfın salıdan pazara dersleri tek sayfada.",
  },
  "kagit-telefon": {
    ad: "Telefondaki PDF görseli",
    cerceve: "kagit",
    alt: "Telefonda Ayşe Uçar’ın haftalık ders programı: çarşamba 10:00–11:40 Mezun Sayısal A, 101 dersliği; 11:50–13:30 Mezun Sayısal B, 102 dersliği; ardından soru çözümü.",
    altyazi: "Öğretmenin telefonda okuyacağı PDF.",
    buyukAlt:
      "Ayşe Uçar’ın telefon için hazırlanan haftalık programı: günler alt alta, her derste saat, sınıf ve derslik.",
  },
  "ilk-acilis": {
    ad: "İlk açılış görseli",
    cerceve: "ekran",
    alt: "İlk ekran: “Okulunuzun adı ne?” sorusu, “Okul”, “Kurs” ve “Dershane” seçenekleri, ad kutusu, “Örnek okula bak” ve “Başlayalım”.",
    altyazi: "İlk açılış: kurumunuzun adını yazarak başlarsınız ya da örnek okula bakarsınız.",
    buyukAlt:
      "Kurulumun ilk ekranı: üstte adım adları, ortada kurumun türü ve adı, altta “Başlayalım”.",
  },
  "sihirbaz-ogretmen": {
    ad: "Öğretmen adımı görseli",
    cerceve: "ekran",
    alt: "“Hangi derse kim giriyor?” adımı: Matematik’te Ayşe Uçar, Geometri’de Kemal Acar, Fizik’te Murat Ünal yazılı.",
    altyazi: "Dersin satırına öğretmenin adını yazıp Enter’a basarsınız.",
    buyukAlt:
      "Kurulumun öğretmen adımı: her branş bir satır, yanında o dersi veren öğretmenin adı.",
  },
} satisfies Record<string, Gorsel>;

export type GorselAdi = keyof typeof sahneler;

/** Büyütme bağlantısı ve penceresinin sözleri (paketin Buyut'u); pencere sığdırılmış açılır, ikinci adım `gercekBoy`. */
type Pencere = Record<
  "buyut" | "tamaminiGor" | "kapat" | "sigdir" | "gercekBoy" | "kaydirSozu",
  string
>;

export interface GorselSozleri {
  /** Sayfada bir kez: görüntülerdeki adlar örnektir. */
  ortakNot: string;
  /** Sayfada bir kez: görüntüler sayfanın dilinde değilse bunu söyler. */
  dilNotu?: string;
  /** Dokunmatikte geniş görselin penceresinde: sığdırılmış hâli küçük kalır. */
  yanCevir: string;
  pencere: Pencere;
  sahneler: Record<GorselAdi, Gorsel>;
}

export const gorseller: GorselSozleri = {
  ortakNot: "Ekranlardaki adlar örnektir.",
  yanCevir: "Telefonu yan çevirin ya da büyütüp parmağınızla kaydırın.",
  pencere: {
    buyut: "Büyüt",
    tamaminiGor: "Tamamını gör",
    kapat: "Kapat",
    sigdir: "Sığdır",
    gercekBoy: "Büyüt",
    kaydirSozu: "Parmağınızla kaydırın",
  },
  sahneler,
};
