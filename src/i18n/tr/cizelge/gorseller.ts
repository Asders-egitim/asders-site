// Ekran görüntülerinin sözleri, sahne başına bir kayıt. Bütün sayfalar buradan okur. Görüntülerdeki adlar
// örnek bir kursundur; sözler görüntüde gerçekten yazanı söyler. `alt` akıştaki kırpımı (geniş ve dar hâlinin
// ikisinde de doğru olanı), `buyukAlt` pencerede açılan tam ekranı anlatır. `cerceve` görüntünün aygıt
// çerçevesidir: uygulama ekranı (küçük pencere görüntüsü de), A4 kâğıt ya da telefon. `notlar` ana sayfada görüntünün altındaki
// maddelerdir; iki kırpımda da görünen şeyi söyler. `ad` görüntünün kısa adıdır ("Büyüt" bağlantısı ve
// pencere bu adı taşır). src/assets/ekran'da yalnız burada adı geçen görüntüler durur.
interface Gorsel {
  ad: string;
  alt: string;
  altyazi: string;
  buyukAlt: string;
  cerceve: "ekran" | "kagit" | "telefon";
  notlar?: readonly string[];
}

const sahneler = {
  hafta: {
    ad: "Haftalık program görseli",
    cerceve: "ekran",
    alt: "Dizilmiş haftalık program, her satırda bir sınıf: Mezun Sayısal A’nın cumartesi kutularında “Avcı Biy”, “Uçar Mat” ve “Koç Kim” yazıyor.",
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
    alt: "Müsaitlik tablosu: her satırda bir öğretmen, her sütunda bir gün. Örneğin Ayşe Uçar salı, Elif Avcı çarşamba “KAPALI”.",
    altyazi: "Hangi öğretmenin hangi gün gelemediği tek tabloda.",
    buyukAlt:
      "“Geldiği günler” tablosu: 13 öğretmenin altı günü; Murat Ünal cumartesi ve pazar “KAPALI”, Filiz Esen çarşamba “yalnız sabah gelir”.",
  },
  "ogretmen-saat": {
    ad: "Öğretmen saatleri görseli",
    cerceve: "ekran",
    alt: "“Hasan Kaya · Cuma” penceresi: “Yalnız sabah gelir” seçili; 5, 6, 7 ve 8. saatler çarpıyla kapalı.",
    altyazi: "Bütün günü ya da yalnız gelemediği saatleri kapatırsınız.",
    buyukAlt:
      "Müsaitlik tablosunun üstünde Hasan Kaya’nın cuma saatleri; tabloda “yalnız sabah gelir” yazıyor.",
  },
  kurallar: {
    ad: "Kurallar görseli",
    cerceve: "ekran",
    alt: "Kurallar: “Bir öğretmen arka arkaya en çok 5 ders saati” kuralı açık. “Kapalı”, “Mümkünse” ve “Şart” seçeneklerinden “Şart” seçili.",
    altyazi:
      "Kuralı “Kapalı” (kullanılmaz), “Mümkünse” ya da, çoğunda, “Şart” yaparsınız; sayısını da siz seçersiniz.",
    buyukAlt:
      "Program ekranının sağında “Kurallar” bölümü: her kural bir cümle; açık kuralda “Şart” seçili.",
  },
  sigmayinca: {
    ad: "Sığmayan ders görseli",
    cerceve: "ekran",
    alt: "“Hepsi sığmadı” paneli: “171 saatin 167 saati dizildi, 4 saat dizilmedi.” Altında nedeni, “Murat Ünal: Perşembe, toplam 4 saat daha gelsin” önerisi ve “Dene” düğmesi.",
    altyazi:
      "Sığmayan ders için Çizelge’nin bulabildiği neden ve öneriler bir arada görünür. MÜ: Murat Ünal.",
    buyukAlt:
      "“Hepsi sığmadı” paneli: neden ve her biri denenmiş üç yol, altında haftalık program ve dizilmeyen 4 saat.",
  },
  bugun: {
    ad: "Bugün sekmesi görseli",
    cerceve: "ekran",
    notlar: [
      "Her satır, gelmeyen öğretmenin bir dersidir: saat, sınıf ve derslik.",
      "“Yerine giren” kutusundan o derse girecek öğretmeni seçersiniz.",
    ],
    alt: "Boş dersler listesi: gelmeyen Hasan Kaya’nın 3, 4 ve 5. derslerine Sevgi Işık, 6. dersine Nuray Eren giriyor. Her adın altında “Aynı branş” ya da “Başka branş” yazıyor.",
    altyazi: "“Bugün” sekmesi: gelmeyen öğretmenin her dersine kim giriyor.",
    buyukAlt:
      "“Bugün” ekranı: solda Hasan Kaya “gelmedi” işaretli, sağda dört dersine giren öğretmenler.",
  },
  "bugun-gonder": {
    ad: "Günün listesi görseli",
    cerceve: "ekran",
    alt: "“Listeyi gönder” penceresi: “Hasan Kaya yerine Sevgi Işık” gibi satırlar, “Yazdır…”, “E-posta”, “WhatsApp için kopyala” düğmeleri ve yerine girecek öğretmenler.",
    altyazi: "Günün listesini WhatsApp için kopyalar, e-postayla gönderir ya da yazdırırsınız.",
    buyukAlt:
      "“Bugün” ekranının üstünde “Listeyi gönder” penceresi: dört dersin listesi ve gönderme düğmeleri.",
  },
  "kagit-ogretmen": {
    ad: "Öğretmen kâğıdı görseli",
    cerceve: "kagit",
    alt: "Ayşe Uçar’ın haftalık ders programı: çarşamba 10:00–11:40 Mezun Sayısal A, 101 dersliği; 11:50–13:30 Mezun Sayısal B, 102 dersliği; 14:20’de soru çözümü.",
    altyazi: "Öğretmenin eline geçen kâğıt: gün, saat, sınıf ve derslik.",
    buyukAlt:
      "Ayşe Uçar’ın haftalık ders kâğıdının tamamı; altında “Ders saatinden 10 dakika önce sınıfta olun” notu.",
  },
  "kagit-sinif": {
    ad: "Sınıf kâğıdı görseli",
    cerceve: "kagit",
    alt: "Sınıfın ders kâğıdı: salı 10:00–11:40 Türkçe, 11:50–13:30 Tarih; çarşamba 10:00–11:40 Matematik. Ders adlarının altında öğretmen kısaltmaları.",
    altyazi: "Sınıfın kapısına asılacak haftalık program. Resimde Mezun Sayısal A sınıfı.",
    buyukAlt:
      "Mezun Sayısal A sınıfının haftalık ders kâğıdının tamamı; altta öğretmen adları açık yazılı.",
  },
  carsaf: {
    ad: "Bütün sınıflar kâğıdı görseli",
    cerceve: "kagit",
    alt: "Bütün sınıfların kâğıdının köşesi: satırlarda yedi sınıf, sütunlarda gün ve ders saatleri. Salı günü Mezun Sayısal A’da “Trk HK”, “Tar NE”, “Fzk MÜ”, “Kim ZK”.",
    altyazi: "Bütün sınıfların haftası tek sayfada.",
    buyukAlt:
      "“Bütün sınıflar · Haftalık ders programı” kâğıdı: yedi sınıfın salıdan pazara dersleri tek sayfada.",
  },
  "kagit-telefon": {
    ad: "Telefondaki PDF görseli",
    cerceve: "telefon",
    alt: "Telefonda Ayşe Uçar’ın haftalık ders programı: çarşamba 10:00–11:40 Mezun Sayısal A, 101 dersliği; 11:50–13:30 Mezun Sayısal B, 102 dersliği; ardından soru çözümü.",
    altyazi: "Öğretmenin telefonda okuyacağı PDF.",
    buyukAlt:
      "Ayşe Uçar’ın telefon için hazırlanan haftalık programı: günler alt alta, her derste saat, sınıf ve derslik.",
  },
  "ilk-acilis": {
    ad: "İlk açılış görseli",
    cerceve: "ekran",
    alt: "“Okulunuzu birlikte kuralım” ekranı: “Aklımda ya da kâğıtta” ve “Bilgisayarda bir listem var” seçenekleri. Altında beş kurulum adımı ve “Örnek okula bak”.",
    altyazi: "İlk açılış: bilgilerinizi girmeye başlarsınız ya da örnek okula bakarsınız.",
    buyukAlt:
      "Kurulumun ilk ekranı: iki seçenek yan yana, üstte örnek bir haftalık çizelge. Altta beş adım ve “Örnek okula bak”.",
  },
  "sihirbaz-ogretmen": {
    ad: "Öğretmen adımı görseli",
    cerceve: "ekran",
    alt: "“Öğretmenleriniz kimler?” adımı: ad kutusunda “Kemal Acar” yazılı, altında Matematik, Geometri, Fizik gibi branş düğmeleri.",
    altyazi: "Öğretmenin adını yazıp branşına basarsınız, listeye eklenir.",
    buyukAlt:
      "Kurulumun öğretmen adımı: “3 öğretmen eklendi”, Ayşe Uçar, Hasan Kaya, Murat Ünal, yanlarında “Her gün gelir”.",
  },
} satisfies Record<string, Gorsel>;

export type GorselAdi = keyof typeof sahneler;

export const gorseller = {
  /** Sayfanın ilk görüntüsünün altında bir kez yazılır. */
  ortakNot: "Ekranlardaki adlar örnektir.",
  /** Dokunmatikte geniş görselin penceresinde: sığdırılmış hâli küçük kalır. */
  yanCevir: "Telefonu yan çevirin ya da büyütüp parmağınızla kaydırın.",
  sahneler,
};
