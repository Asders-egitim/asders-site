// Ekran görüntülerinin sözleri, sahne başına bir kayıt. Bütün sayfalar buradan okur. Görüntülerdeki adlar
// örnek bir kursundur; sözler görüntüde gerçekten yazanı söyler. `alt` akıştaki kırpımı (geniş ve dar hâlinin
// ikisinde de doğru olanı), `buyukAlt` pencerede açılan tam ekranı anlatır. `cerceve` görüntünün aygıt
// çerçevesidir: uygulama ekranı, A4 kâğıt ya da telefon. `notlar` ana sayfada görüntünün altındaki numaralı
// notlardır; iki kırpımda da görünen şeyi söyler.
interface Gorsel {
  alt: string;
  altyazi: string;
  buyukAlt: string;
  cerceve: "ekran" | "kagit" | "telefon";
  notlar?: readonly string[];
}

const sahneler = {
  hafta: {
    cerceve: "ekran",
    alt: "Dizilmiş haftalık program: yedi sınıfın hafta sonu dersleri yan yana; Mezun Sayısal A’nın kutularında “Avcı Biy”, “Eren Tar” ve “Uçar Mat” yazıyor.",
    altyazi: "Dizilmiş bir haftanın hafta sonu: her kutuda ders, her satırda bir sınıf.",
    buyukAlt:
      "Program ekranı: yedi sınıfın cuma, cumartesi ve pazar dersleri, üstte “Hepsi yerleşti” ve “Sorun yok” yazıları.",
  },
  "tasi-neden": {
    cerceve: "ekran",
    alt: "Mezun Sayısal A’da bir Geometri dersi salı günü sürüklenirken Program ekranı: üstte “Kemal Acar Salı 3. saatte Mezun Eşit Ağırlık sınıfında” yazıyor.",
    altyazi: "Ders o saate konamıyorsa Çizelge nedenini üstte yazar.",
    buyukAlt:
      "Ders sürüklenirken Program ekranının tamamı, salıdan perşembeye; üstte “Kemal Acar Salı 3. saatte Mezun Eşit Ağırlık sınıfında” yazıyor.",
  },
  musaitlik: {
    cerceve: "ekran",
    notlar: [
      "Kapalı günler çizgili görünür, üstlerinde “KAPALI” yazar.",
      "Gün adının yanında o gün kaç öğretmenin geldiği yazar.",
    ],
    alt: "“Müsaitlik” tablosu: her satırda bir öğretmen, her sütunda bir gün. Örneğin Ayşe Uçar salı, Elif Avcı çarşamba “KAPALI”.",
    altyazi: "Hangi öğretmenin hangi gün gelemediği tek tabloda.",
    buyukAlt:
      "“Kim hangi gün gelemiyor?” tablosu: 13 öğretmenin altı günü; Murat Ünal cumartesi ve pazar “KAPALI”, Filiz Esen çarşamba “yalnız sabah gelir”.",
  },
  "ogretmen-saat": {
    cerceve: "ekran",
    alt: "“Zeynep Koç · Cuma” penceresi: “Yalnız sabah gelir” seçili; 5, 6, 7 ve 8. saatler çarpıyla kapalı.",
    altyazi: "Bütün günü ya da yalnız gelemediği saatleri kapatırsınız.",
    buyukAlt:
      "Müsaitlik tablosunun üstünde Zeynep Koç’un cuma saatleri; tabloda “yalnız sabah gelir” yazıyor.",
  },
  kurallar: {
    cerceve: "ekran",
    alt: "Kurallar ekranı: “Bir öğretmen arka arkaya en çok 5 ders” ve “günde en çok 7 ders” Şart seçili, “günde en az 2 ders” Mümkünse; yanlarında “Uyuyor” yazıyor.",
    altyazi:
      "Kuralı “Kapalı” (kullanılmaz), “Mümkünse” ya da, çoğunda, “Şart” yaparsınız; sayısını da siz seçersiniz.",
    buyukAlt:
      "Kurallar ekranı: her satırda bir kural ve sayısı; açık kuralların yanında “Uyuyor” yazıyor.",
  },
  sigmayinca: {
    cerceve: "ekran",
    alt: "“Kurulması için” paneli: “171 saatin 167 saati dizildi, 4 saat yerleşmedi”. Altında nedeni, “MÜ: Perşembe, toplam 4 saat daha gelsin” önerisi ve “Dene” düğmesi.",
    altyazi:
      "Sığmayan ders için Çizelge’nin bulabildiği neden ve öneriler bir arada görünür. MÜ: Murat Ünal.",
    buyukAlt:
      "“Kurulması için” paneli: kesin neden ve her biri denenmiş üç yol, altında haftalık program ve bekleyen 4 saat.",
  },
  bugun: {
    cerceve: "ekran",
    notlar: [
      "Her satır, gelmeyen öğretmenin bir dersidir: saat, sınıf ve derslik.",
      "“Yerine giren” kutusundan o derse girecek öğretmeni seçersiniz.",
    ],
    alt: "Boş dersler listesi: gelmeyen Orhan Taş’ın 5, 6, 7 ve 8. derslerine Serkan Şen, Murat Ünal ve Ayşe Uçar giriyor; her adın altında nedeni yazıyor.",
    altyazi:
      "“Bugün” sekmesi: gelmeyen öğretmenin her dersi için girebilecek kişiler. Adın yanındaki ders aralığı o gün kurumda olduğu saatlerdir; önerilen saatte dersi yoktur.",
    buyukAlt:
      "“Bugün” ekranı: solda Orhan Taş “gelmedi” işaretli, sağda dört dersine giren öğretmenler.",
  },
  "bugun-gonder": {
    cerceve: "ekran",
    alt: "“Listeyi gönder” penceresi: “Orhan Taş yerine Serkan Şen” gibi satırlar, “Yazdır…”, “E-posta”, “WhatsApp için kopyala” düğmeleri ve yerine girecek öğretmenler.",
    altyazi: "Günün listesini WhatsApp için kopyalar, e-postayla gönderir ya da yazdırırsınız.",
    buyukAlt:
      "“Bugün” ekranının üstünde “Listeyi gönder” penceresi: dört dersin vekilleri ve gönderme düğmeleri.",
  },
  "kagit-ogretmen": {
    cerceve: "kagit",
    notlar: [
      "Renkli kutularda sınıfın adı ve derslik yazar.",
      "“Soru çözümü” saatleri de aynı kâğıtta durur.",
      "Üstte programın hangi tarihten geçerli olduğu yazar.",
    ],
    alt: "Ayşe Uçar’ın haftalık ders programı: çarşamba 10:00–11:40 Mezun Sayısal B, 102 dersliği; 11:50–13:30 Mezun Sayısal A, 101 dersliği; 14:20’de soru çözümü.",
    altyazi: "Öğretmenin eline geçen kâğıt: gün, saat, sınıf ve derslik.",
    buyukAlt:
      "Ayşe Uçar’ın haftalık ders kâğıdının tamamı; altında “Ders saatinden 10 dakika önce sınıfta olun” notu.",
  },
  "kagit-sinif": {
    cerceve: "kagit",
    notlar: [
      "Her kutunun üstünde dersin başlangıç ve bitiş saati yazar.",
      "Ortada dersin kısa adı, altında öğretmenin baş harfleri vardır.",
      "Art arda iki saatlik ders tek büyük kutudur.",
    ],
    alt: "Sınıfın ders kâğıdı: salı 10:00–11:40 Geo (Geometri), çarşamba 11:50–13:30 Mat (Matematik); altlarında öğretmen kısaltmaları.",
    altyazi: "Sınıfın panosuna asılacak haftalık program. Resimde Mezun Sayısal A sınıfı.",
    buyukAlt:
      "Mezun Sayısal A sınıfının haftalık ders kâğıdının tamamı; altta öğretmen ve ders adları açık yazılı.",
  },
  carsaf: {
    cerceve: "kagit",
    notlar: [
      "Her satır bir sınıf, sütunlar ders saatleridir.",
      "Kutuda dersin ve öğretmenin kısaltması yazar: “Geo KA”.",
      "Tek saatlik dersin yazısı dik durur.",
    ],
    alt: "Çarşafın köşesi: satırlarda yedi sınıf, sütunlarda gün ve ders saatleri, kutularda ders ve öğretmen kısaltması; salı günü Mezun Sayısal A’da “Geo KA”, “Fzk MÜ”, “Kim ZK”.",
    altyazi: "Çarşaf: bütün sınıfların haftası tek sayfada.",
    buyukAlt:
      "“Bütün sınıflar · Haftalık ders programı” kâğıdı: yedi sınıfın salıdan pazara dersleri tek sayfada.",
  },
  "kagit-telefon": {
    cerceve: "telefon",
    notlar: [
      "Dersler gün gün, saat sırasıyla alt alta durur.",
      "Her ders satırında saat, sınıf ve derslik yazar.",
      "Satırın solundaki renk sınıfı ayırır.",
    ],
    alt: "Telefonda Ayşe Uçar’ın haftalık ders programı: çarşamba 10:00–11:40 Mezun Sayısal B, 102 dersliği; 11:50–13:30 Mezun Sayısal A, 101 dersliği; ardından soru çözümü.",
    altyazi: "Öğretmenin telefonda okuyacağı PDF.",
    buyukAlt:
      "Ayşe Uçar’ın telefon için hazırlanan haftalık programı: günler alt alta, her derste saat, sınıf ve derslik.",
  },
  "excel-al": {
    cerceve: "ekran",
    alt: "Excel’den okunan öğretmen listesi: 13 yeni, 0 değişecek, 0 aynı; Ayşe Uçar Matematik, Hasan Kaya Türkçe; altta “Hepsini al” düğmesi.",
    altyazi:
      "“Excel’den al…”: dosyadan okunanlar önce özetlenir; siz onaylamadan program değişmez.",
    buyukAlt:
      "“Excel’den al” penceresi: solda Öğretmenler, Sınıflar, Dersler; sağda 13 yeni öğretmenin listesi.",
  },
  "ilk-acilis": {
    cerceve: "ekran",
    alt: "“Okulunuzu birlikte kuralım” ekranı: “Aklımda ya da kâğıtta” ve “Bilgisayarda bir listem var” seçenekleri, altta “Örnek okula bak”.",
    altyazi: "İlk açılış: bilgilerinizi girmeye başlarsınız ya da örnek okula bakarsınız.",
    buyukAlt:
      "Kurulumun ilk ekranı: iki seçenek yan yana, altta “Örnek okula bak” ve “Dosyadan aç”.",
  },
  "sihirbaz-ogretmen": {
    cerceve: "ekran",
    alt: "“Öğretmenleriniz kimler?” adımı: ad kutusunda “Kemal Acar” yazılı, altında Matematik, Geometri, Fizik gibi branş düğmeleri.",
    altyazi: "Öğretmenin adını yazıp branşına basarsınız, listeye eklenir.",
    buyukAlt:
      "Kurulumun öğretmen adımı: “3 öğretmen eklendi”, Ayşe Uçar, Hasan Kaya, Murat Ünal, yanlarında “Her gün gelir”.",
  },
  // Bu görüntüde uygulamanın eski adı ("Derzaman") yazıyor; 6.1'de yeniden çekilene dek hiçbir sayfada
  // kullanılmaz (İndir, "yedek" bölümü).
  "kaydet-yer": {
    cerceve: "ekran",
    alt: "“Nereye kaydedilsin” bölümü ve “Klasör seç…” düğmesi; üstte “Yerini değiştir…”, altta “Başka bilgisayara götür…”.",
    altyazi: "Kaydedilecek klasörü siz seçersiniz.",
    buyukAlt:
      "“Programlarım” ekranı: “Klasör seç…”, “Dosyadan aç…” ve “Başka bilgisayara götür…” düğmeleri.",
  },
} satisfies Record<string, Gorsel>;

export type GorselAdi = keyof typeof sahneler;

export const gorseller = {
  /** Sayfanın ilk görüntüsünün altında bir kez yazılır. */
  ortakNot: "Ekranlardaki adlar uydurmadır.",
  sahneler,
};
