// Künye, gizlilik, tarz ve bulunamayan sayfa. Kaynak: metin/asders-v2.md §3-6. Tarz sayfasının ilkeleri
// paketin tarz.json dosyasından gelir.
export const sayfalar = {
  kunye: {
    seoBaslik: "Künye",
    seoAciklama:
      "ASDers'i kim kurdu, bu sitenin içeriğinden kim sorumlu ve bize nasıl ulaşırsınız: kurucuların adları, ülke ve e-posta adresi bu sayfada yazar.",
    baslik: "Künye",
    sunan: "Bu siteyi hazırlayan ve içeriğinden sorumlu olanlar",
    sunanDeger: "ASDers: Adem Semiz ve Alparslan Semiz",
    adres: "Adres",
    eposta: "E-posta",
    not: "Fatura ve ödeme sorularınızı da bu adrese yazabilirsiniz.",
  },
  gizlilik: {
    seoBaslik: "Gizlilik",
    seoAciklama:
      "Bu site çerez yazmaz, ziyaretinizi saymaz. Yalnız formu gönderirseniz yazdıklarınız bize ulaşır; nereye gittiği ve nasıl sildireceğiniz burada.",
    baslik: "Gizlilik",
    ozet: "Ziyaretinizi saymıyoruz, çerez yazmıyoruz. Yalnız formu gönderirseniz yazdıklarınız bize ulaşır.",
    bolumler: [
      {
        baslik: "Formu gönderirseniz",
        metin:
          "Forma yazdıklarınız bize gelir: adınız, yazdıysanız kurumunuz, e-posta adresiniz ya da telefonunuz ve mesajınız. Bunları size yanıt vermek için kullanırız. Başkasına satmaz, reklam için kullanmayız.",
      },
      {
        baslik: "Mesajınız nereye gider",
        metin:
          "Mesajınız e-posta kutumuza gelir. Sitede ayrıca bir kopyası tutulmaz. Site Cloudflare adlı şirketin sunucularında çalışır; sayfayı açtığınızda internet adresiniz (IP) ve tarayıcı bilginiz bağlantı için bu sunuculardan geçer.",
      },
      {
        baslik: "Robot denetimi",
        metin:
          "Forma robotların yazmasını önlemek için Cloudflare Turnstile kullanırız. İletişim sayfasını açtığınızda yüklenir; internet adresinize ve tarayıcı bilginize bakarak robot olup olmadığınızı anlamaya çalışır. Çok sık gönderimi durdurmak için de internet adresinize kısa süre bakılır.",
      },
      {
        baslik: "Mesajınızın silinmesi",
        metin:
          "Bizde hangi bilginizin olduğunu sorabilir, düzeltilmesini ya da silinmesini isteyebilirsiniz. {eposta} adresine yazın, sileriz.",
      },
      {
        baslik: "Ürünlerimiz",
        metin:
          "Bu sayfa yalnız asders.net içindir. Derzaman'ın gizlilik bilgisi kendi sitesindedir.",
        baglanti: { ad: "Derzaman Gizlilik", href: "https://derzaman.com/tr/gizlilik/" },
      },
      {
        baslik: "Kime soracaksınız",
        metin:
          "Bu bilgilerden ASDers (Adem Semiz ve Alparslan Semiz) sorumludur. Sorularınızı {eposta} adresine yazın.",
      },
    ],
  },
  tarz: {
    seoBaslik: "Tarz",
    seoAciklama:
      "ASDers araçlarını ve sitelerini neye göre çiziyoruz: masa ve kâğıt düzeni, renk, yazı, hareket, söz ve az gören okur için uyduğumuz yedi ilke.",
    baslik: "Masa ve kâğıt",
    giris:
      "Program hazırlayan kişinin önünde bir masa, masanın üstünde kâğıtlar durur. Araçlarımızı ve sitelerimizi bu düzene göre çiziyoruz. Birini kullanan, öbüründe düğmenin yerini yeniden aramasın istiyoruz.",
    ilkeler: "Yedi ilke",
  },
  yok: {
    seoBaslik: "Sayfa bulunamadı",
    seoAciklama:
      "Aradığınız sayfa bu adreste yok. Bağlantı eski ya da adres eksik olabilir. Ana sayfaya dönebilir, Derzaman'a gidebilir ya da bize yazabilirsiniz.",
    baslik: "Bu adreste bir sayfa yok",
    metin:
      "Bağlantı eski olabilir ya da adres eksik yazılmış olabilir. Derzaman'ı arıyorsanız derzaman.com adresinde.",
    anaSayfa: "Ana sayfaya dön",
    urun: "Derzaman'ı inceleyin",
  },
};
