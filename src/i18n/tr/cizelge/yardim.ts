// Yardım sayfası. `yardimSorulari` bütün soruların düz listesidir: ürün ana sayfası dört soruyu kimliğiyle
// buradan okur, FAQPage yapısal verisi de bundan üretilir.
import type { GorselAdi } from "./gorseller";
import type { Madde } from "./madde";
import { surumNotu } from "./surum-sozu";
import { dizme, lisansVeOdeme, yazdirmaVeGonderme } from "./yardim-islem";
import { kurulumVeTarayici, listeyiGirmek } from "./yardim-kurulum";
import type { YardimBolumu, YardimSorusu } from "./yardim-tip";
import { uyarMi } from "./yardim-uyar";
import { veriVeYedek } from "./yardim-veri";

const bolumler: readonly YardimBolumu[] = [
  uyarMi,
  kurulumVeTarayici,
  listeyiGirmek,
  veriVeYedek,
  dizme,
  yazdirmaVeGonderme,
  lisansVeOdeme,
];

export const yardimSorulari: ReadonlyArray<YardimSorusu> = bolumler.flatMap((b) => b.sorular);

interface Adim {
  baslik: string;
  metin?: string;
  satirlar?: readonly Madde[];
  /** Adımın altında "Tarayıcıda aç" düğmesi. */
  dene?: boolean;
  gorsel?: GorselAdi;
}

const adimlar: readonly Adim[] = [
  {
    baslik: "ASDers Çizelge’yi açın",
    metin:
      "İlk açılışta Çizelge “Okulunuzun adı ne?” diye sorar. Önce bakmak isterseniz “Örnek okula bak” düğmesine basın; dizilmiş ders programıyla bir örnek okul görürsünüz. Sizin bilgilerinizle karışmaz.",
    dene: true,
    gorsel: "ilk-acilis",
  },
  {
    baslik: "Listeniz var mı?",
    satirlar: [
      [
        "Bilgisayarda varsa",
        "Kurulumda sınıfları “Sınıf listem Excel’de hazır” ile, öğretmenleri “Excel’den yapıştır” ile verirsiniz.",
      ],
      ["Yoksa", "Soruları sırayla yanıtlayın: kurumunuzun adı, ders günleri, saatler, sınıflar."],
    ],
  },
  {
    baslik: "Listenizi yazın",
    satirlar: [
      "Sınıfları ve haftalık ders saatlerini yazın.",
      "Hangi derse kimin girdiğini yazın.",
      "Öğretmenlerin gelemediği saatleri işaretleyin.",
    ],
    metin: "Yarıda bırakacaksanız “Sonra devam et” düğmesine basın.",
    gorsel: "sihirbaz-ogretmen",
  },
  {
    baslik: "Programı dizdirin",
    metin:
      "“Programı diz” düğmesine basın. Yeri içinize sinmeyen dersi sürükleyip başka saate götürün.",
  },
  {
    baslik: "Yazdırın, gönderin ve yedek alın",
    satirlar: [
      ["Kâğıt", "“Yazdır ve gönder” sekmesinden basın."],
      ["Öğretmene", "PDF’yi WhatsApp ya da e-postayla siz gönderirsiniz."],
      ["Yedek", "“Dosya” menüsünde “Yedek al…” düğmesine basın."],
    ],
  },
];

export const yardim = {
  seoBaslik: "Yardım",
  seoAciklama:
    "ASDers Çizelge kurumunuza uyar mı, ilk adımlar, yedek alma, kaybolan programı bulma, sığmayan dersler, yazdırma ve lisans: sorular ve kısa yanıtlar.",
  baslik: "Yardım",
  giris: `Sorunuzu arayın ya da konusunu açın.${surumNotu()}`,
  soruSayisi: "{n} soru",
  kapanis: "Bulamadınız mı?",
  suz: {
    etiket: "Sorularda arayın",
    sonuclar: "Arama sonuçları",
    bulundu: "{n} soru bulundu.",
    yok: "Bu sözle soru bulunamadı. Başka bir sözle deneyin ya da bize sorun:",
  },
  kilavuz: { kimlik: "baslangic", baslik: "Adım adım başlayın", adimlar },
  bolumler,
  olmuyorsa: {
    kimlik: "olmuyorsa",
    baslik: "Bir şey çalışmıyorsa",
    adimlar: [
      "Tarayıcının geçmişini ya da site verilerini silmeyin; programınız da silinebilir.",
      "Programınızı dosyaya kaydedin.",
      "Sayfayı yenileyin ya da Çizelge’yi kapatıp açın.",
      "Firefox ya da Safari’deyseniz kaydettiğiniz dosyayı Chrome ya da Edge’de açıp deneyin.",
      "Düzelmediyse bize yazın: Çizelge’yi nerede açtığınızı, ne yaptığınızı ve ekrandaki yazıyı olduğu gibi yazın.",
    ],
    program:
      "ASDers Çizelge’nin içinden de yazabilirsiniz: “Ayarlar ve yardım”da “Yardım” bölümünü açıp “Bize yazın…” düğmesine basın. Ders programınız ve öğretmen adları mesaja eklenmez.",
  },
};
