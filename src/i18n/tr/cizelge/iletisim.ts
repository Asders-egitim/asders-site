// ASDers iletişim formuna ürün sayfaları açıkken eklenen sözler (`iletisim`) ve lisans isteği formunun
// sözleri (`form`). Ortak alan ve hata cümleleri tr/iletisim.ts'tedir. `{sinir}` ve `{eposta}` doldurulur.
import { iletisim as ortak } from "../iletisim";

export const iletisim = {
  once: "Çizelge’yi kullanırken takıldıysanız aradığınız yanıt Yardım sayfasında olabilir.",
  onceBaglanti: "Yardım’a bakın",
  // Üründen gelen ziyaretçinin dönüş bağlantısı.
  donus: "ASDers Çizelge’ye dönün",
  konu: "Ne hakkında yazıyorsunuz?",
  // Anahtarlar Worker'ın tanıdığı değerlerdir (worker/core/mesaj.ts).
  konular: {
    "": "Seçin",
    lisans: "Lisans ve fiyat",
    uyar: "Kurumuma uyar mı?",
    takildim: "ASDers Çizelge’yi kullanırken takıldım",
    cizelge: "ASDers Çizelge hakkında",
    tahta: "Akıllı tahta ya da soru üretim atölyesi",
    baska: "Başka bir konu",
  },
  // Seçilen konuda mesaja ne yazılacağı; anahtarlar konu değerleridir.
  ipuclari: {
    lisans: "Öğretmen, şube ve bilgisayar sayısını yazın.",
    uyar: "Günlerinizi, sınıf ve öğretmen sayınızı yazın.",
    takildim: "Nerede açtığınızı ve ekranda ne yazdığını yazın.",
    tahta: "Kademeyi yazın; tahta için kaç tahtanız olduğunu da ekleyin.",
  },
  // Lisans formunun betiksiz uyarısına eklenen cümle (i18n/form-kabugu.ts).
  betiksizLisans:
    "E-postaya kurumunuzun adını, adınızı, kaç öğretmeniniz olduğunu ve kaç bilgisayarda kullanacağınızı yazın.",
  konuHatasi: "Ne hakkında yazdığınızı seçin.",
  // "Lisans ve fiyat" seçilince: ayrıntılı form Lisans sayfasındadır.
  lisansNotu:
    "Buradan da yazabilirsiniz; fiyatı ve ödeme yolunu size yazarız. Lisans sayfasındaki formda öğretmen, şube ve bilgisayar sayısı da sorulur.",
  lisansBaglantisi: "Lisans formunu açın",
  takildim: {
    nerede: "Çizelge’yi nerede açıyorsunuz? (isterseniz)",
    yerler: {
      "": "Seçin",
      tarayici: "Tarayıcıda",
      windows: "Bilgisayara kurulu Çizelge’de",
      kurmadan: "Kurmadan çalışan dosyada",
      "tek-dosya": "“ASDers-Cizelge.html” dosyasında",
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
  kurumHatasi: "Kurum adını yazın; kurumunuz yoksa kendi adınızı yazın.",
};
