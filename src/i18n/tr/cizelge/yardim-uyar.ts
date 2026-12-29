// Yardım: "ASDers Çizelge kurumuma uyar mı?" soruları.
import { lisans } from "./lisans";
import { dahaSonra, isiDegil, okulKapsami, siradaOlan, sozYok, uygunDegil } from "./yapmaz";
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
        "Seçmeli ders ve sınıfı bölme gerekmiyorsa evet. Ders günlerini siz seçersiniz: pazartesiden cumaya da olur. Lise ve ortaokul için hazır ders saatleri vardır. Laboratuvar ve spor salonu gibi ortak yerleri dersine bağlarsınız. Nöbet yerlerini yazarsanız nöbetleri de dağıtır.",
        "Sınıfları birleştirmez, iki öğretmenli ders düzenlemez. Okulunuzun haftası bunlara bağlıysa size uygun değildir.",
      ],
    },
    {
      kimlik: "neyi-yapmaz",
      soru: "ASDers Çizelge neyi yapmaz?",
      yanit: [
        "Bugün bunlar yoktur. Sınıfı bölme, seçmeli ders ya da ortak çalışma gerekiyorsa Çizelge size uygun değildir.",
      ],
      obekler: [
        {
          baslik: "Sırada olanlar",
          maddeler: siradaOlan,
          baglanti: { ad: "Sırada ne var?", yol: "cizelge/#sirada" },
        },
        { baslik: "Daha sonra", maddeler: dahaSonra },
        { baslik: "Çizelge’nin işi olmayanlar", maddeler: isiDegil },
      ],
      son: sozYok,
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
        "Seçmeli ders ve sınıfı bölme gerekiyorsa hayır, size uygun değildir. Gerekmiyorsa kendi listenizle deneyin; 5 ile 50 sınıf arasında 120 örnek okuldan 108’i eksiksiz dizildi.",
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
        "Sınıf dersleriniz için evet; öğrenciye birebir etüt saati yazacaksanız hayır. Çizelge haftalık sabit sınıf derslerini dizer. Öğretmenin boş saatine etüt ya da soru çözüm saati eklersiniz.",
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
        "Tek odada, sabit saatlerde yapılan atölye bir sınıf gibi yazılır. Aradığınız branş listede yoksa “Branş ekle” ile yazarsınız.",
        "Bir ders belli bir odada yapılıyorsa, örneğin piyano odasında, o odayı dersin yeri olarak seçersiniz. Bir ders aynı anda iki derslik kullanmaz.",
      ],
      ara: "resim atölyesi müzik kursu piyano grup dersi",
    },
    {
      kimlik: "aksam-hafta-sonu",
      soru: "Akşam ve hafta sonu kursuyuz, uyar mı?",
      yanit: [
        "Evet. Ders günlerini ve saatlerini siz yazarsınız; akşam saatleri de olur, hafta sonuna ayrı saat verirsiniz.",
        "Okula giden sınıfın gündüz saatlerini “Sınıflar” sekmesinde sınıfa basıp “Müsaitliği değiştir” ile kapatırsınız; o saatlere ders konmaz.",
      ],
      baglanti: { ad: "Gelemediği saatler", yol: "cizelge/ozellikler/#musaitlik" },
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
        "Haftalık sabit saatlerde yürüyen kurslarda uyar; günleri ve saatleri siz seçersiniz, akşam da olur. Her grup Çizelge’de bir sınıftır; atölye isteyen dersi oraya bağlarsınız.",
        "Öğretici değişirse dersi yeni öğretmene aktarırsınız. Sınıfları birleştirmeniz ya da bölmeniz gerekiyorsa size uygun değildir; binalar arası yol süresi de hesaba katılmaz.",
        "Satın alma ve fatura sorularınızı yazın.",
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
        "Çizelge’de konmuş bir sınır yok. Örnek bir kurumda (Çizelge 5.0) 40 öğretmen, 24 sınıf ve 864 ders saati vardı; hepsi dizildi. Sonra 5 ile 50 sınıf arasında 120 örnek okul denedik; 108’i eksiksiz dizildi. Kurumunuz büyükse önce kendi listenizle deneyin.",
      ],
    },
  ],
};
