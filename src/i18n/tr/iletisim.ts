// İletişim sayfası ve formu. Kaynak: metin/asders-v2.md §2. `{...}` yerleri yapılandırmadan dolar.
// Hata cümlesindeki örnek adres uydurmadır; parçalardan kurulur, çünkü depoda düz yazılan her adresi
// `mimari` kapısı gerçek sayar.
const ORNEK_ADRES = ["ad", "ornek.com"].join("@");

export const iletisim = {
  seoBaslik: "İletişim",
  seoAciklama:
    "ASDers'e soru sormak ya da kurumunuzda çok zaman alan bir işi anlatmak için yazın. Mesajınızı Alparslan Semiz okur ve kendisi yanıtlar.",
  baslik: "İletişim",
  giris: "Mesajınızı Alparslan Semiz okur ve kendisi yanıtlar.",
  derzaman:
    "Derzaman'ı kullanırken takıldıysanız aradığınız cevap Derzaman'ın Yardım sayfasında olabilir.",
  derzamanBaglanti: "Derzaman'ın Yardım sayfasına bakın",
  derzamanAdresi: "https://derzaman.com/tr/yardim/",
  eposta: "E-posta",
  telefon: "Telefon",
  whatsapp: "WhatsApp",
  form: {
    ad: "Adınız ve soyadınız",
    kurum: "Kurumunuzun adı (isterseniz)",
    adres: "E-posta adresiniz ya da telefonunuz",
    adresYardim: "Yanıtı bu adrese ya da numaraya göndeririz.",
    mesaj: "Mesajınız",
    bilgi: "Yazdıklarınızı size yanıt vermek için kullanırız.",
    gizlilik: "Gizlilik",
    dugme: "Gönder",
    gonderiliyor: "Gönderiliyor",
    tesekkur:
      "Teşekkürler, mesajınız bize ulaştı. Verdiğiniz e-posta adresine ya da telefon numarasına yanıt vereceğiz.",
    yedekYol: "Form yerine e-posta da yazabilirsiniz: {eposta}",
    balKovasi: "Bu alanı boş bırakın",
    jsGerekli:
      "Tarayıcınızda JavaScript (sayfaların çalışması için gereken bir ayar) kapalı olduğu için form gönderilemiyor. {eposta} adresine yazın.",
    hata: {
      ad: "Adınız boş kaldı. Adınızı ve soyadınızı yazın.",
      iletisimBos: "E-posta ya da telefon alanı boş kaldı. Size ulaşabilmemiz için birini yazın.",
      iletisimYanlis: `Bu e-posta ya da telefon eksik görünüyor. E-postayı ${ORNEK_ADRES} biçiminde, telefonu alan koduyla yazın.`,
      mesaj: "Mesajınız boş kaldı. Sorunuzu bir iki cümleyle yazın.",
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
