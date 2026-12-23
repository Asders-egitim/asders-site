// İletişim bölümü, iletişim sayfası ve form. Kaynak: metin/asders.md §5. `{...}` yerleri yapılandırmadan dolar;
// değeri boş olan cümle hiç yazılmaz.
export const iletisim = {
  seoBaslik: "İletişim",
  seoAciklama:
    "Derzaman'ı sormak, lisans istemek ya da kurumunuzdaki bir derdi anlatmak için yazabilirsiniz.",
  baslik: "Bize yazın",
  metin:
    "Derzaman'ı sormak, lisans istemek ya da kurumunuzdaki bir derdi anlatmak için yazabilirsiniz.",
  dugme: "Bize yazın",
  eposta: "E-posta",
  telefon: "Telefon",
  whatsapp: "WhatsApp",
  telefonVeWhatsapp: "Telefon ve WhatsApp",
  form: {
    ad: "Adınız ve soyadınız",
    kurum: "Kurumunuzun adı (isterseniz)",
    adres: "E-posta adresiniz ya da telefonunuz",
    mesaj: "Mesajınız",
    bilgi: "Yazdıklarınızı size dönmek için kullanırız.",
    gonder: "Gönder",
    tesekkur: "Teşekkürler, mesajınız bize ulaştı.",
    tesekkurSure: "{sure} içinde döneriz.",
    hataAd: "Adınız boş kaldı. Adınızı ve soyadınızı yazın.",
    hataAdres: "Size dönecek bir adres yok. E-postanızı ya da telefonunuzu yazın.",
    hataMesaj: "Mesajınız boş kaldı. Sorunuzu bir iki cümleyle yazın.",
    hataGitmedi: "Mesajınız gönderilemedi. İnternetinizi denetleyip yeniden “Gönder”e basın.",
    hataGitmediEposta: "Yine olmazsa {eposta} adresine yazın.",
    jsGerekli:
      "Spam koruması (Cloudflare Turnstile) doğrulama için JavaScript ister. Göndermek için JavaScript'i açın.",
    balKovasi: "Bu alanı boş bırakın",
  },
};
