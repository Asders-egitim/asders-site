// ASDers gizlilik sayfasının ürün sayfaları açıkken (`cizelgeAcik`) gösterilen hâli. Ortak bölümler
// tr/sayfalar.ts'ten gelir; burada yalnız ürüne özgü olanlar yazılır (lisans formu, iletişimdeki konu ve
// takıldım soruları, uygulamanın verisi ve sayımı). Sıra: özet (toplanmayanlar), formla ve e-postayla
// gelenler, ortak bölümler, en sonda "ASDers Çizelge" başlığı altında uygulama. `{eposta}` yapılandırmadan dolar.
import { cizelge } from "../../../lib/site";
import { kime, mesajNereye, sayfalar, silme } from "../sayfalar";
import { gelecekEki } from "./surum-sozu";

const ortak = sayfalar.gizlilik;
const uygulamaAlani = new URL(cizelge.uygulama).host;

export const gizlilik = {
  seoBaslik: ortak.seoBaslik,
  seoAciklama:
    "Ders programınız bize gelmez; bu site çerez bırakmaz. Form ve e-postayla gelenler, tarayıcıdaki ASDers Çizelge’nin adsız ziyaret sayımı bu sayfada.",
  baslik: ortak.baslik,
  ozet: "Ders programınız bize hiç gelmez. Bu sitede ziyaretinizi saymıyoruz, bilgisayarınıza çerez (küçük bir kayıt dosyası) bırakmıyoruz.",
  bolumler: [
    {
      baslik: "Formu gönderirseniz",
      metin:
        "Forma yazdıklarınız bize gelir. Bunları size yanıt vermek ve isterseniz lisansınızı hazırlamak için kullanırız. Satmayız, reklam için kullanmayız.",
      maddeler: [
        "İletişim formunda: konu, adınız, e-posta adresiniz ya da telefonunuz ve mesajınız. Yazdıysanız kurumunuz.",
        "“ASDers Çizelge’yi kullanırken takıldım” seçerseniz ayrıca: Çizelge’yi nerede açtığınız ve ekranda ne yazdığı.",
        "Lisans formunda: kurumunuzun adı, adınız ve e-posta adresiniz. Yazdıysanız telefonunuz, öğretmen sayınız, bilgisayar sayınız ve mesajınız.",
      ],
    },
    {
      baslik: "E-posta ya da geri bildirim gönderirseniz",
      metin:
        "E-postayla yazarsanız e-posta adresiniz, yazdıklarınız ve eklediğiniz dosyalar bize ulaşır. Çizelge’deki geri bildirim de sizin gönderdiğiniz bir e-posta ya da dosyadır; program dosyanız ve öğretmen adları eklenmez, hata kayıtları eklenebilir.",
    },
    mesajNereye,
    {
      baslik: "Robot denetimi",
      metin:
        "Formlara robotların yazmasını önlemek için Cloudflare Turnstile kullanırız. Bu denetim, Lisans ve İletişim sayfalarındaki formu kullanmaya başladığınızda (forma dokunduğunuzda, tıkladığınızda ya da bir kutuya geçtiğinizde) çalışmaya başlar; internet adresinize ve tarayıcı bilginize bakarak robot olup olmadığınızı anlamaya çalışır. Arka arkaya çok sayıda gönderimi durdurmak için de internet adresinize kısa süre bakılır.",
    },
    silme,
    {
      baslik: "ASDers Çizelge",
      metin:
        "Ders programınız, öğretmen ve sınıf adları, telefon numaraları kendi bilgisayarınızda durur. Bunları biz göremeyiz. Hesap açılmaz.",
      maddeler: [
        "Yedek dosyasında öğretmenlerin adları ve telefon numaraları da bulunur; e-postayla gönderirken ya da paylaşırken buna dikkat edin.",
        `Bilgisayara kurulu Çizelge${gelecekEki} yalnız siz “Güncellemeleri denetle”ye basınca internete bağlanır. Windows’ta Microsoft WebView2 yoksa kurulum onu Microsoft’tan indirir. Ders programınız gönderilmez.`,
        `Tarayıcıda açılan sürüm (${uygulamaAlani}) ziyaretleri Cloudflare Web Analytics ile çerezsiz sayar: açılan sayfa, nereden gelindiği, tarayıcı ve ülke. Kim olduğunuz bize bildirilmez, ders programınız gönderilmez.`,
      ],
    },
    kime,
  ],
  tarih: ortak.tarih,
};
