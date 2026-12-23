// Künye, gizlilik, tarz ve bulunamayan sayfa. Kaynak: metin/asders-v2.md §3-6. Tarz sayfasının ilkeleri paketin
// tarz.json dosyasından gelir. Künye notu ile gizliliğin ortak cümleleri derzaman-site ile aynıdır.
export const sayfalar = {
  kunye: {
    seoBaslik: "Künye",
    seoAciklama:
      "ASDers’i kim kurdu, bu sitenin içeriğinden kim sorumlu ve bize nasıl ulaşırsınız: kurucuların adları, ülke ve e-posta adresi bu sayfadadır.",
    baslik: "Künye",
    sunan: "Bu siteyi hazırlayan ve içeriğinden sorumlu olanlar",
    sunanDeger: "ASDers: Adem Semiz ve Alparslan Semiz",
    ulke: "Ülke",
    eposta: "E-posta",
    not: "ASDers, Adem Semiz ve Alparslan Semiz’in markasıdır. Mesajınızı Alparslan Semiz yanıtlar. Fatura ve ödeme sorularınızı da bu adrese yazabilirsiniz.",
  },
  gizlilik: {
    seoBaslik: "Gizlilik",
    seoAciklama:
      "Bu site çerez bırakmaz, ziyaretinizi saymaz. Bize yalnız kendiniz gönderdikleriniz ulaşır: form ya da e-posta. Nereye gittiğini burada anlatıyoruz.",
    baslik: "Gizlilik",
    ozet: "Bu sitede ziyaretinizi saymıyoruz, bilgisayarınıza çerez (küçük bir kayıt dosyası) bırakmıyoruz. Bize yalnız kendiniz gönderdikleriniz ulaşır: form ya da e-posta.",
    bolumler: [
      {
        // \u2060: "e-posta" dar ekranda tireden bölünmesin.
        baslik: "Form ya da e-\u2060posta gönderirseniz",
        metin:
          "Forma yazdıklarınız bize gelir: adınız, yazdıysanız kurumunuz, e-posta adresiniz ya da telefonunuz ve mesajınız. E-posta yazarsanız adresiniz ve yazdıklarınız gelir. Bunları size yanıt vermek için kullanırız. Satmayız, reklam için kullanmayız.",
      },
      {
        baslik: "Mesajınız nereye gider",
        metin:
          "Mesajınız e-posta kutumuza gelir. Sitede ayrıca bir kopyası tutulmaz. Siteyi, robot denetimini ve e-postanın bize ulaşmasını Cloudflare adlı şirketin hizmetleriyle yürütürüz. Cloudflare ABD’li bir şirkettir: yazdıklarınız, internet adresiniz (IP) ve tarayıcı bilginiz yurt dışındaki bilgisayarlardan geçebilir. E-posta kutumuzu tutan hizmetin bilgisayarları da yurt dışında olabilir. Cloudflare, gelen isteklerin kaydını (hangi sayfa, hangi tarayıcı gibi) bir süre saklar.",
      },
      {
        baslik: "Robot denetimi",
        metin:
          "Forma robotların yazmasını önlemek için Cloudflare Turnstile kullanırız. Bu denetim, İletişim sayfasındaki formu kullanmaya başladığınızda (forma dokunduğunuzda, tıkladığınızda ya da bir kutuya geçtiğinizde) çalışmaya başlar; internet adresinize ve tarayıcı bilginize bakarak robot olup olmadığınızı anlamaya çalışır. Arka arkaya çok sayıda gönderimi durdurmak için de internet adresinize kısa süre bakılır.",
      },
      {
        baslik: "Sorma, düzeltme, silme",
        metin:
          "Bizde hangi bilginizin olduğunu sorabilir, düzeltilmesini ya da silinmesini isteyebilirsiniz: {eposta} adresine yazın. Silinmesini isterseniz sileriz; saklamamız gereken fatura ve lisans kayıtları bunun dışındadır.",
      },
      {
        baslik: "Derzaman",
        metin:
          "Bu sayfa yalnız asders.net içindir. Derzaman’ın gizlilik bilgisi kendi sitesindedir.",
        baglanti: { ad: "Derzaman’ın Gizlilik sayfası", href: "https://derzaman.com/tr/gizlilik/" },
        metinSitesiz:
          "Bu sayfa yalnız asders.net içindir. Derzaman’ın gizlilik bilgisi, kendi sitesi açıldığında orada olacak.",
      },
      {
        baslik: "Kime soracaksınız?",
        metin:
          "Bu bilgilerden ASDers (Adem Semiz ve Alparslan Semiz) sorumludur. Sorularınızı {eposta} adresine yazın.",
      },
    ],
    tarih: "Bu sayfayı en son Aralık 2026’da güncelledik.",
  },
  tarz: {
    seoBaslik: "Tarz",
    seoAciklama:
      "Tasarımda uyduğumuz yedi ilke: masa ve kâğıt, renk, yazı, hareket, düzen, söz ve az gören okur.",
    baslik: "Nasıl tasarlıyoruz: masa ve kâğıt",
    giris:
      "Ders programı hazırlayan kişinin önünde bir masa, masanın üstünde kâğıtlar durur. Bilgisayar programlarımızı ve sitelerimizi bu düzene göre tasarlıyoruz. Bir ürünümüzü kullanan, öbüründe düğmenin yerini yeniden aramasın istiyoruz.",
    ilkelerBasligi: "Yedi ilke",
  },
  yok: {
    seoBaslik: "Sayfa bulunamadı",
    seoAciklama:
      "Aradığınız sayfa bu adreste yok. Bağlantı eski ya da adres eksik olabilir. Ana sayfaya dönebilir ya da bize yazabilirsiniz.",
    baslik: "Bu adreste bir sayfa yok",
    metin:
      "Bağlantı eski olabilir ya da adres eksik yazılmış olabilir. Derzaman’ı arıyorsanız derzaman.com adresine gidin.",
    // Derzaman'ın sitesi kapalıyken; `bag` ana sayfadaki Ürünler bölümüne bağlantıdır.
    metinSitesiz: {
      once: "Bağlantı eski olabilir ya da adres eksik yazılmış olabilir.",
      bag: "Derzaman’ı arıyorsanız ana sayfadaki Ürünler bölümüne bakın.",
    },
    anaSayfa: "Ana sayfaya dön",
    yaz: "Bize yazın",
    urun: "Derzaman’ı inceleyin",
  },
};
