// Ürün sayfalarının her birinde duran sözler: üst ve alt bilgi, ortak eylem adları.
import { surumeGore } from "./surum-sozu";
import { okulKapsami } from "./yapmaz";

export const cerceve = {
  /** İç sayfalardaki "Tarayıcıda aç"ın altında. */
  sureNotu: "7 günlük deneme, kendi bilgilerinizi girdiğiniz ilk gün başlar.",
  eylem: {
    tarayicidaAc: "Tarayıcıda aç",
    windowsIndir: "Windows için indir",
    linuxIndir: "Linux için indir",
    bizeYazin: "Bize yazın",
    acilir: "Kurmadan, Chrome gibi bir tarayıcıda açılır.",
    /** Dokunmatikte uygulama açılmaz: bilgisayara gönderilir; nedeni. */
    dokunmatik: "Çizelge bilgisayar ekranı için yapıldı.",
  },
  /** Ürün sayfalarının kapanışındaki tek cümle. */
  kapanis: {
    dene: "Kendi sınıflarınızla deneyin",
    lisans: "Yazmadan önce tarayıcıda deneyebilirsiniz",
  },
  /** Rehber listesinin yalnız ekran okuyucuya görünen bölüm başlığı. */
  rehberListesi: "Yazılar",
  /** Rehber yazılarının sonundaki ortak çağrı (components/RehberSonu.astro). */
  rehberSonu: {
    cumle: "ASDers Çizelge ders programını sizin kurallarınızla dizer.",
    dene: "Örnek haftayı deneyin",
  },
  gezinti: {
    ozellikler: "Özellikler",
    indir: "İndir",
    lisans: "Lisans",
    yardim: "Yardım",
    yenilikler: "Yenilikler",
    /** Alt sayfanın başındaki "Çizelge › Lisans" satırının ekran okuyucudaki adı. */
    neredesiniz: "Neredesiniz",
  },
  // Yapısal veride programın tarifi.
  programTarifi: `ASDers Çizelge, özel öğretim kursu, dershane ve etüt merkezi için haftalık ders programını dizer. ${okulKapsami} ${surumeGore(
    "Tarayıcıda açılır ya da Windows ve Linux’a indirilir.",
    "Tarayıcıda açılır.",
  )}`,
};
