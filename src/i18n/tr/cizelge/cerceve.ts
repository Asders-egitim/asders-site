// Ürün sayfalarının her birinde duran sözler: üst ve alt bilgi, ortak eylem adları, paylaşma.
import { cizelge, kok } from "../../../lib/site";
import { yayinda } from "../../../veri/surum";

export const cerceve = {
  /** İç sayfalardaki "Tarayıcıda aç"ın altında. */
  sureNotu: "7 günlük deneme, kendi bilgilerinizi girdiğiniz ilk gün başlar.",
  eylem: {
    tarayicidaAc: "Tarayıcıda aç",
    windowsIndir: "Windows için indir",
    linuxIndir: "Linux için indir",
    bizeYazin: "Bize yazın",
    baglantiyiGonder: "Bağlantıyı gönder",
  },
  paylas: {
    konu: "ASDers Çizelge",
    ileti: `ASDers Çizelge, haftalık ders programı: ${kok}${cizelge.adres}`,
    kopyalandi: "Bağlantı kopyalandı. Kendinize bir mesaj ya da e-posta açıp oraya yapıştırın.",
  },
  /** Rehber listesinin yalnız ekran okuyucuya görünen bölüm başlığı. */
  rehberListesi: "Yazılar",
  /** Rehber yazılarının sonundaki ortak çağrı (components/RehberSonu.astro). */
  rehberSonu: {
    cumle: "ASDers Çizelge bu programı sizin kurallarınızla dizer.",
    dene: "Örnek haftayı deneyin",
  },
  gezinti: {
    etiket: "Ana gezinti",
    ozellikler: "Özellikler",
    indir: "İndir",
    lisans: "Lisans",
    yardim: "Yardım",
  },
  // Yapısal veride programın tarifi.
  programTarifi: yayinda()
    ? "ASDers Çizelge, özel öğretim kursu, dershane ve etüt merkezi için haftalık ders programını dizer; seçmeli dersi ve grup bölmesi olmayan okullarda da kullanılır. Tarayıcıda açılır ya da Windows ve Linux’a indirilir."
    : "ASDers Çizelge, özel öğretim kursu, dershane ve etüt merkezi için haftalık ders programını dizer; seçmeli dersi ve grup bölmesi olmayan okullarda da kullanılır. Tarayıcıda açılır; Windows ve Linux kurulum dosyaları 7.0 sürümüyle gelecek.",
};
