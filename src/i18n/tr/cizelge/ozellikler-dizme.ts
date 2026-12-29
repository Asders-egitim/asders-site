// Özellikler: haftayı dizme, elle taşıma, kurallar ve günlük işler.
import type { Bolum } from "./ozellik-tip";

export const dizmeBolumleri: readonly Bolum[] = [
  {
    kimlik: "program",
    baslik: "Haftayı dizdirin",
    ozet: "“Programı diz” düğmesine basın; Çizelge dersleri kurallarınıza göre dizer.",
    gorsel: "hafta",
    maddeler: [
      [
        "Dizme",
        "“Kalanı diz” dizilmeyen dersleri kurallarınıza göre dizer. Hafta boşken bu düğmenin adı “Programı diz” olur.",
      ],
      [
        "Durdurma ve sabitleme",
        "Dizme sürerken durdurabilirsiniz. Sabitlediğiniz dersler yerinden oynamaz. Bir ders başka türlü sığmıyorsa sabitlemedikleriniz yer değiştirebilir; Çizelge bunu size söyler.",
      ],
      [
        "Boş saatler",
        "Dersler dizilince Çizelge öğretmenlerin ve sınıfların boş saatlerini azaltmaya çalışır. Yine de arada boş saat kalabilir.",
      ],
      [
        "Baştan dizme",
        "“Baştan diz” düğmesi önce “Program baştan dizilsin mi?” diye sorar. Onaylarsanız sabitlemediğiniz dersler yeniden dizilir. Daha az saat dizilirse eldeki programınız korunur.",
      ],
      ["Görünüm", "Haftalık programa öğretmenlere göre ya da sınıflara göre bakabilirsiniz."],
      [
        "Renkler",
        "Ders kutularının rengi öğretmene, sınıfa, dersliğe ya da branşa göre değişir. Öğretmenin ve sınıfın rengini hazır 36 renkten seçersiniz.",
      ],
    ],
  },
  {
    kimlik: "elle",
    baslik: "Dersi elle taşıyın",
    ozet: "Dersi sürükleyin; konamayacağı yerde nedeni yazar.",
    gorsel: "tasi-neden",
    maddeler: [
      ["Taşıma", "Dersi sürükleyin ya da önce derse, sonra yeni saatine basın."],
      ["Uygun saat", "Uygun saatler yeşil işaretlenir. Dersin konamayacağı yerde nedeni yazar."],
      [
        "Yer değiştirme",
        "Dersi dolu bir saate bırakırsanız ve kurallar izin verirse Çizelge “Dersler yer değiştirsin mi?” diye sorar. “Yer değiştir” derseniz ikisi de sabitlenir.",
      ],
      [
        "Sabitleme",
        "Elle koyduğunuz ders kendiliğinden sabitlenir. “Yerine sabitle” ve “Sabitlemeyi kaldır” ile bunu değiştirirsiniz.",
      ],
      [
        "Geri alma",
        "“Geri al” ve “İleri al” düğmeleri ekranın üstünde hep durur; Çizelge açıkken, aynı gün içinde son 30 işlemi hatırlar.",
      ],
    ],
  },
  {
    kimlik: "sigmayan",
    baslik: "Ders sığmayınca ne olur?",
    ozet: "Çizelge kaç saatin dizilmediğini yazar, bulabildiyse nedenini ve önerisini gösterir.",
    gorsel: "sigmayinca",
    maddeler: [
      [
        "Nedeni",
        "Kapalı saatler ve kurallar çok sıkıysa bazı dersler dizilmeyebilir. Çizelge kaç ders saatinin dizilmediğini yazar, bulabildiyse nedenini söyler.",
      ],
      [
        "Öneri",
        `Bulabilirse dersin sığması için neyin değişebileceğini de önerir; örneğin bir öğretmenin bir saat daha gelmesini. “Dene” ile haftanın nasıl olacağını görür, beğenmezseniz geri alırsınız. Bilgisayara kurulu Çizelge öneriyi tarayıcıdakinden daha hızlı arar.`,
      ],
      [
        "Dizilmeyen ders",
        "Dizilmeyen derse sağ tıklayıp (dokunmatik ekranda basılı tutup) “Neden dizilmedi?” deyin.",
      ],
    ],
  },
  {
    kimlik: "musaitlik",
    baslik: "“Müsaitliği değiştir”: kim ne zaman gelemiyor",
    ozet: "Öğretmenin gelemediği günü ya da saati kapatırsınız; oraya ders konmaz.",
    gorsel: "musaitlik",
    maddeler: [
      [
        "Öğretmenler",
        "“Öğretmenler” sekmesinde öğretmene, sonra “Müsaitliği değiştir”e basın. Her satır bir gün, her sütun bir ders saatidir. Gelemediği günü ya da saati kapatıp “Bitti” deyin.",
      ],
      [
        "Sınıflar",
        "“Sınıflar” sekmesinde sınıfa basınca aynı tablo o sınıf içindir. Okula giden sınıfın gündüz saatlerini burada kapatırsınız.",
      ],
      [
        "Hepsini görmek",
        "Listede “Listeyi genişlet” derseniz herkesin gelemediği günleri yan yana görürsünüz.",
      ],
      ["Derslik ve ders", "Dersliğin ve tek bir dersin de kapalı saatleri olabilir."],
      [
        "İstenmeyen saat",
        "Kapalı saat kesindir, oraya ders konmaz. Öğretmen “Bu saati istemem” derse bunun için ayrı bir işaret yoktur. Saati açık bırakın, programı dizdirdikten sonra dersi elle taşıyın.",
      ],
      [
        "Sonradan kapatma",
        "Dizilmiş haftada bir saati sonradan kapatırsanız ders silinmez, “!” ile işaretlenir. “Başka saate diz” düğmesiyle taşıtırsınız.",
      ],
    ],
  },
  {
    kimlik: "gun-degisti",
    baslik: "Öğretmenin günü değiştiyse",
    ozet: "Haftayı baştan dizmeniz gerekmez. “Başka saate diz” yalnız o saatlerdeki dersleri taşır.",
    maddeler: [
      [
        "İşaretleyin",
        "Öğretmenin sayfasında “Müsaitliği değiştir” deyip yeni kapalı günü ya da saati işaretleyin. O saatlerde kalan dersler silinmez; haftalık programda “!” ile görünür.",
      ],
      [
        "Taşıtın",
        "“Başka saate diz” düğmesine basın. Çizelge yalnız o dersleri açık ve boş saatlere taşır. Sabit dersler, elle koyduklarınız da, yerinde kalır.",
      ],
      ["Kalanı", "Yeri bulunamayan ders yerinde kalır; Çizelge bunu söyler, siz elle taşırsınız."],
    ],
  },
  {
    kimlik: "kurallar",
    baslik: "Kurallar: “Şart” mı, “Mümkünse” mi?",
    ozet: "“Şart” dediğiniz kural bozulmaz; “Mümkünse” dediğiniz gerekirse bozulur.",
    gorsel: "kurallar",
    tablo: {
      baslik: "Sizin açıp kapattığınız kurallar",
      sutunlar: ["“Şart” olur mu?", "Sayı"],
      hepTablo: true,
      satirlar: [
        ["Öğretmenin arka arkaya verdiği en çok ders", "Evet", "Okul geneli; öğretmene ayrıca"],
        ["Öğretmenin günde verdiği en çok ders", "Evet", "Okul geneli; öğretmene ayrıca"],
        ["Öğretmenin günde verdiği en az ders", "Hayır", "Okul geneli; öğretmene ayrıca"],
        ["Öğretmenin haftada geldiği en çok gün", "Evet", "Okul geneli; öğretmene ayrıca"],
        ["Öğretmenin günde kurumda kaldığı en çok saat", "Evet", "Okul geneli; öğretmene ayrıca"],
        [
          "Sınıfın aynı dersten günde gördüğü en çok saat",
          "Evet",
          "Okul geneli; sınıfa ve derse ayrıca",
        ],
        ["Sınıfın günde gördüğü en çok ders saati", "Evet", "Okul geneli; sınıfa ayrıca"],
        ["Bir dersin iki günü arasındaki en az boş gün", "Evet", "Okul geneli; derse ayrıca"],
        [
          "Öğretmenin dersleri arasındaki en çok boş saat",
          "Hayır",
          "Okul geneli; öğretmene ayrıca evet ya da hayır",
        ],
        [
          "Sınıfın dersleri arasındaki en çok boş saat",
          "Hayır",
          "Okul geneli; sınıfa ayrıca evet ya da hayır",
        ],
      ],
    },
    ayrintilar: [
      {
        baslik: "ASDers Çizelge’nin her zaman uyduğu sekiz kural",
        maddeler: [
          "Bir öğretmen aynı saatte iki sınıfta olmaz.",
          "Bir sınıfın aynı saatte iki dersi olmaz.",
          "Aynı dersliğe aynı saatte iki ders konmaz. Sınıfın dersliği ve dersin yeri boşsa, sayı sınırı da yoksa bu denetim yapılmaz.",
          "Öğretmenin, sınıfın, dersliğin ve dersin kapalı saatine ders konmaz.",
          "Öğretmenin ek saatine (soru çözümü, etüt, kulüp) ders konmaz.",
          "“Aynı gün olmasın” dediğiniz iki ders aynı güne gelmez.",
          "İki ya da üç saatlik ders aynı günde art arda konur; haftada 5 saatlik bir ders 2+2+1 diye bölünebilir.",
          "Sabitlediğiniz ders yerinden oynamaz.",
        ],
      },
      {
        baslik: "Ayrıntı: “Kapalı”, boş saat ve öğle arası",
        paragraflar: [
          "Her kuralı “Kapalı” ya da “Mümkünse” yaparsınız, tabloda “Evet” yazanları “Şart” da yapabilirsiniz; sayısını da siz yazarsınız. “Kapalı”, o kuralı kullanmadığınız anlamına gelir. Uyulmayan “Mümkünse” kuralını Çizelge sayar ve gösterir.",
          "Kurumda kalınan saat, ilk dersten son derse kadardır; aradaki boş saatler dâhildir.",
          "Boş saat kuralı “Şart” yapılamaz. “Öğretmenler dersler arasında az beklesin” kuralında günde en çok 1 boş saat seçebilirsiniz. Çizelge boş saatleri azaltmaya çalışır, kurala uymayan yerleri gösterir.",
          "Öğle arası için ayrı bir ayar vardır: “2-3 saatlik dersler öğle arasının iki yanına bölünmesin”. Başlangıçta açıktır, isterseniz kapatırsınız.",
        ],
      },
    ],
  },
  {
    kimlik: "bugun",
    baslik: "“Bugün”: gelmeyenin dersine kim girecek",
    ozet: "Öğretmenin adına basın; boş kalan her derse girebilecekler, nedeniyle sıralanır.",
    gorsel: "bugun-gonder",
    maddeler: [
      [
        "Kim gelmedi",
        "“Kim gelmedi?” altında öğretmenin adına basarsınız. Ne zaman olmayacağını seçersiniz: bütün gün, öğleden önce, öğleden sonra ya da belli bir dersten başlayarak.",
      ],
      [
        "Öneriler",
        "Boş kalan her ders için o saatte boş olan öğretmenler sıralanır. Gelip gelemeyeceğini siz sorarsınız. Her adın yanında neden önerildiği yazar: branşı, o gün hangi dersler arasında kurumda olduğu ve bu ay kaç kez başkasının dersine girdiği.",
      ],
      [
        "Yerine koyma",
        "Boş derslere o saatte okulda olan öğretmenler önerilir, ama onaylamadan yazılmaz. “Önerilenleri onayla” hepsini tek basışta yazar. Biri kabul etmezse “Kabul etmedi” deyin, Çizelge başkasını önerir. Kimse girmeyecekse “Boş geçsin” dersiniz.",
      ],
      ["Nöbet", "Gelmeyen öğretmenin o günkü nöbeti de görünür; yerine başka nöbetçi önerilir."],
      [
        "Telafi",
        "Ayrı bir bölümü yoktur. “Bir dersi değiştir…” ile bir dersi aynı gün içinde başka saate alabilirsiniz; başka güne telafi yazılamaz. “Sınıf gezide…” ile sınıfın o günkü dersleri kaldırılır.",
      ],
      [
        "Önceden biliniyorsa",
        "Tarihi o güne getirin (oklarla ya da üstteki tarih düğmesiyle), sonra öğretmenin adına basın. O günün derslerine girecekleri önceden seçersiniz.",
      ],
      [
        "Yalnız bu hafta",
        "Bir dersi yalnız bu haftalığına başka güne taşıyamazsınız. Aynı gün içinde saatini değiştirir, yerine birini koyar ya da dersi boş geçirirsiniz.",
      ],
      [
        "Günün listesi",
        "Yazdırır, WhatsApp için kopyalar ya da e-postada açarsınız. Listeyi siz gönderirsiniz.",
      ],
      [
        "Ay raporu",
        "“Ay raporu” kimin kaç kez başkasının dersine girdiğini ve kimin kaç gün gelmediğini sayar. Ders sayısına yalnız başkasının yerine girilen dersler katılır. Ücret hesaplamaz. Raporu Excel dosyasına kaydedebilirsiniz.",
      ],
      [
        "Haftalık program",
        "Bu sekmede yazdıklarınız seçtiğiniz tarihe aittir. Haftalık programınız değişmez.",
      ],
    ],
  },
  {
    kimlik: "deneme-etut",
    baslik: "Deneme, soru çözüm ve etüt saatleri",
    ozet: "Öğretmenin boş saatine soru çözümü, etüt ya da kulüp eklersiniz. Çizelge deneme saati planlamaz.",
    maddeler: [
      [
        "Soru çözüm",
        "Öğretmenin sayfasında “Daha fazla”ya, sonra “Ek saatler…”e basın. “Ekle” deyip günü, ders saatini ve adını seçin. O saate ders konmaz. Saat, öğretmen kâğıdında görünür, sınıf kâğıdında görünmez.",
      ],
      [
        "Deneme sınavı",
        "Çizelge deneme saati planlamaz. Her hafta aynı saatteyse sınıfın sayfasında “Müsaitliği değiştir” ile o saati kapatın. Tek bir güne özelse “Bugün” sekmesinde “Sınıf gezide…” ile o günün derslerini kaldırın.",
      ],
      ["Etüt", "Etüt saati öğretmene eklenir; Çizelge öğrenciye etüt yazmaz."],
    ],
  },
];
