// Ürün sayfalarının her birinde duran sözler: üst ve alt bilgi, ortak eylem adları.
import { surumeGore } from "./surum-sozu";
import { okulKapsami } from "./yapmaz";

export const cerceve = {
  /** ASDers sayfalarının alt bilgisinde, ürün açıkken. */
  rehberBagi: "Rehber",
  /** Ürün sayfalarının alt bilgisinde. */
  eskiAd: "ASDers Çizelge’nin eski adı Mozaik’ti; inen dosyalarda ve simgede bu adı görürsünüz.",
  /** 404'te, ürün açıkken. */
  bulunamadi: "ASDers Çizelge’yi arıyorsanız ürün sayfasına gidin.",
  ogAlt:
    "ASDers Çizelge yazısı, “Kurs, dershane ve etüt merkezi için ders programı” başlığı ve dizilmiş haftanın cumartesi ekranı: yedi sınıfın dersleri",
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
    dene: "Siz de deneyin",
    lisans: "Önce siz deneyin",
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
