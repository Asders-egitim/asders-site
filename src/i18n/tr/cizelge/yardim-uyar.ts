// Yardım: "ASDers Çizelge kurumuma uyar mı?" soruları.
import { lisans } from "./lisans";
import { okulKapsami, uygunDegil, yapmadiklari } from "./yapmaz";
import type { YardimBolumu } from "./yardim-tip";

export const uyarMi: YardimBolumu = {
  kimlik: "uyar-mi",
  baslik: "ASDers Çizelge kurumuma uyar mı?",
  giris: `Haftalık sabit sınıf dersi veren kurs, dershane ve etüt merkezine uyar. ${okulKapsami} Hafta sonu dersleri ve başka kurumda da çalışan öğretmenler sorun değil.`,
  uymaz: { baslik: "Bunlar gerekiyorsa size uygun değildir", maddeler: uygunDegil },
  sorular: [
    {
      kimlik: "okul",
      soru: "Okulda da kullanılır mı?",
      acik: true,
      yanit: [
        "Seçmeli ders, sınıfı bölme ve nöbet listesi gerekmiyorsa evet. Ders günlerini siz seçersiniz: Türkçe kullanımda yeni okul salıdan pazara hazır gelir, pazartesiden cumaya da yapabilirsiniz. Lise ve ortaokul için hazır ders saatleri vardır. Laboratuvar ve spor salonu gibi ortak yerleri dersine bağlarsınız. Ama ASDers Çizelge sınıfları birleştirmez ve gruplara bölmez. Seçmeli ders ve iki öğretmenli ders düzenlemez; nöbet listesi de hazırlamaz. Okulunuzun haftası bunlara bağlıysa size uygun değildir.",
      ],
    },
    {
      kimlik: "neyi-yapmaz",
      soru: "ASDers Çizelge neyi yapmaz?",
      yanit: [
        "Denemeden önce bilin. İlk üç maddeden biri size gerekiyorsa Çizelge size uygun değildir.",
      ],
      sirasiz: true,
      maddeler: yapmadiklari,
    },
    {
      kimlik: "karma",
      soru: "Karma kurumuz: sınıf, birebir ve atölye",
      yanit: [
        "Sınıf derslerinize uyar. Birebir dersler için ayrı bir bölüm yok. Tek odada, sabit saatlerde yapılan atölye bir sınıf gibi yazılır. 7 günlük denemede sınıf derslerinizle deneyin; birebir için bize yazın, birlikte bakalım.",
      ],
      baglanti: { ad: "Bize yazın", yol: "iletisim/?konu=baska" },
      ara: "karma kurum grup dersi birebir özel ders resim atölyesi müzik",
    },
    {
      kimlik: "iki-sube",
      soru: "İki şubemiz var, uyar mı?",
      yanit: [lisans.subeler.metin, lisans.subeler.ogretmen, lisans.subeler.sonuc],
      baglanti: { ad: "Birden çok şubeniz mi var?", yol: "cizelge/lisans/#subeler" },
      ara: "2 şube iki şubeli şubeler",
    },
    {
      kimlik: "buyuk-okul",
      soru: "Büyük bir okulum var, ASDers Çizelge yeter mi?",
      yanit: [
        "Seçmeli ders, sınıfı bölme ve nöbet listesi gerekiyorsa hayır, size uygun değildir. Gerekmiyorsa kendi listenizle deneyin; en büyük denememiz 40 öğretmen ve 24 sınıftı.",
      ],
    },
    {
      kimlik: "kucuk-kurum",
      soru: "Kurumum küçük, bana fazla gelir mi?",
      yanit: [
        "5 öğretmenli bir etüt merkezi de kullanabilir. Öğretmen azsa yazacağınız liste de kısadır; kuralları ve derslikleri boş bırakabilirsiniz. İşinize yarayıp yaramadığını 7 günlük denemede kendi listenizle görürsünüz.",
      ],
    },
    {
      kimlik: "etut",
      soru: "Etüt merkeziyiz, uyar mı?",
      yanit: [
        "Sınıf dersleriniz için evet; öğrenciye birebir etüt saati yazacaksanız hayır. Çizelge haftalık sabit sınıf derslerini dizer ve öğretmenin soru çözüm saatini ayırır.",
      ],
    },
    {
      kimlik: "birebir",
      soru: "Birebir ders veriyoruz, uyar mı?",
      yanit: [
        "Çizelge sınıf dersleri için yapıldı; birebir ders için ayrı bir bölümü yoktur, tek seferlik telafi dersini de başka güne yazmaz.",
      ],
      baglanti: {
        ad: "Birebirin yanında sınıf dersi de veriyorsanız buraya bakın",
        yol: "cizelge/yardim/#karma",
      },
    },
    {
      kimlik: "tek-basina",
      soru: "Tek başıma özel ders veriyorum, uyar mı?",
      yanit: [
        "Çizelge kurumlar için yapıldı; tek başınıza ders veriyorsanız öğrenci, ücret ve telafi takibi bulamazsınız.",
        "Lisans bir kurum adına yazılır; kurumunuz yoksa yazın, birlikte bakalım.",
      ],
    },
    {
      kimlik: "muzik-resim",
      soru: "Müzik ya da resim kursuyuz, uyar mı?",
      yanit: [
        "Tek odada, sabit saatlerde yapılan atölye bir sınıf gibi yazılır. Branş düğmelerinde “Resim” yoksa “Başka…” ile yazarsınız.",
        "Bir ders belli bir odada yapılıyorsa, örneğin piyano odasında, o odayı dersin yeri olarak seçersiniz. Bir ders aynı anda iki derslik kullanmaz.",
      ],
      ara: "resim atölyesi müzik kursu piyano grup dersi",
    },
    {
      kimlik: "aksam-hafta-sonu",
      soru: "Akşam ve hafta sonu kursuyuz, uyar mı?",
      yanit: [
        "Evet. Ders günlerini ve saatlerini siz yazarsınız; akşam saatleri de olur, hafta sonuna ayrı saat verirsiniz.",
        "Okula giden sınıfın gündüz saatlerini “Sınıflar” sekmesindeki “Müsaitlik” tablosunda kapatırsınız; o saatlere ders konmaz.",
      ],
      baglanti: { ad: "“Müsaitlik” tablosu", yol: "cizelge/ozellikler/#musaitlik" },
      ara: "akşam kursu hafta içi akşam cumartesi pazar okuldan sonra",
    },
    {
      kimlik: "dil-kursu",
      soru: "Yabancı dil kursuyuz, uyar mı?",
      yanit: [
        "Çizelge akşam ve hafta sonu sınıflarınızı ve başka yerde de çalışan öğretmenlerinizi dizer. Her sınıfa ayrı ders süresi veremezsiniz; süreyi yalnız gün gün değiştirirsiniz.",
      ],
      ara: "yarı zamanlı part time akşam grubu ingilizce dil okulu hafta sonu",
    },
    {
      kimlik: "halk-egitim",
      soru: "Belediye ya da halk eğitim kursuyuz, uyar mı?",
      yanit: [
        "Haftalık sabit saatlerde yürüyen kurslarda uyar. Haftanın yedi gününden istediklerinizi seçersiniz. Ders saatlerini siz yazarsınız, akşam saatleri de olur; istediğiniz güne ayrı saat verirsiniz.",
        "Her grup Çizelge’de bir sınıftır; aynı dersliğe aynı saatte iki ders konmaz. Atölye gibi bir yer isteyen dersi oraya bağlarsınız.",
        "Öğretici değişirse dersi yeni öğretmene aktarırsınız: ona uyan saatler yerinde kalır, uymayanlar dizilmeyen derslere döner.",
        "Sınıfları birleştirmeniz, bölmeniz ya da nöbet listesi hazırlamanız gerekiyorsa size uygun değildir. Çizelge binalar arası yol süresini de hesaba katmaz.",
        "Resmî kurumsanız satın alma ve fatura sorularınızı yazın, birlikte bakalım.",
      ],
      baglanti: { ad: "Lisans için yazın", yol: "cizelge/lisans/#yaz" },
      ara: "halk eğitim merkezi belediye meslek sanat kursu usta öğretici akşam",
    },
    {
      kimlik: "yurt-disi",
      soru: "Türkiye dışında kullanılır mı?",
      yanit: [
        "Kullanılır. Çizelge Türkçe, İngilizce, Almanca, İspanyolca ve Fransızca çalışır, kâğıtlar da o dilde çıkar. Yalnız hafta sonu ders veren bir kurs da o günleri seçer. Hazır resmî tatil listesi yalnız Türkçe kullanımda gelir ve Türkiye’nin tatilleridir; öbür tatilleri elle yazarsınız.",
      ],
    },
    {
      kimlik: "kac-ogretmen",
      soru: "Kaç öğretmene kadar kullanılır?",
      yanit: [
        "Çizelge’de konmuş bir sınır yok. En büyük denememizde (Çizelge 5.0, örnek bir kurumun bilgileriyle) 40 öğretmen, 24 sınıf ve 864 ders saati vardı; hepsi dizildi. Daha büyüğünü ölçmedik, kurumunuz büyükse önce kendi listenizle deneyin.",
      ],
    },
  ],
};
