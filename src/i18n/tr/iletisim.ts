// İletişim sayfası ve formu. Kaynak: metin/asders-v2.md §2. `{...}` yerleri yapılandırmadan dolar.
export const iletisim = {
  seoBaslik: "İletişim",
  seoAciklama:
    "ASDers'e soru sormak ya da kurumunuzda çok zaman alan bir işi anlatmak için yazın. Mesajınızı Alparslan Semiz okur, yanıtı da kendisi yazar.",
  baslik: "İletişim",
  giris: "Mesajınızı Alparslan Semiz okur ve kendisi yanıtlar.",
  derzaman: "Derzaman'ı kullanırken takıldıysanız cevabı Derzaman'ın Yardım sayfasında olabilir.",
  derzamanBaglanti: "Derzaman Yardım'a bakın",
  derzamanAdresi: "https://derzaman.com/tr/yardim/",
  eposta: "E-posta",
  telefon: "Telefon",
  whatsapp: "WhatsApp",
  form: {
    ad: "Adınız ve soyadınız",
    kurum: "Kurumunuzun adı (isterseniz)",
    adres: "E-posta adresiniz ya da telefonunuz",
    adresYardim: "Size buradan yanıt veririz.",
    mesaj: "Mesajınız",
    bilgi: "Yazdıklarınızı size yanıt vermek için kullanırız.",
    gizlilik: "Gizlilik",
    dugme: "Gönder",
    gonderiliyor: "Gönderiliyor",
    tesekkur:
      "Teşekkürler, mesajınız bize ulaştı. Verdiğiniz adresten ya da numaradan yanıt vereceğiz.",
    yedekYol: "Form yerine e-posta da yazabilirsiniz: {eposta}",
    balKovasi: "Bu alanı boş bırakın",
    jsGerekli:
      "Formu göndermek için tarayıcınızda JavaScript açık olmalı. Açamıyorsanız {eposta} adresine yazın.",
    hata: {
      ad: "Adınız boş kaldı. Adınızı ve soyadınızı yazın.",
      iletisimBos: "Size nasıl ulaşacağımız boş kaldı. E-postanızı ya da telefonunuzu yazın.",
      iletisimYanlis: "Bu e-posta ya da telefon eksik görünüyor. Bir daha bakıp düzeltin.",
      mesaj: "Mesajınız boş kaldı. Sorunuzu bir iki cümleyle yazın.",
      uzun: "Mesajınız çok uzun. En çok {sinir} harf olacak kadar kısaltın.",
      dogrulama: "Robot olmadığınız anlaşılamadı. Mesajınız gitmedi. Yeniden “Gönder”e basın.",
      dogrulamaAcilmadi:
        "Robot denetimi açılamadı, bu yüzden form gönderilemiyor. {eposta} adresine yazın.",
      gitmedi: "Mesajınız gönderilemedi. İnternetinizi denetleyip yeniden “Gönder”e basın.",
      gitmediEposta: "Yine olmazsa {eposta} adresine yazın.",
      cok: "Kısa sürede çok kez gönderildi. Birkaç dakika bekleyip yeniden deneyin.",
    },
  },
};
