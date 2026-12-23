// ASDers iletişim formuna ürün sayfaları açıkken eklenen sözler (`iletisim`) ve lisans isteği formunun
// sözleri (`form`). Ortak alan ve hata cümleleri tr/iletisim.ts'tedir. `{sinir}` ve `{eposta}` doldurulur.
import { iletisim as ortak } from "../iletisim";

export const iletisim = {
  once: "Çizelge’yi kullanırken takıldıysanız aradığınız yanıt Yardım sayfasında olabilir.",
  onceBaglanti: "Yardım’a bakın",
  konu: "Ne hakkında yazıyorsunuz?",
  // Anahtarlar Worker'ın tanıdığı değerlerdir (worker/core/mesaj.ts).
  konular: {
    "": "Seçin",
    lisans: "Lisans ve fiyat",
    takildim: "ASDers Çizelge’yi kullanırken takıldım",
    baska: "Başka bir konu",
  },
  konuHatasi: "Ne hakkında yazdığınızı seçin.",
  // "Lisans ve fiyat" seçilince: ayrıntılı form Lisans sayfasındadır.
  lisansNotu:
    "Lisans sayfasındaki formda kurumunuzu ve kaç bilgisayarda kullanacağınızı da yazabilirsiniz. Fiyatı ve ödeme yolunu size yazarız. Lisans istiyorsanız e-postanızı yazın, dosya oraya gelir.",
  lisansBaglantisi: "Lisans formunu açın",
  takildim: {
    nerede: "Çizelge’yi nerede açıyorsunuz? (isterseniz)",
    yerler: {
      "": "Seçin",
      tarayici: "Tarayıcıda",
      windows: "Bilgisayara kurulu Çizelge’de",
      kurmadan: "Kurmadan çalışan dosyada",
      "tek-dosya": "“Mozaik.html” dosyasında",
      linux: "Linux’ta",
      bilmiyorum: "Bilmiyorum",
    },
    ekran: "Ekranda ne yazıyordu? (isterseniz)",
    ekranYardim: "Ekrandaki yazıyı olduğu gibi yazın.",
    mesajYardim:
      "Ne yapıyordunuz, ne oldu? Bir iki cümle yeter. Öğretmen telefonu gibi bilgileri yazmayın.",
  },
};

export const form = {
  ...ortak.form,
  bilgi:
    "Yazdıklarınız ASDers’e (Adem ve Alparslan Semiz) e-postayla gelir. Size yanıt vermek, isterseniz lisansınızı hazırlamak için kullanırız.",
  epostaKonusu: "ASDers Çizelge lisans isteği",
  kurumHatasi: "Kurum adını yazmadınız. Kurumunuz yoksa kendi adınızı yazın.",
};
