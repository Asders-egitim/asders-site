// Lisans sayfası: deneme, süre bitince, lisans dosyası, kapsam, şubeler ve istek formunun sözleri.

/** Süre bitince ne olduğu tek sözdür: Lisans sayfası ve Yardım aynısını yazar. */
export const sureBitince =
  "Süre bitince programınız silinmez; açıp bakabilirsiniz. Değiştirmek, dizdirmek, yazdırmak, PDF ya da Excel almak ve göndermek için lisans gerekir.";

export const lisans = {
  seoBaslik: "Lisans",
  seoAciklama:
    "ASDers Çizelge lisansı ücretli ve bir yıllıktır. Önce 7 gün deneyin, hesap açmanız gerekmez. Süre bitince ders programınız silinmez. Fiyat için bize yazın.",
  baslik: "Lisans",
  giris: "7 gün deneyin. Lisans bir yıllıktır; fiyatı için bize yazın.",
  yazinDugme: "Lisans için yazın",
  deneme: {
    baslik: "7 gün nasıl işler?",
    metin:
      "Süre, Çizelge’ye kendi bilgilerinizi girdiğiniz ya da dosyadan aldığınız ilk gün başlar. Açıp gezmek süreyi başlatmaz. “Örnek okula bak” süreyi başlatmaz; “Örnek okulu yükle” başlatır. 7 gün boyunca her şeyi kullanabilirsiniz. Hesap açmanız, kart bilgisi vermeniz gerekmez.",
    ipucu:
      "Bilgilerinizi girmeye başlamadan öğretmenlerin gelebildiği gün ve saatleri toplayın. Böylece 7 günün hepsi denemeye kalır.",
  },
  bitince: {
    baslik: "Süre bitince ne olur?",
    giris: sureBitince,
    acikBaslik: "Açık kalanlar",
    acik: [
      "Programlarınıza bakmak, birinden öbürüne geçmek",
      "Bütün programlarınızı dosyaya kaydetmek",
      "Kaydettiğiniz dosyayı ve eski hâli yalnız bakmak için açmak",
      "Lisans dosyanızı yüklemek",
    ],
    kapaliBaslik: "Lisans gerektirenler",
    // Sıra bütün sitede aynı (H2): değiştir, dizdir, yazdır, PDF ya da Excel, gönder.
    kapali: [
      "Ders programında bir şey değiştirmek",
      "Dersleri dizdirmek",
      "Yazdırmak",
      "PDF ya da Excel almak",
      "WhatsApp ya da e-postayla göndermek",
    ],
    uyari:
      "Kaydettiğiniz dosya Excel dosyası değildir, Excel’de açılmaz. Kâğıt, PDF ve Excel çıktınızı süre bitmeden alın.",
  },
  nedir: {
    baslik: "Lisans nedir?",
    metin:
      "Lisans, deneme bittikten sonra Çizelge’yi kullanma izninizdir. Size bir dosya olarak gelir; içinde kurumunuzun adı ve bitiş tarihi yazar. Dosyanın adı .cizelge-lisans ile biter.",
    yenileme:
      "Lisans kendiliğinden yenilenmez. Süre dolunca devam edecekseniz bizden yeni lisans dosyası istersiniz.",
  },
  yukle: {
    baslik: "Lisans nasıl yüklenir?",
    adimlar: [
      "Size gelen .cizelge-lisans dosyasını bilgisayarınıza kaydedin.",
      "Çizelge’de “Ayarlar ve yardım” düğmesine basın, “Lisans” bölümünü açın.",
      "“Lisans dosyası yükle…” düğmesine basın ve dosyayı seçin.",
    ],
    bitmisse:
      "Süreniz bitmişse açılışta “Lisans gerekli” penceresi çıkar. Aynı düğme orada da vardır.",
    not: "Yüklerken internet gerekmez. Kullandığınız her bilgisayara ve her tarayıcıya ayrı yüklersiniz.",
  },
  kapsam: {
    baslik: "Kaç bilgisayarda kullanılır?",
    metin:
      "Kaç bilgisayarı ve kaç şubeyi kapsadığını fiyatla birlikte söylüyoruz; lisans isterken kaç yerde kullanacağınızı yazın. Lisans kurumunuzun adına yazılır, dosya her bilgisayara ayrı yüklenir.",
  },
  subeler: {
    baslik: "Birden çok şubeniz mi var?",
    metin:
      "Bulut yedeğini kurarsanız her şubenin programı ayrı durur, kurumun sahibi hepsini görür. Başkasına yetki verirsiniz: “Program yapabilir” ya da “Yalnız görür”.",
    ogretmen:
      "İki şubede ders veren öğretmenin öbür şubedeki saatleri programda görünür; çakışınca Çizelge uyarır. Dizerken bu saatlerden kaçınır ama her zaman başaramaz.",
    dosya:
      "Bulut kullanmıyorsanız her şube programını merkeze dosya olarak gönderebilir. Merkezde “Dosyadan aç…” dosyayı ayrı bir program olarak ekler, öbürlerinin üstüne yazmaz. Bütün şubeler ASDers Çizelge’nin aynı sürümünü kullanmalıdır.",
    sonuc:
      "Şubelerinizi merkezden görmek istiyorsanız Çizelge size uyar. Bulut yedeği gerekir; bulutsuz her şube yalnız kendi programını görür.",
  },
  birakirsa: {
    baslik: "ASDers işi bırakırsa ne olur?",
    metin:
      "Bilgisayara kurulu Çizelge ve “ASDers-Cizelge.html” dosyası, lisans süreniz boyunca bize bağlanmadan çalışır; lisans internetsiz doğrulanır. Programlarınız bilgisayarınızda durur.",
    tarayici:
      "Tarayıcıda açılan sürüm bizim adresimizden gelir; adres kapanırsa çalışacağına söz veremeyiz. Yeni lisans da verilemez: süreniz dolunca programınız ve kaydettiğiniz dosya yalnız bakmak için açılır. Değiştiremez, yazdıramaz, gönderemez, PDF ya da Excel alamazsınız.",
  },
  yazinca: {
    baslik: "Yazınca ne olur?",
    adimlar: [
      "Mesajınızı Alparslan Semiz yanıtlar.",
      "Fiyatı, kaç bilgisayarı ve şubeyi kapsadığını ve ödeme yolunu size yazar.",
      "Anlaşırsak lisans dosyanız e-postanıza gelir, yukarıdaki gibi yüklersiniz.",
    ],
    sure: "Yanıtımızı beklerken programınız kapanmasın diye süre bitmeden yazın.",
    resmi:
      "Resmî kurumsanız yazılı fiyat teklifini formdan isteyin; fatura sorularınızı da yazın. Satın alma süreciniz 7 günden uzunsa önce yazın, denemeyi sonra başlatın.",
  },
  istek: {
    baslik: "Lisans için yazın",
    not: "Bu form sipariş değildir; yazmak sizi bağlamaz.",
    giris: "Ad, kurum ve e-posta yeter.",
    /** Kapalı kutu: isteğe bağlı beş alan. */
    ekle: "İsterseniz telefon, sayı ve mesaj ekleyin",
    // Betik kapalıyken form yoktur: konusu yazılı e-posta bağlantısının konusu.
    epostaKonusu: "ASDers Çizelge lisansı",
    kurum: "Kurumunuzun adı (yoksa kendi adınız)",
    ad: "Adınız ve soyadınız",
    eposta: "E-posta adresiniz",
    epostaYardim: "Yanıtı ve lisans dosyanızı bu adrese göndeririz.",
    telefon: "Telefonunuz (isterseniz)",
    telefonYardim: "Telefonla konuşmak istiyorsanız yazın.",
    ogretmen: "Kaç öğretmeniniz var? (isterseniz)",
    ogretmenYardim: "Kurumunuzun büyüklüğünü bilmemiz için sorarız.",
    sube: "Kaç şube? (isterseniz)",
    bilgisayar: "Kaç bilgisayarda kullanacaksınız? (isterseniz)",
    mesaj: "Mesajınız (isterseniz)",
    mesajYardim: "Sormak istediklerinizi yazın.",
    tesekkur:
      "Teşekkürler, mesajınız bize ulaştı. Yanıtımızı bildirdiğiniz e-posta adresine göndereceğiz.",
    epostaBos: "Lisans dosyasını gönderebilmemiz için e-posta adresinizi yazın.",
    epostaYanlis: "Bu e-posta adresi eksik görünüyor. ad@example.com biçiminde yazın.",
    telefonYanlis:
      "Bu telefon numarası eksik görünüyor. Alan koduyla birlikte yazın ya da boş bırakın.",
    sayiYanlis: "1 ile 9999 arasında bir sayı yazın ya da boş bırakın.",
  },
};
