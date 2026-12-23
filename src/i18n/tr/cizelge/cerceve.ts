// Ürün sayfalarının her birinde duran sözler: üst ve alt bilgi, ortak eylem adları, paylaşma.
import { yayinda } from "../../../veri/surum";

export const cerceve = {
  /** İç sayfalardaki "Tarayıcıda aç"ın altında. */
  sureNotu: "7 günlük deneme Çizelge’yi ilk açtığınızda başlar.",
  eylem: {
    tarayicidaAc: "Tarayıcıda aç",
    windowsIndir: "Windows için indir",
    linuxIndir: "Linux için indir",
    bizeYazin: "Bize yazın",
    baglantiyiGonder: "Bağlantıyı gönder",
  },
  paylas: {
    konu: "ASDers Çizelge",
    ileti: "ASDers Çizelge, haftalık ders programı: https://asders.net/tr/cizelge/",
    kopyalandi: "Bağlantı kopyalandı. Kendinize bir mesaj ya da e-posta açıp oraya yapıştırın.",
  },
  gezinti: {
    etiket: "Ana gezinti",
    ozellikler: "Özellikler",
    indir: "İndir",
    lisans: "Lisans",
    yardim: "Yardım",
  },
  altBilgi: {
    etiket: "Alt bilgi",
    imzaOnce: "ASDers Çizelge bir ",
    imzaSonra: " ürünüdür: bir öğretmen ve idareci ile yazılımcı oğlunun işi.",
    eskiAd: "Çizelge’nin eski adı Mozaik’ti; dosya adlarında bu adı görürsünüz.",
    yenilikler: "Yenilikler",
    rehber: "Rehber",
    iletisim: "İletişim",
    destek: "Destek",
    biz: "ASDers",
    asders: "Biz kimiz",
    kunye: "Künye",
    gizlilik: "Gizlilik",
  },
  // Yapısal veride programın tarifi.
  programTarifi: yayinda()
    ? "ASDers Çizelge, özel öğretim kursu, dershane, etüt merkezi ve okullar için haftalık ders programını dizer. Tarayıcıda açılır ya da Windows ve Linux’a indirilir."
    : "ASDers Çizelge, özel öğretim kursu, dershane, etüt merkezi ve okullar için haftalık ders programını dizer. Tarayıcıda açılır; Windows ve Linux kurulum dosyaları 6.1 sürümüyle gelecek.",
};
