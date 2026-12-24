// Sahnenin bütün sözleri. Sunucu (components/sahne) ve tarayıcı (src/demo/) aynı tabloyu okur. `uygulama`
// (demo-uygulama.ts) ASDers Çizelge'nin ekranında yazdığı gibidir; `site` çerçevenin dışında sitenin kendi sesidir;
// `okuyucu` yalnız ekran okuyucuya gider.
import type { Ders, Yer } from "../../../demo/cekirdek/tipler";
import {
  dersYeri,
  gunAdi,
  gunler,
  gunlerKisa,
  type Kip,
  type Ret,
  uygulama,
  yerAdi,
} from "./demo-uygulama";

export type { Kip };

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

/** Klavyeyle gezerken: gün ve saat gözün adında zaten okunur, yalnız neden söylenir. */
function kisaNeden({ neden, gecemeyen }: Ret): string {
  const takilan = gecemeyen ? `${gecemeyen.ogretmen.ad} eski yere geçemez, ` : "";
  switch (neden.tur) {
    case "ara":
      return "Konamaz: iki saatlik ders uzun teneffüsü bölüyor.";
    case "sabit":
      return "Konamaz: oradaki ders sabitlenmiş.";
    case "kapali":
      return `Konamaz: ${takilan}${neden.ogretmen.ad} o gün kapalı.`;
    case "mesgul":
      return `Konamaz: ${takilan}${neden.ogretmen.ad} o saatte ${neden.sinif.ad} sınıfında.`;
    case "gunluk":
      return `Konamaz: ${takilan}o gün zaten ${neden.sinir} saat ${neden.ders.ogretmen.brans} var.`;
  }
}

const site = {
  orneginAdi: "Deneme örneği: aynı program ekranda, tablette ve telefonda",
  /** Sahnenin altındaki tek satır; ikinci cümle yalnız ürün yayımlanana kadar. */
  ornek: "Örnek bir kurs; hiçbir şey kaydedilmez.",
  kapali: "Çizelge henüz yayında değil.",
  isaretlerBaslik: "İşaretler",
  /** Ders eldeyken tek satırın yerine geçer. */
  isaretler: [
    { im: "olur", metin: "Konur" },
    { im: "takas", metin: "Yer değiştirir" },
    { im: "engel", metin: "Konamaz" },
  ],
  /** Küçük görünüşün adı; ardından yalnız ekran okuyucuya ne olacağı. */
  cihazlar: { ekran: "Bilgisayar", tablet: "Tablet", telefon: "Telefon" },
  oneAl: "görünümünü öne getirin",
} as const;

/** Gözün erişilebilir adı; dersin konabileceği yerde sonuna ne olacağı eklenir. */
function gozAdi(yer: Yer, ders?: Ders, isaret?: string): string {
  const ad = ders ? `${ders.ogretmen.ad}, ${ders.ogretmen.brans}` : "Boş";
  const ek = isaret === "olur" ? ", konabilir" : isaret === "takas" ? ", yer değiştirir" : "";
  return `${ad}, ${yerAdi(yer)}${ek}`;
}

/** Duyuruda öğretmen kısa adıyla değil tam adıyla söylenir. */
const okunanDers = ({ sinif, ogretmen }: Ders): string =>
  `${ogretmen.ad}, ${ogretmen.brans}, ${sinif.ad}`;

const okuyucu = {
  gozAdi,
  tablo: (ilk: number, son: number): string =>
    `Üç sınıfın haftalık programı; ${gunAdi(ilk)}${ilk === son ? "" : `–${gunAdi(son)}`} gösteriliyor`,
  klavye:
    "Oklarla gezin, Page Up ve Page Down günü değiştirir. T ile dersi alın, Enter ile bırakın, Esc ile vazgeçin, Ctrl+Z ile geri alın. Ders elinizdeyken yukarı ve aşağı ok günü, Ctrl ile yan oklar uygun saati değiştirir.",
  dizildi: (saat: number): string => `Program hazır, ${saat} ders saati dizildi.`,
  /** `cubuk`: şeritte yazan söz (yeşil saatler ya da neden konamadığı). */
  alindi: (ders: Ders, cubuk: string): string => `${ders.ogretmen.ad} dersi alındı. ${cubuk}`,
  konamaz: kisaNeden,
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
    dersYok: "Ders yok",
    kapali: "Kapalı",
  },
};
