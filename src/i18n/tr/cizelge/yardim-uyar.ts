// Yardım: "ASDers Çizelge kurumuma uyar mı?" soruları.
import { lisans } from "./lisans";
import { yapmadiklari } from "./yapmaz";
import type { YardimBolumu } from "./yardim-tip";

export const uyarMi: YardimBolumu = {
  kimlik: "uyar-mi",
  baslik: "ASDers Çizelge kurumuma uyar mı?",
  giris:
    "Haftalık sabit grup dersi veren kurs, dershane ve etüt merkezine uyar; seçmeli dersi ve grup bölmesi olmayan okula da. Hafta sonu dersleri ve başka kurumda da çalışan öğretmenler sorun değil.",
  sorular: [
    {
      kimlik: "neyi-yapmaz",
      soru: "ASDers Çizelge neyi yapmaz?",
      yanit: ["Denemeden önce bilin; işiniz bunlardan birine bağlıysa Çizelge size uymayabilir."],
      sirasiz: true,
      maddeler: yapmadiklari,
    },
    {
      kimlik: "karma",
      soru: "Karma kurumuz: grup, birebir ve atölye",
      yanit: [
        "Grup derslerinize uyar. Birebir dersler için ayrı bir bölüm yok. Tek odada, sabit saatlerde yapılan atölye bir grup gibi yazılır. 7 günlük denemede grup derslerinizle deneyin; birebir için bize yazın, birlikte bakalım.",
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
      kimlik: "okul",
      soru: "Okulda da kullanılır mı?",
      yanit: [
        "Ders günlerini siz seçersiniz: Türkçe kullanımda yeni okul salıdan pazara hazır gelir, pazartesiden cumaya da yapabilirsiniz. Lise ve ortaokul için hazır ders saatleri vardır. Ama ASDers Çizelge sınıfları birleştirmez ve gruplara bölmez. Seçmeli ders, iki öğretmenli ders ve ortak laboratuvar düzenlemez; nöbet listesi de hazırlamaz. Okulunuzun haftası bunlara bağlıysa size uygun değildir.",
      ],
    },
    {
      kimlik: "buyuk-okul",
      soru: "Büyük bir okulum var, ASDers Çizelge yeter mi?",
      yanit: [
        "En büyük denememiz 40 öğretmen ve 24 sınıftı. Seçmeli ders, grup bölme ve nöbet yoktur; okulunuzun haftası bunlara bağlıysa Çizelge uymaz.",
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
        "Çizelge haftalık sabit sınıf derslerini dizer ve öğretmenin soru çözüm saatini ayırır. Öğrenciye etüt yazmaz.",
      ],
    },
    {
      kimlik: "birebir",
      soru: "Birebir ders veriyoruz, uyar mı?",
      yanit: [
        "Çizelge sınıf ve grup dersleri için yapıldı; birebir ders için ayrı bir bölümü yoktur, telafi dersini de başka güne yazmaz.",
      ],
      baglanti: { ad: "Grup ve birebir birlikte veriyorsanız", yol: "cizelge/yardim/#karma" },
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
        "Tek odada, sabit saatlerde yapılan atölye bir grup gibi yazılır. Branş düğmelerinde “Resim” yoksa “Başka…” ile yazarsınız.",
        "Çizelge odayı derse göre seçmez, her gruba tek derslik yazılır. Bir grubunuz derse göre oda değiştiriyorsa (örneğin piyano odası) Çizelge size uymaz.",
      ],
      ara: "resim atölyesi müzik kursu piyano grup dersi",
    },
    {
      kimlik: "dil-kursu",
      soru: "Yabancı dil kursuyuz, uyar mı?",
      yanit: [
        "Çizelge akşam ve hafta sonu gruplarınızı ve başka yerde de çalışan öğretmenlerinizi dizer. Her gruba ayrı ders süresi veremezsiniz; süreyi yalnız gün gün değiştirirsiniz.",
      ],
    },
    {
      kimlik: "halk-egitim",
      soru: "Halk eğitim merkeziyiz, uyar mı?",
      yanit: [
        "Çizelge haftalık sabit kursların öğretmen ve derslik çakışmasını önler; binalar arası yol süresini hesaba katmaz.",
        "Resmî kurumsanız satın alma ve fatura sorularınızı yazın, birlikte bakalım.",
      ],
      baglanti: { ad: "Lisans için yazın", yol: "cizelge/lisans/#yaz" },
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
        "Çizelge’de konmuş bir sınır yok. En büyük denememizde (Çizelge 5.0, örnek bir kurumun bilgileriyle) 40 öğretmen, 24 sınıf ve 864 ders saati vardı; hepsi yerleşti. Daha büyüğünü ölçmedik, kurumunuz büyükse önce kendi listenizle deneyin.",
      ],
    },
  ],
};
