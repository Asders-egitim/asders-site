// İletişim sayfası ve formu. Kaynak: metin/asders-v2.md §2; hata sözleri derzaman-site ile aynıdır
// (tur 2 listesi J5). `{...}` yerleri yapılandırmadan dolar.

export const iletisim = {
  seoBaslik: "İletişim",
  seoAciklama:
    "ASDers’e soru sormak ya da kurumunuzda çok zaman alan bir işi anlatmak için yazın. Mesajınızı Alparslan Semiz yanıtlar.",
  baslik: "İletişim",
  giris: "Mesajınızı Alparslan Semiz yanıtlar.",
  derzaman:
    "Derzaman’ı kullanırken takıldıysanız aradığınız yanıt Derzaman’ın Yardım sayfasında olabilir.",
  derzamanBaglanti: "Derzaman’ın Yardım sayfasına bakın",
  derzamanAdresi: "https://derzaman.com/tr/yardim/",
  lisansBaglanti: "Lisans ve fiyat için Derzaman’ın Lisans sayfasından yazın",
  lisansAdresi: "https://derzaman.com/tr/lisans/",
  // Derzaman'ın sitesi açılana kadar yukarıdaki yönlendirmenin yerine.
  derzamanSitesiz: "Derzaman hakkında da buradan yazabilirsiniz.",
  eposta: "E-posta",
  telefon: "Telefon",
  whatsapp: "WhatsApp",
  form: {
    ad: "Adınız ve soyadınız",
    kurum: "Kurumunuzun adı (isterseniz)",
    adres: "E-posta adresiniz ya da telefonunuz",
    adresYardim: "Yanıtı bu adrese ya da numaraya göndeririz.",
    mesaj: "Mesajınız",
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
      ad: "Adınızı yazmadınız. Adınızı ve soyadınızı yazın.",
      iletisimBos: "E-posta ya da telefon yazmadınız. Size ulaşabilmemiz için birini yazın.",
      iletisimYanlis:
        "Bu e-posta ya da telefon eksik görünüyor. E-postayı ad@example.com biçiminde, telefonu alan koduyla yazın.",
      mesaj: "Mesajınızı yazmadınız. Sorunuzu bir iki cümleyle yazın.",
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
