// ASDers gizlilik sayfasının ürün sayfaları açıkken (`cizelgeAcik`) gösterilen hâli. Ortak bölümler
// tr/sayfalar.ts'ten gelir; burada yalnız ürüne özgü olanlar yazılır (lisans formu, iletişimdeki konu ve
// takıldım soruları, uygulamanın verisi ve ağa ne için çıktığı). Sıra: özet (toplanmayanlar), formla ve e-postayla
// gelenler, ortak bölümler, en sonda "ASDers Çizelge" başlığı altında uygulama. `{eposta}` yapılandırmadan dolar.
import { cizelge } from "../../../lib/site";
import { siradakiSurum } from "../../../veri/surum";
import { gorunumSecimi, kime, mesajNereye, sayfalar, silme } from "../sayfalar";
import { surumeGore } from "./surum-sozu";

const ortak = sayfalar.gizlilik;
const uygulamaAlani = new URL(cizelge.uygulama).host;

export const gizlilik = {
  seoBaslik: ortak.seoBaslik,
  seoAciklama:
    "Ders programınızı biz okuyamayız; bu site çerez bırakmaz. Form ve e-postayla gelenleri ve ASDers Çizelge’nin ağa ne için çıktığını anlatır.",
  baslik: ortak.baslik,
  ozet: `Ders programınız kendi bilgisayarınızda durur; bulut yedeğini siz kurarsanız şifreli gelir, içini okuyamayız. Bu sitede ziyaretinizi saymıyoruz, bilgisayarınıza çerez (küçük bir kayıt dosyası) bırakmıyoruz. ${gorunumSecimi}`,
  bolumler: [
    {
      baslik: "Formu gönderirseniz",
      metin:
        "Forma yazdıklarınız bize gelir. Bunları size yanıt vermek ve isterseniz lisansınızı hazırlamak için kullanırız. Satmayız, reklam için kullanmayız.",
      maddeler: [
        "İletişim formunda: konu, adınız, e-posta adresiniz ya da telefonunuz ve mesajınız. Yazdıysanız kurumunuz.",
        "“ASDers Çizelge’yi kullanırken takıldım” seçerseniz ayrıca: Çizelge’yi nerede açtığınız ve ekranda ne yazdığı.",
        "Lisans formunda: kurumunuzun adı, adınız ve e-posta adresiniz. Yazdıysanız telefonunuz, öğretmen, şube ve bilgisayar sayınız ve mesajınız.",
      ],
    },
    {
      baslik: "E-posta ya da geri bildirim gönderirseniz",
      metin:
        "E-postayla yazarsanız e-posta adresiniz, yazdıklarınız ve eklediğiniz dosyalar bize ulaşır. Çizelge’nin içinden not gönderirseniz yazdığınız not ve bıraktıysanız iletişim bilginiz sunucumuza gelir. Ona program dosyanız ve öğretmen adları eklenmez; hata kayıtları eklenebilir.",
    },
    mesajNereye,
    {
      baslik: "Robot denetimi",
      metin:
        "Formlara robotların yazmasını önlemek için Cloudflare Turnstile kullanırız. Bu denetim, Lisans ve İletişim sayfalarında forma dokunduğunuzda, tıkladığınızda ya da bir kutuya geçtiğinizde çalışmaya başlar. İnternet adresinize ve tarayıcı bilginize bakarak robot olup olmadığınızı anlamaya çalışır. Arka arkaya çok sayıda gönderimi durdurmak için de internet adresinize kısa süre bakılır.",
    },
    silme,
    {
      baslik: "ASDers Çizelge",
      metin:
        "Ders programınız, öğretmen ve sınıf adları, telefon numaraları kendi bilgisayarınızda durur. Bunları biz göremeyiz. Hesap, bulut yedeği ve öğretmenlere telefon bağlantısı isteğe bağlıdır; siz kurmadıkça programınız bize gelmez.",
      maddeler: [
        "Yedek dosyasında öğretmenlerin adları ve telefon numaraları da bulunur. E-postayla gönderirken ya da paylaşırken buna dikkat edin.",
        "Bulut yedeğini kurarsanız programlarınız bilgisayarınızda şifrelenip Almanya’daki sunucumuza gönderilir. Şifreyi yalnız sizin parolanız ya da kurtarma kâğıdınız açar. Hesap için e-posta adresinizi de tutarız; giriş kodunu Brevo adlı şirket gönderir.",
        "Öğretmene telefon bağlantısı verirseniz o öğretmenin haftası da şifreli gönderilir; bağlantıyı açan herkes o haftayı görebilir, istediğiniz an kapatabilirsiniz.",
        `Bunları kurmadıysanız tarayıcıda açılan sürüm (${uygulamaAlani}) ağa yalnız kendi sayfasını açmak, yeni sürüme bakmak ve gönderdiğiniz notu iletmek için çıkar.`,
        `Bilgisayara kurulu Çizelge${surumeGore("", ` (${siradakiSurum} ile gelecek)`)} ağa bunların dışında yalnız güncelleme için çıkar. Bu da siz “Güncellemeleri denetle”ye basınca ve yeni sürümü indirince olur. Windows’ta Microsoft WebView2 yoksa kurulum onu Microsoft’tan indirir.`,
      ],
    },
    kime,
  ],
  tarih: ortak.tarih,
};
