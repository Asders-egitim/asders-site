// İletişim sayfası ve formu. Kaynak: metin/asders-v2.md §2; hata sözleri ürün sitesiyle aynıdır
// (tur 2 listesi J5). `{...}` yerleri yapılandırmadan dolar.

export const iletisim = {
  seoBaslik: "İletişim",
  seoAciklama:
    "ASDers’e soru sormak ya da kurumunuzda çok zaman alan bir işi anlatmak için yazın. Mesajınızı Alparslan Semiz yanıtlar.",
  baslik: "İletişim",
  giris: "Mesajınızı Alparslan Semiz yanıtlar.",
  // Ürünün Yardım ve Lisans sayfaları gelene kadar ürün soruları da bu sayfadan.
  cizelge: "ASDers Çizelge hakkında da buradan yazabilirsiniz.",
  // Yalnız ürün açıkken: ürünün sözlerindeki konu seçeneklerine eklenen ikisi (sıra KonuAlanlari.astro'da) ve
  // üründen gelen ziyaretçinin dönüş bağlantısı.
  urunKonulari: { uyar: "Kurumuma uyar mı?", cizelge: "ASDers Çizelge hakkında" },
  donus: "ASDers Çizelge’ye dönün",
  // Yan sütunun yalnız ekran okuyucuya görünen bölüm başlığı ve ilk kartın başlığı.
  bilgiBasligi: "Yazmadan önce",
  yanBaslik: "Başka yollar",
  // "Mesajınızda neler olsun?": yanıtı kolaylaştıracak bilgiler; hiçbiri zorunlu değildir.
  ne: {
    baslik: "Mesajınızda neler olsun?",
    genel: [
      "Kurumunuzun türünü ve adını",
      "Size hangi yoldan döneceğimizi: e-posta ya da telefon",
      "Sorunuzu bir iki cümleyle",
    ],
    // Ürün açıkken seçilen konunun altında görünür (KonuAlanlari.astro); anahtarlar konu değerleridir.
    urun: {
      lisans: "Öğretmen, şube ve bilgisayar sayısını yazın.",
      uyar: "Günlerinizi, sınıf ve öğretmen sayınızı yazın.",
      takildim: "Nerede açtığınızı ve ekranda ne yazdığını yazın.",
      tahta: "Kademeyi yazın; tahta için kaç tahtanız olduğunu da ekleyin.",
    },
  },
  // Hazırlanan ürünler için söz ve tarih yok (iki hâlde de).
  hazirlanan: {
    baslik: "Öbür ürünler ne zaman çıkacak?",
    metin:
      "Akıllı tahta uygulaması ve soru üretim atölyesi için ayrıntı ve tarih henüz vermiyoruz. Böyle bir ihtiyacınız varsa yazın.",
  },
  // Yalnız ürün kapalıyken: ürünün sayfaları açılana kadar kısa bilgi.
  acilinca: {
    baslik: "ASDers Çizelge nasıl olacak?",
    metin: [
      "Henüz yayında değil. Bilgisayarda çalışır: Windows’a kurulur ya da Chrome, Edge gibi bir tarayıcıda açılır. Telefonun tarayıcısında da açılır, ama küçük ekran için tasarlanmadı.",
      "Açıldığında 7 gün deneyebilirsiniz; süre kendi bilgilerinizi girdiğiniz ilk gün başlar. Hesap ve kart gerekmez. Sonrası için bir yıllık, ücretli lisans gerekir.",
    ],
  },
  // Gizlilik kartı; cümlelerin tamamı Gizlilik sayfasındadır.
  nereyeBag: "Gizlilik sayfasını okuyun",
  // Betik kapalıyken form yoktur: e-postaya ne yazılacağı ve konusu yazılı bağlantı.
  betiksiz: {
    baslik: "E-postaya şunları yazın:",
    maddeler: [
      "Adınızı ve soyadınızı",
      "Kurumunuzun adını (isterseniz)",
      "Sorunuzu; lisans için öğretmen, şube ve bilgisayar sayısını",
    ],
    baglanti: "Konusu yazılı e-posta açın",
    // Lisans formunun betiksiz uyarısına eklenen cümle (i18n/form-kabugu.ts).
    lisans:
      "E-postaya kurumunuzun adını, adınızı, kaç öğretmeniniz olduğunu ve kaç bilgisayarda kullanacağınızı yazın.",
  },
  eposta: "E-posta",
  telefon: "Telefon",
  whatsapp: "WhatsApp",
  form: {
    // Ürün kapalıyken ana sayfadan gelen "açılınca haber" isteğinin görünen konusu.
    konuAdi: "Konu",
    haberKonusu: "ASDers Çizelge’nin açılışı",
    ad: "Adınız ve soyadınız",
    kurum: "Kurumunuzun adı (isterseniz)",
    adres: "E-posta adresiniz ya da telefonunuz",
    adresYardim: "Yanıtı bu adrese ya da numaraya göndeririz.",
    mesaj: "Mesajınız",
    /** "Açılınca haber" isteğinde: sorusu olmayan da yazabilsin. */
    mesajIstegeBagli: "Mesajınız (isterseniz)",
    // Mesaj kutusu sınıra yaklaşınca görünür.
    sinir: "5000 harften fazlası yazılmaz.",
    bilgi:
      "Yazdıklarınız ASDers’e (Adem ve Alparslan Semiz) e-postayla gelir. Size yanıt vermek için kullanırız.",
    gizlilik: "Bilgileriniz nereye gider?",
    dugme: "Gönder",
    gonderiliyor: "Gönderiliyor",
    // "Gönder"e robot denetimi hazır olmadan basılınca; ikincisi süresinde tamamlanmayınca.
    denetimBekleniyor: "Robot denetimi hazırlanıyor…",
    denetimTamamlanmadi:
      "Robot denetimi tamamlanmadı. Yukarıdaki kutuyu işaretleyip yeniden gönderin.",
    tesekkur:
      "Teşekkürler, mesajınız bize ulaştı. Verdiğiniz e-posta adresine ya da telefon numarasına yanıt vereceğiz.",
    yedekYol: "Form yerine e-posta da yazabilirsiniz:",
    balKovasi: "Bu alanı boş bırakın",
    // Robot denetimi açılamayınca uyarıdaki e-posta bağlantısının konusu.
    epostaKonusu: "ASDers hakkında",
    jsGerekli:
      "Tarayıcınızda JavaScript (sayfaların çalışması için gereken bir ayar) kapalı olduğu için form gönderilemiyor. {eposta} adresine yazın.",
    hata: {
      ad: "Adınızı ve soyadınızı yazın.",
      iletisimBos: "Size ulaşabilmemiz için e-posta ya da telefon yazın.",
      iletisimYanlis:
        "Bu e-posta ya da telefon eksik görünüyor. E-postayı ad@example.com biçiminde, telefonu alan koduyla yazın.",
      mesaj: "Sorunuzu bir iki cümleyle yazın.",
      uzun: "Mesajınız çok uzun. {sinir} harfi geçmeyecek biçimde kısaltın.",
      dogrulama: "Robot olmadığınız anlaşılamadı. Mesajınız gitmedi. Yeniden “Gönder”e basın.",
      dogrulamaAcilmadi:
        "Robot denetimi açılamadı, bu yüzden form gönderilemiyor. {eposta} adresine yazın.",
      gitmedi: "Mesajınız gönderilemedi. İnternetinizi denetleyip yeniden “Gönder”e basın.",
      gitmediEposta: "Yine olmazsa {eposta} adresine yazın.",
      cok: "Kısa sürede çok fazla mesaj gönderildi. Birkaç dakika bekleyip yeniden “Gönder”e basın.",
    },
  },
};
