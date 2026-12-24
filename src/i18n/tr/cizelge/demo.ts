// Canlı dizmenin bütün sözleri. Sunucu (Demo.astro, Telefon.astro) ve tarayıcı (src/demo/) aynı tabloyu
// okur. `uygulama` (demo-uygulama.ts) ASDers Çizelge'nin ekranında yazdığı gibidir; `site` altındakiler çerçevenin
// dışında sitenin kendi sesidir; `eklenen` çerçevenin içinde uygulamada olmayan tek sözdür (ADR 0009);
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
  zil,
} from "./demo-uygulama";

export type { Kip };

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

/** Çerçevenin içinde uygulamada olmayan tek söz: soluk duran düğmeye basan sessiz kalmasın. */
const eklenen = {
  sus: "Bu düğme önizlemede çalışmaz. Burada haftayı dizip dersleri taşıyabilirsiniz.",
};

const site = {
  davet: "Burada deneyin: hesap gerekmez, bir şey bozulmaz, hiçbir şey kaydedilmez.",
  /** Dar ekranda açık durur: önizleme telefon uygulaması sanılmasın. */
  nerede: "Bilgisayardaki Program ekranından bir bölüm; Çizelge bilgisayar ekranı için yapıldı.",
  notlariGoster: "Bu önizleme hakkında",
  notlariGizle: "Önizleme notlarını gizle",
  orneginAdi: "Deneme örneği",
  bastan: "Baştan başla",
  yonerge: {
    duruk: "Dizilmiş hafta: üç sınıf, altı gün, 90 ders saati; üç kurala da uyuyor.",
    once: "“Programı diz”e basın: üç sınıfın haftası birlikte dizilir.",
    dizili: "Taşımak için önce derse, sonra yeni saatine basın; dersi sürükleyebilirsiniz de.",
    tutuyor: "Şimdi yeni saatine basın. Vazgeçmek için aynı derse yeniden basın.",
    sabit:
      "Elle koyduğunuz ders yerinde sabitlenir. Yeniden taşımak için “Sabitlemeyi kaldır”a, sonra derse basın.",
    klavye:
      "Klavyeyle: oklar gezer, T dersi alır, Enter bırakır, P sabitler, Esc vazgeçer, Ctrl+Z geri alır.",
  },
  isaretlerBaslik: "Taşırken işaretler",
  /** Izgaranın işaretleri ne demek; `im`, küçük örneğin görünüşüdür. */
  isaretler: [
    { im: "kaynak", metin: "Kesik çizgili: elinizdeki ders" },
    { im: "olur", metin: "Yeşil, noktalı: boş, konabilir" },
    { im: "takas", metin: "Sarı, ⇄ ya da harfli: iki ders yer değiştirir" },
    { im: "engel", metin: "Kırmızı: konamaz; basınca nedeni yazar" },
  ],
  kurallarBaslik: "Uyulan üç kural",
  /** `tur`, kuralın ürettiği engelin adıdır: ret olunca ilgili satır vurgulanır. */
  kurallar: [
    { tur: "kapali", kim: "AU", metin: "Ayşe Uçar salı gelmiyor." },
    { tur: "kapali", kim: "MÜ", metin: "Murat Ünal cumartesi ve pazar gelmiyor." },
    { tur: "gunluk", kim: "", metin: "Bir sınıf aynı dersten günde en çok 2 saat görür." },
  ],
  hepZaman: "Bir öğretmen aynı saatte iki sınıfa konmaz; bu kural hep geçerlidir.",
  kisaltmalar: `Kartta üstte öğretmenin soyadı, altta dersin kısaltması yazar; HK gibi iki harf öğretmenin kısa adıdır. Uzun sınıf adı satır başında kısalır: Mezun Say A, Mezun Sayısal A’dır. Gün adının altında ders sırası, sütun genişse dersin başladığı saat de yazar. Solu kalın çizgili kart sabitlenmiş derstir. Kısaltmalar: ${Object.entries(
    kisaltmalar,
  )
    .map(([ad, kisa]) => `${kisa} ${ad}`)
    .join(", ")}.`,
  notlar: [
    "Bu, uygulamanın Program ekranının sadeleştirilmiş kopyası; yazı ayarı “Çok büyük”. Uygulama daha küçük yazıyla açılır, boyunu siz seçersiniz.",
    "Soluk düğmeler burada çalışmaz: Dosya, Ayarlar ve yardım, öbür sekmeler, Öğretmen görünümü, Baştan diz, Kurallar, Daha fazla, Haftadan çıkar, Dersi düzenle. Dar ekranda çoğu hiç çizilmez.",
    "Uygulamada iki ders yer değiştiremiyorsa oradaki dersi haftadan çıkarıp yerini alabilirsiniz; burada yalnız nedeni yazar. Dizilmeyen dersleri elle sürükleme, deneme süresi, “Kaydedildi” yazısı ve durumun ayrıntı penceresi de burada yok.",
    "Uygulama aynı derslerden başka bir hafta dizebilir. Adlar örnektir.",
  ],
};

/** Gözün erişilebilir adı; dersin konabileceği yerde sonuna ne olacağı eklenir. */
function gozAdi(yer: Yer, ders?: Ders, isaret?: string): string {
  const ad = ders ? `${ders.ogretmen.ad}, ${ders.ogretmen.brans}` : "Boş";
  const sabit = ders?.sabit ? ", sabitlenmiş" : "";
  const ek = isaret === "olur" ? ", konabilir" : isaret === "takas" ? ", yer değiştirir" : "";
  return `${ad}, ${yerAdi(yer)}${sabit}${ek}`;
}

/** Duyuruda öğretmen kısa adıyla değil tam adıyla söylenir. */
const okunanDers = ({ sinif, ogretmen }: Ders): string =>
  `${ogretmen.ad}, ${ogretmen.brans}, ${sinif.ad}`;

const okuyucu = {
  gozAdi,
  dersAdi: ({ ogretmen }: Ders): string => `${ogretmen.ad}, ${ogretmen.brans}`,
  tablo: (ilk: number, son: number): string =>
    `Üç sınıfın haftalık programı; ${gunAdi(ilk)}${ilk === son ? "" : `–${gunAdi(son)}`} gösteriliyor`,
  klavye:
    "Oklarla gezin, Page Up ve Page Down günü değiştirir. T ile dersi alın, Enter ile bırakın, P ile sabitleyin, Esc ile vazgeçin, Ctrl+Z ile geri alın. Ders elinizdeyken yukarı ve aşağı ok günü, Ctrl ile yan oklar uygun saati değiştirir.",
  dizildi: (saat: number): string =>
    `Program hazır, ${saat} ders saati dizildi. Hasan Kaya’nın PDF önizlemesi de doldu.`,
  bosaldi: "Hafta boşaldı, dersler dizilmedi.",
  /** `cubuk`: şeritte yazan söz (yeşil saatler ya da neden konamadığı). */
  alindi: (ders: Ders, cubuk: string): string => `${ders.ogretmen.ad} dersi alındı. ${cubuk}`,
  konamaz: kisaNeden,
  dizildiDers: (ders: Ders): string =>
    `${okunanDers(ders)}: dizildi ve sabitlendi${ders.yer ? `, ${dersYeri(ders.yer)}` : ""}.`,
  yerDegisti: (ders: Ders, obur: Ders): string =>
    `${okunanDers(ders)} ile ${okunanDers(obur)} yer değiştirdi, yerlerinde sabitlendi.`,
  guncellendi: "Hasan Kaya’nın PDF önizlemesi de güncellendi.",
  sayfa: (ilk: number, son: number): string =>
    ilk === son ? `${gunAdi(ilk)} gösteriliyor.` : `${gunAdi(ilk)}–${gunAdi(son)} gösteriliyor.`,
};

export const demoTr = {
  gunler,
  gunlerKisa,
  yerAdi,
  kisaltma: (brans: string): string => kisaltmalar[brans] ?? brans,
  uygulama,
  eklenen,
  site,
  okuyucu,
  /** Örneğin yanındaki telefon: uygulamanın telefon için hazırladığı PDF'in düzeni (eşitleme değil). */
  telefon: {
    baslik: "Öğretmene göndereceğiniz PDF",
    goster: "PDF önizlemesini göster",
    gizle: "PDF önizlemesini gizle",
    cerceveAdi: "PDF önizlemesi",
    ad: "Hasan Kaya (HK) · Haftalık ders programı",
    altSatirlar: ["Branş: Türkçe", "Örnek Kurs"],
    basim: "Basım: 24.12.2026 09:00",
    /** Öğretmenin gelmediği günler; her gün dersi varsa satır hiç yazmaz. */
    dersYok: (gelinen: readonly number[]): string => {
      const bos = gunler.filter((_, gun) => !gelinen.includes(gun));
      return bos.length > 0 ? `Ders yok: ${bos.join(", ")}` : "";
    },
    bos: "Programı dizince Hasan Kaya’nın dersleri burada görünür.",
    saatler: (bas: number): string => zil(bas, bas + 1),
    derslik: (ad: string): string => `· ${ad} dersliği`,
    soz: "“Kaya” kartlarının öğretmeni Hasan Kaya’nın haftası. PDF’yi WhatsApp ya da e-postayla siz gönderirsiniz; öğretmen uygulama kurmaz.",
  },
};
