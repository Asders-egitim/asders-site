// Künye, gizlilik, tarz ve bulunamayan sayfa. Kaynak: metin/asders-v2.md §3-6. Tarz sayfasının ilkeleri paketin
// tarz.json dosyasından değil metin belgesinden gelir (iki yerin cümleleri henüz birleşmedi).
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
      "Bu site çerez bırakmaz, ziyaretinizi saymaz. Yalnız formu gönderirseniz yazdıklarınız bize ulaşır; nereye gittiğini ve nasıl sildirebileceğinizi burada anlatıyoruz.",
    baslik: "Gizlilik",
    ozet: "Bu sitede ziyaretinizi saymıyoruz, bilgisayarınıza çerez (küçük bir kayıt dosyası) bırakmıyoruz. Yalnız formu gönderirseniz yazdıklarınız bize ulaşır.",
    bolumler: [
      {
        baslik: "Formu gönderirseniz",
        metin:
          "Forma yazdıklarınız bize gelir: adınız, yazdıysanız kurumunuz, e-posta adresiniz ya da telefonunuz ve mesajınız. Bunları size yanıt vermek için kullanırız. Başkasına satmaz, reklam için kullanmayız.",
      },
      {
        baslik: "Mesajınız nereye gider",
        metin:
          "Mesajınız e-posta kutumuza gelir. Mesajınızın sitede ayrıca bir kopyası tutulmaz. Site, Cloudflare adlı şirketin bilgisayarlarında çalışır. Sayfayı açtığınızda internet adresiniz (IP) ve hangi tarayıcıyı kullandığınız, bağlantı için bu bilgisayarlardan geçer. Cloudflare, gelen isteklerin kaydını (hangi sayfa, hangi tarayıcı gibi) bir süre saklar.",
      },
      {
        baslik: "Robot denetimi",
        metin:
          "Forma robotların yazmasını önlemek için Cloudflare Turnstile kullanırız. Bu denetim, İletişim sayfasını açtığınızda çalışmaya başlar; internet adresinize ve tarayıcı bilginize bakarak robot olup olmadığınızı anlamaya çalışır. Arka arkaya çok sayıda gönderimi durdurmak için de internet adresinize kısa süre bakılır.",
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
        baslik: "Kime soracaksınız?",
        metin:
          "Bu bilgilerden ASDers (Adem Semiz ve Alparslan Semiz) sorumludur. Sorularınızı {eposta} adresine yazın.",
      },
    ],
  },
  tarz: {
    seoBaslik: "Tarz",
    seoAciklama:
      "Araçlarımızı ve sitelerimizi neye göre tasarlıyoruz: masa ve kâğıt düzeni, renk, yazı, hareket, söz ve az gören okur için uyduğumuz yedi ilke.",
    baslik: "Nasıl tasarlıyoruz: masa ve kâğıt",
    giris:
      "Ders programı hazırlayan kişinin önünde bir masa, masanın üstünde kâğıtlar durur. Araçlarımızı ve sitelerimizi bu düzene göre tasarlıyoruz. Bir aracımızı kullanan, öbüründe düğmenin yerini yeniden aramasın istiyoruz.",
    ilkelerBasligi: "Yedi ilke",
    ilkeler: [
      {
        baslik: "Masa, gereç, kâğıt",
        cumle:
          "Ekranın zemini masa, düğmeler masadaki gereçler, okuduğunuz her şey de kâğıt gibidir.",
      },
      {
        baslik: "Renk kimliktir",
        cumle:
          "Her ürünün tek bir ana rengi vardır. Yeşil, sarı ve kırmızıyı yalnız “olur”, “dikkat” ve “olmaz” anlamında kullanırız. Yanlarına işaret ya da yazı koyarız.",
      },
      {
        baslik: "İki yazı",
        cumle:
          "Başlıklar ve mektuplar harf uçları çıkıntılı yazıyla (IBM Plex Serif); düğmeler, tablolar ve metinler çıkıntısız, sade yazıyla (IBM Plex Sans) yazılır.",
      },
      {
        baslik: "Tek hareket",
        cumle:
          "Siz dokunmadan sayfada hiçbir şey oynamaz. Bilgisayarınızda hareketi azalttıysanız hareketlerin hepsi durur.",
      },
      {
        baslik: "Düzen",
        cumle: "Metinler hep aynı hizadan başlar, gözünüz bir sonraki satırı aynı yerde bulur.",
      },
      {
        baslik: "Söz",
        cumle:
          "“Siz” deriz. Düğmeye yapacağı işin adını yazarız. Yalnız ölçtüğümüz sayıyı söyleriz.",
      },
      {
        baslik: "Az gören okur",
        cumle:
          "Yazıyı büyük, düğmeyi geniş tutarız. Klavyeyle gezerken nerede olduğunuz her zaman görünür.",
      },
    ],
  },
  yok: {
    seoBaslik: "Sayfa bulunamadı",
    seoAciklama:
      "Aradığınız sayfa bu adreste yok. Bağlantı eski ya da adres eksik olabilir. Ana sayfaya dönebilir, Derzaman'a gidebilir ya da bize yazabilirsiniz.",
    baslik: "Bu adreste bir sayfa yok",
    metin:
      "Bağlantı eski olabilir ya da adres eksik yazılmış olabilir. Derzaman'ı arıyorsanız derzaman.com adresine gidin.",
    anaSayfa: "Ana sayfaya dön",
    urun: "Derzaman'ı inceleyin",
  },
};
