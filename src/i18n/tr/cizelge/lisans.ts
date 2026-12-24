// Lisans sayfası: deneme, süre bitince, lisans dosyası, kapsam, şubeler ve istek formunun sözleri.
import { gelecekEki } from "./surum-sozu";

export const lisans = {
  seoBaslik: "Lisans",
  seoAciklama:
    "ASDers Çizelge lisansı ücretli ve bir yıllıktır. Önce 7 gün deneyin, hesap açmanız gerekmez. Süre bitince ders programınız silinmez. Fiyat için bize yazın.",
  baslik: "Lisans",
  giris:
    "ASDers Çizelge’nin lisansı ücretlidir ve bir yıllıktır. Fiyatı şimdilik sitede belirtmiyoruz. Bize yazın, söyleyelim. Önce 7 gün deneyebilirsiniz.",
  yazinDugme: "Lisans için yazın",
  icindekiler: "Bu sayfadaki bölümler",
  deneme: {
    baslik: "7 gün nasıl işler?",
    metin:
      "Süre, Çizelge’ye kendi bilgilerinizi girdiğiniz ya da dosyadan aldığınız ilk gün başlar. Açıp gezmek ve “Örnek okula bak” ile örneği incelemek süreyi başlatmaz. 7 gün boyunca her şeyi kullanabilirsiniz. Hesap açmanız, kart bilgisi vermeniz gerekmez.",
    ipucu:
      "Bilgilerinizi girmeye başlamadan öğretmenlerin gelebildiği gün ve saatleri toplayın. Böylece 7 günün hepsi denemeye kalır.",
  },
  bitince: {
    baslik: "Süre bitince ne olur?",
    giris:
      "Ders programlarınız silinmez. Deneme süreniz ya da lisansınız bitse de onları açıp bakabilir, dosyaya kaydedebilirsiniz.",
    acikBaslik: "Açık kalanlar",
    acik: [
      "Programlarınıza bakmak, birinden öbürüne geçmek",
      "Bütün programlarınızı dosyaya kaydetmek",
      `Kaydettiğiniz dosyayı ve eski hâli yalnız bakmak için açmak${gelecekEki}`,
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
      `Süre bitince kaydettiğiniz dosya ve eski hâli yalnız bakmak için açılır${gelecekEki}; değiştiremez, yazdıramaz, gönderemez, PDF ya da Excel alamazsınız. Kaydettiğiniz dosya Excel dosyası değildir, Excel’de açılmaz. Kâğıt, PDF ve Excel çıktınızı süre bitmeden alın.`,
  },
  nedir: {
    baslik: "Lisans nedir?",
    metin:
      "Lisans, deneme bittikten sonra Çizelge’yi kullanma izninizdir. Size bir dosya olarak gelir; içinde kurumunuzun adı ve bitiş tarihi yazar. Dosyanın adı .mozaik-lisans ile biter; Mozaik, Çizelge’nin eski adıdır.",
    yenileme:
      "Lisans kendiliğinden yenilenmez. Süre dolunca devam edecekseniz bizden yeni lisans dosyası istersiniz.",
  },
  yukle: {
    baslik: "Lisans nasıl yüklenir?",
    adimlar: [
      "Size gelen .mozaik-lisans dosyasını bilgisayarınıza kaydedin.",
      "Çizelge’de “Ayarlar” menüsünü açın, “Hakkında”ya basın.",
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
      "Çizelge şubeleri ortak bir ekranda toplamaz. Her şube kendi programını kendi bilgisayarında tutar. Merkezden rapor, kullanıcı hesabı ve yetki yoktur.",
    ogretmen:
      "İki şubede ders veren öğretmenin çakışması da kendiliğinden görülmez. Her şubenin programında, o öğretmenin öbür şubedeki saatlerini kapatırsınız.",
    dosya:
      "Her şube, ders programını merkeze dosya olarak gönderebilir. Merkezde “Dosyadan aç…” dosyayı ayrı bir program olarak ekler, öbürlerinin üstüne yazmaz. Bütün şubeler ASDers Çizelge’nin aynı sürümünü kullanmalıdır.",
    sonuc:
      "Her şube kendi programını yapacaksa Çizelge size uyar. Merkezden yönetim arıyorsanız size uygun değildir.",
  },
  birakirsa: {
    baslik: "ASDers bu işi bırakırsa ne olur?",
    metin: `Bilgisayara kurulu Çizelge ve “Mozaik.html” dosyası${gelecekEki}, lisans süreniz boyunca bize bağlanmadan çalışır; lisans internetsiz doğrulanır. Programlarınız kendi bilgisayarınızda durur.`,
    tarayici:
      `Tarayıcıda açılan sürüm bizim adresimizden gelir; adres kapanırsa çalışacağına söz veremeyiz. Yeni lisans da verilemez: süreniz dolunca programınız ve kaydettiğiniz dosya yalnız bakmak için açılır${gelecekEki}; değiştiremez, yazdıramaz, PDF ya da Excel alamazsınız.`,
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
    giris: "Ad, kurum ve e-posta yeter. Öbür alanları isterseniz doldurun.",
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
    bilgisayar: "Kaç bilgisayarda kullanacaksınız? (isterseniz)",
    mesaj: "Mesajınız (isterseniz)",
    mesajYardim: "Kaç şubede kullanacağınızı ve sormak istediklerinizi yazın.",
    tesekkur:
      "Teşekkürler, mesajınız bize ulaştı. Yanıtımızı bildirdiğiniz e-posta adresine göndereceğiz.",
    epostaBos: "E-posta adresinizi yazmadınız. Lisans dosyasını gönderebilmemiz için yazın.",
    epostaYanlis: "Bu e-posta adresi eksik görünüyor. ad@example.com biçiminde yazın.",
    telefonYanlis:
      "Bu telefon numarası eksik görünüyor. Alan koduyla birlikte yazın ya da boş bırakın.",
    sayiYanlis: "1 ile 9999 arasında bir sayı yazın ya da boş bırakın.",
  },
};
