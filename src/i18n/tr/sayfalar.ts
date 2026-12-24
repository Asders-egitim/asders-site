// Künye, gizlilik, tarz ve bulunamayan sayfa. Kaynak: metin/asders-v2.md §3-6. Tarz sayfasının ilkeleri paketin
// tarz.json dosyasından gelir. Künye notu ile gizliliğin ortak cümleleri ürün sitesiyle aynıdır.
// Gizliliğin ürün sayfaları açıkken de aynı kalan bölümleri (tr/cizelge/yasal.ts yeniden kullanır).
export const gorunumSecimi =
  "Görünüm seçiminiz (“Açık renk” ya da “Koyu renk”) yalnız tarayıcınızda saklanır; çerez değildir, bize gelmez.";
export const mesajNereye = {
  baslik: "Mesajınız nereye gider?",
  metin:
    "Mesajınız e-posta kutumuza gelir. Sitede ayrıca bir kopyası tutulmaz. Siteyi, robot denetimini ve e-postanın bize ulaşmasını Cloudflare adlı şirketin hizmetleriyle yürütürüz. Cloudflare ABD’li bir şirkettir: yazdıklarınız, internet adresiniz (IP) ve tarayıcı bilginiz yurt dışındaki bilgisayarlardan geçebilir. E-posta kutumuzu tutan hizmetin bilgisayarları da yurt dışında olabilir. Cloudflare, gelen isteklerin kaydını (hangi sayfa, hangi tarayıcı gibi) bir süre saklar.",
};
export const silme = {
  baslik: "Sorma, düzeltme, silme",
  metin:
    "Bizde hangi bilginizin olduğunu sorabilir, düzeltilmesini ya da silinmesini isteyebilirsiniz: {eposta} adresine yazın. Silinmesini isterseniz sileriz; saklamamız gereken fatura ve lisans kayıtları bunun dışındadır.",
};
export const kime = {
  baslik: "Kime soracaksınız?",
  metin:
    "Bu bilgilerden ASDers (Adem Semiz ve Alparslan Semiz) sorumludur. Sorularınızı {eposta} adresine yazın.",
};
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
    not: "ASDers, Adem Semiz ve Alparslan Semiz’in markasıdır; adı kurucuların baş harflerinden ve “ders” sözünden gelir. Mesajınızı Alparslan Semiz yanıtlar. Fatura ve ödeme sorularınızı da aşağıdaki e-posta adresine yazabilirsiniz.",
    // Yalnız ekran okuyucuya: kartların bölüm başlığı.
    ayrintiBasligi: "Ayrıntılar",
    ulasBaslik: "Bize ulaşın",
    ulasDugme: "Formla yazın",
    ilgiliBaslik: "İlgili sayfalar",
    ilgili: [
      { ad: "Biz kimiz", yol: "#biz", soz: "ASDers’i kimin kurduğu." },
      { ad: "Gizlilik", yol: "gizlilik/", soz: "Form ve e-postayla gelenlerin nereye gittiği." },
      { ad: "İletişim", yol: "iletisim/", soz: "Sorunuzu yazın." },
    ],
  },
  gizlilik: {
    seoBaslik: "Gizlilik",
    seoAciklama:
      "Bu site çerez bırakmaz, ziyaretinizi saymaz. Bize yalnız kendiniz gönderdikleriniz ulaşır: form ya da e-posta. Nereye gittiğini burada anlatıyoruz.",
    // Ürün sayfaları açıkken aynı sayfa lisans formunu ve uygulamayı da anlatır (tr/cizelge/yasal.ts).
    acikAciklama:
      "Ders programınız bize gelmez; bu site çerez bırakmaz. Form ve e-postayla gelenleri ve ASDers Çizelge’nin ağa ne için çıktığını anlatır.",
    icindekiler: "Bu sayfada",
    bolumlerBasligi: "Bölümler",
    soru: "Sorularınız için:",
    baslik: "Gizlilik",
    ozet: `Bu sitede ziyaretinizi saymıyoruz, bilgisayarınıza çerez (küçük bir kayıt dosyası) bırakmıyoruz. Bize yalnız kendiniz gönderdikleriniz ulaşır: form ya da e-posta. ${gorunumSecimi}`,
    bolumler: [
      {
        // \u2060: "e-posta" dar ekranda tireden bölünmesin.
        baslik: "Form ya da e-\u2060posta gönderirseniz",
        metin:
          "Forma yazdıklarınız bize gelir: adınız, yazdıysanız kurumunuz, e-posta adresiniz ya da telefonunuz ve mesajınız. E-posta yazarsanız adresiniz ve yazdıklarınız gelir. Bunları size yanıt vermek için kullanırız. Satmayız, reklam için kullanmayız.",
      },
      mesajNereye,
      {
        baslik: "Robot denetimi",
        metin:
          "Forma robotların yazmasını önlemek için Cloudflare Turnstile kullanırız. Bu denetim, İletişim sayfasında forma dokunduğunuzda, tıkladığınızda ya da bir kutuya geçtiğinizde çalışmaya başlar. İnternet adresinize ve tarayıcı bilginize bakarak robot olup olmadığınızı anlamaya çalışır. Arka arkaya çok sayıda gönderimi durdurmak için de internet adresinize kısa süre bakılır.",
      },
      silme,
      {
        baslik: "ASDers Çizelge",
        metin:
          "Bu sayfa bugün yalnız bu siteyi ve formunu anlatır. ASDers Çizelge yayımlanınca gizlilik bilgisi de bu sayfaya eklenecek.",
      },
      kime,
    ],
    tarih: "Bu sayfayı en son Aralık 2026’da güncelledik.",
  },
  tarz: {
    seoBaslik: "Tarz",
    seoAciklama:
      "Tasarımda uyduğumuz yedi ilke: masa ve kâğıt, renk, yazı, hareket, düzen, söz ve az gören okur.",
    baslik: "Nasıl tasarlıyoruz: masa ve kâğıt",
    giris:
      "Ders programı hazırlayan kişinin önünde bir masa, masanın üstünde kâğıtlar durur. Bilgisayar programlarımızı ve sitemizi bu düzene göre tasarlıyoruz. Bir ürünümüzü kullanan, öbüründe düğmenin yerini yeniden aramasın istiyoruz.",
    ilkelerBasligi: "Yedi ilke",
    gorunumBasligi: "Görünüm",
    gorunum: [
      {
        baslik: "Açık renk, koyu renk",
        cumle:
          "Sayfalar açık renkle başlar; bilgisayarınızın ya da telefonunuzun renk ayarını kendiliğinden izlemez. “Koyu renk” düğmesine basarsanız koyuya geçer ve seçiminiz tarayıcınızda hatırlanır. Yazdırırken sayfa yine açık renktir.",
      },
      {
        baslik: "Aygıt çerçeveleri",
        cumle:
          "Ürünü gösterirken çerçeve, görülen şeyin nerede görüldüğünü söyler: program bilgisayar ekranında hazırlanır, öğretmen PDF’yi telefonunda okur, kâğıt panoya asılır. Koyu görünümde de kâğıt kâğıt kalır.",
      },
      {
        baslik: "Düğme rengi",
        cumle:
          "ASDers sayfalarında ana düğme koyudur; ürün sayfalarında ve ürüne götüren düğmede ürünün rengini alır. Bir ekranda dolu renkli tek düğme durur.",
      },
    ],
  },
  yok: {
    seoBaslik: "Sayfa bulunamadı",
    seoAciklama:
      "Aradığınız sayfa bu adreste yok. Bağlantı eski ya da adres eksik olabilir. Ana sayfaya dönebilir ya da bize yazabilirsiniz.",
    baslik: "Bu adreste bir sayfa yok",
    metin: "Bağlantı eski olabilir ya da adres eksik yazılmış olabilir.",
    // Ürün açıkken doğrudan ürüne, kapalıyken ana sayfadaki Ürünler bölümüne bağlantının sözü.
    urunAcik: "ASDers Çizelge’yi arıyorsanız ürün sayfasına gidin.",
    urun: "ASDers Çizelge’yi arıyorsanız ana sayfadaki Ürünler bölümüne bakın.",
    sayfalarBaslik: "Bu sitedeki sayfalar",
    sayfalar: [
      { ad: "Biz kimiz", yol: "#biz", soz: "ASDers’i kimin kurduğu." },
      { ad: "İletişim", yol: "iletisim/", soz: "Aradığınızı bulamadıysanız yazın." },
      { ad: "Künye", yol: "kunye/", soz: "Siteden kimin sorumlu olduğu." },
      { ad: "Gizlilik", yol: "gizlilik/", soz: "Yazdıklarınızın nereye gittiği." },
    ],
    anaSayfa: "Ana sayfaya dön",
    yaz: "Bize yazın",
  },
};
