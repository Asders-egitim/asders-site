// Sahnenin bütün sözleri. Sunucu (components/sahne) ve tarayıcı (src/demo/) aynı tabloyu okur. `uygulama`
// (demo-uygulama.ts) ASDers Çizelge'nin ekranında yazdığı gibidir; `site` çerçevenin dışında sitenin kendi sesidir;
// `okuyucu` yalnız ekran okuyucuya gider.
import { SOLUK_SINIFLAR } from "../../../demo/cekirdek/devam";
import { baslangicHaftasi } from "../../../demo/cekirdek/diz";
import type { Ders, Yer } from "../../../demo/cekirdek/tipler";
import { okunanDers, type Ret } from "../../demo-ortak";
import { dersYeri, gunAdi, gunler, gunlerKisa, uygulama, yerAdi } from "./demo-uygulama";

/** Üç sınıfın ortak ilk sözü; telefonda yazılmaz: "Say A", "Eşit Ağırlık". */
const SINIF_KOLU = "Mezun ";
const kisaSinif = (ad: string): string => uygulama.kisaSinif(ad).replace(SINIF_KOLU, "");

const kisaltmalar: Readonly<Record<string, string>> = {
  Matematik: "Mat",
  Türkçe: "Trk",
  Fizik: "Fzk",
  Geometri: "Geo",
  Kimya: "Kim",
  Biyoloji: "Biy",
  Edebiyat: "Edb",
  Tarih: "Tar",
  Coğrafya: "Coğ",
};

/** Konamayan saatin adına eklenir: gün ve saat zaten okunur, yalnız neden söylenir. */
function konamaz({ neden, gecemeyen }: Ret): string {
  const takilan = gecemeyen ? `${gecemeyen.ogretmen.ad} eski yere geçemez, ` : "";
  switch (neden.tur) {
    case "ara":
      return "konamaz: iki saatlik ders uzun teneffüsü bölüyor";
    case "sabit":
      return "konamaz: oradaki ders sabitlenmiş";
    case "kapali":
      return `konamaz: ${takilan}${neden.ogretmen.ad} o gün kapalı`;
    case "mesgul":
      return `konamaz: ${takilan}${neden.ogretmen.ad} o saatte ${neden.sinif.ad} sınıfında`;
    case "gunluk":
      return `konamaz: ${takilan}o gün zaten ${neden.sinir} saat ${neden.ders.ogretmen.brans} var`;
  }
}

/** Yalnız okuyucuya, bütün adlarla ve en çok üç tanesi: "Salı 5. saat, Salı 6. saat ve 4 saat daha". */
const uygunSaatler = (yerler: readonly Yer[]): string => {
  const kalan = yerler.length - 3;
  return `${yerler.slice(0, 3).map(yerAdi).join(", ")}${kalan > 0 ? ` ve ${kalan} saat daha` : ""}`;
};

const site = {
  orneginAdi: "Deneme örneği: aynı program ekranda, tablette ve telefonda",
  /** Sahnenin altındaki tek satır; ürün açıkken ikinci cümlesi de vardır. */
  ornek: "Bir derse basın.",
  ornekSonu: "Hiçbir şey kaydedilmez.",
  /** Betik yokken: basınca bir şey olmaz, basın denmez. */
  ornekDurgun: "Örnek bir haftalık program.",
  isaretlerBaslik: "İşaretler",
  /** Ders eldeyken tek satırın yerine geçer. */
  isaretler: [
    { im: "olur", simge: "●", metin: "Konur" },
    { im: "takas", simge: "⇄", metin: "Yer değiştirir" },
    { im: "engel", simge: "✕", metin: "Konamaz" },
  ],
  /** Küçük görünüşün altında yazan ad ve düğmenin erişilebilir adı. */
  cihazlar: { ekran: "Bilgisayar", tablet: "Tablet", telefon: "Telefon" },
  oneAl: {
    ekran: "Bilgisayarı öne al",
    tablet: "Tableti öne al",
    telefon: "Telefonu öne al",
  },
};

/** Gözün erişilebilir adı; ders eldeyken sonuna orada ne olacağı eklenir ("konabilir", "konamaz: …"). */
function gozAdi(yer: Yer, ders?: Ders, sonuc?: string): string {
  const ad = ders
    ? `${ders.ogretmen.ad}, ${ders.ogretmen.brans}, ${dersYeri(yer)}`
    : `Boş, ${yerAdi(yer)}`;
  return sonuc ? `${ad}, ${sonuc}` : ad;
}

const okuyucu = {
  gozAdi,
  tablo: (ilk: number, son: number): string =>
    `Üç sınıfın haftalık programı; ${gunAdi(ilk)}${ilk === son ? "" : `–${gunAdi(son)}`} gösteriliyor`,
  klavye:
    "Oklarla gezin, Page Up ve Page Down günü değiştirir. T ile dersi alın, Enter ile bırakın, Esc ile vazgeçin, Ctrl+Z ile geri alın. Ders elinizdeyken yukarı ve aşağı ok günü, Ctrl ile yan oklar uygun saati değiştirir.",
  dizildi: (saat: number): string => `Program hazır, ${saat} ders saati dizildi.`,
  /** Ders alınınca: konabileceği saatler renksiz ve kısaltmasız; hiç yoksa şeritteki neden. */
  alindi: (
    ders: Ders,
    { yerler, yerYok, klavye }: { yerler: readonly Yer[]; yerYok: string; klavye: boolean },
  ): string => {
    const uygun = yerler.length > 0 ? `Uygun: ${uygunSaatler(yerler)}.` : `${yerYok}.`;
    return `${ders.ogretmen.ad} alındı. ${uygun}${klavye ? " Ctrl ile yan oklar uygun saate götürür." : ""}`;
  },
  /** Gözün adının sonu. */
  sonuc: { olur: "konabilir", takas: "yer değiştirir" },
  konamaz,
  diziliyor: "Diziliyor.",
  bastanDizildi: (saat: number): string =>
    `Hafta baştan dizildi, ${saat} ders saati. Taşıdığınız ders eski yerine döndü.`,
  tasindi: (ders: Ders): string =>
    `${okunanDers(ders)}: taşındı${ders.yer ? `, ${dersYeri(ders.yer)}` : ""}. Öbür cihazlarda da değişti.`,
  yerDegisti: (ders: Ders, obur: Ders): string =>
    `${okunanDers(ders)} ile ${okunanDers(obur)} yer değiştirdi. Öbür cihazlarda da değişti.`,
  geriAlindi: "Son değişiklik geri alındı.",
  sayfa: (ilk: number, son: number): string =>
    ilk === son ? `${gunAdi(ilk)} gösteriliyor.` : `${gunAdi(ilk)}–${gunAdi(son)} gösteriliyor.`,
  onde: { ekran: "Bilgisayar önde.", tablet: "Tablet önde.", telefon: "Telefon önde." },
};

export const demoTr = {
  /** Sayfanın açıldığı dizilmiş hafta; sınıf ve branş adları da bu dildedir. */
  hafta: baslangicHaftasi,
  /** Izgaranın altındaki soluk satırların sınıfları ve branşları. */
  solukSiniflar: SOLUK_SINIFLAR.map((s): string => s.ad),
  bransAdi: (brans: string): string => brans,
  gunler,
  gunlerKisa,
  yerAdi,
  kisaltma: (brans: string): string => kisaltmalar[brans] ?? brans,
  uygulama,
  site,
  okuyucu,
  /** Telefonun alt yarısı: dokunulan dersin öğretmeninin haftası. */
  telefon: {
    brans: (brans: string): string => `${brans} öğretmeni`,
    ders: (saat: number, sinif: string): string => `${uygulama.zilBasi(saat)} ${kisaSinif(sinif)}`,
    sinifKolu: SINIF_KOLU,
    kisaSinif,
    /** Kartın üstündeki küçük ad: kimin, neden burada olduğu bilinsin. */
    haftasi: "Öğretmenin haftası",
    dersYok: "Ders yok",
    kapali: "Kapalı",
  },
};

/** Öbür dillerin sahnesi aynı anahtarları doldurur (src/i18n/demo.ts). */
export type Demo = typeof demoTr;
