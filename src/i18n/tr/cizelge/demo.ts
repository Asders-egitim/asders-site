// Canlı dizmenin bütün sözleri. Sunucu (Demo.astro, Telefon.astro) ve tarayıcı (src/demo/) aynı tabloyu
// okur. `uygulama` altındaki sözler ASDers Çizelge'nin ekranında yazdığı gibidir, değiştirilmez; `site`
// altındakiler çerçevenin dışında sitenin kendi sesidir; `okuyucu` yalnız ekran okuyucuya gider.
import type { Birakma } from "../../../demo/cekirdek/birak";
import type { Ders, Engel, Yer } from "../../../demo/cekirdek/tipler";

/** Okurun derse dokunma yolu: yönergeler buna göre yazılır. */
export type Kip = "fare" | "dokunma" | "klavye";

type Ret = Extract<Birakma, { tur: "engel" }>;

const gunler = ["Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
const gunlerKisa = ["Sal", "Çar", "Per", "Cum", "Cmt", "Pzr"];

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

/** Ders 45, teneffüs 10 dakika; 4. dersten sonra 50 dakika ara. İki saatlik derslerin saatleri. */
const saatler: Readonly<Record<number, string>> = {
  0: "10:00–11:40",
  2: "11:50–13:30",
  4: "14:20–16:00",
};

const gunAdi = (gun: number): string => gunler[gun] ?? "";
const yerAdi = ({ gun, saat }: Yer): string => `${gunAdi(gun)} ${saat + 1}. saat`;

/** Uygulamadaki iki ad: kartın adı ve yer değiştirme sözündeki uzun ad. */
const dersAdi = ({ sinif, ogretmen }: Ders): string =>
  `${sinif.ad} · ${ogretmen.kod} ${ogretmen.brans}`;
const uzunAd = ({ sinif, ogretmen, yer }: Ders): string =>
  `${sinif.ad} · ${ogretmen.ad}${yer ? ` (${yerAdi(yer)})` : ""}`;

function engelSozu(neden: Engel): string {
  switch (neden.tur) {
    case "sigmaz":
      return "2 saatlik ders güne sığmıyor";
    case "kapali":
      return `${neden.ogretmen.ad}, ${yerAdi(neden.yer)}te kapalı`;
    case "mesgul":
      return `${neden.ogretmen.ad} ${yerAdi(neden.yer)}te ${neden.sinif.ad} sınıfında`;
    case "gunluk":
      return `${neden.ders.sinif.ad} sınıfı ${gunAdi(neden.gun)} günü ${neden.ders.ogretmen.brans} dersinden en çok ${neden.sinir} saat görmeli, burada ${neden.olan} saat olur`;
  }
}

const retSozu = ({ neden, gecemeyen }: Ret): string =>
  gecemeyen
    ? `Takas olmaz, ${uzunAd(gecemeyen)} eski yerine geçemiyor: ${engelSozu(neden)}`
    : engelSozu(neden);

/** Klavyeyle gezerken: gün ve saat gözün adında zaten okunur, yalnız neden söylenir. */
function kisaNeden({ neden, gecemeyen }: Ret): string {
  const takilan = gecemeyen ? `${gecemeyen.ogretmen.ad} eski yere geçemez, ` : "";
  switch (neden.tur) {
    case "sigmaz":
      return "Konamaz: iki saat sığmıyor.";
    case "kapali":
      return `Konamaz: ${takilan}${neden.ogretmen.ad} o gün kapalı.`;
    case "mesgul":
      return `Konamaz: ${takilan}${neden.ogretmen.ad} o saatte ${neden.sinif.ad} sınıfında.`;
    case "gunluk":
      return `Konamaz: ${takilan}o gün zaten ${neden.sinir} saat ${neden.ders.ogretmen.brans} var.`;
  }
}

const uygulama = {
  ad: "ASDers Çizelge",
  sekmeler: ["Program", "Bugün", "Öğretmenler", "Sınıflar", "Yazdır ve gönder", "Okul"],
  bekliyor: (saat: number): string => `${saat} saat bekliyor`,
  geriAl: "Geri al",
  diz: "Programı diz",
  bitti: "Hepsi yerleşti",
  tamam: "Tamam",
  vazgec: "Vazgeç",
  kapat: "Kapat",
  once: "Dersleri yerleştirmek için Programı diz düğmesine basın.",
  sonuc: (saat: number): string => `Bütün ${saat} saat yerleşti.`,
  ipucu: {
    fare: "Yerleşmiş dersi taşımak için seçin ya da sürükleyin · Klavye: T ile alın",
    dokunma: "Yerleşmiş dersi taşımak için dokunun",
    klavye: "Yerleşmiş dersi taşımak için seçin ya da sürükleyin · Klavye: T ile alın",
  } satisfies Record<Kip, string>,
  alindi(ders: Ders, kip: Kip): string {
    const saat = ders.yer
      ? ` (${gunAdi(ders.yer.gun)} ${ders.yer.saat + 1}–${ders.yer.saat + 2}. saat)`
      : "";
    const nasil: Record<Kip, string> = {
      fare: "Koymak istediğiniz yeşil kutuyu seçin.",
      dokunma: "Koymak istediğiniz yeşil kutuya dokunun.",
      klavye: "Enter bırakır · Esc vazgeçer",
    };
    return `${dersAdi(ders)}${saat} alındı. ${nasil[kip]}`;
  },
  birakilabilir: "Buraya bırakılabilir.",
  satirDisi: (sinif: string): string => `Bu ders yalnız ${sinif} satırına bırakılır.`,
  ret: retSozu,
  retBildirimi: (neden: string, kip: Kip): string =>
    `Bırakılamadı, ders hâlâ elinizde: ${neden.replace(/\.$/, "")}. ${
      kip === "dokunma"
        ? "Başka saat seçin ya da Vazgeç’e dokunun."
        : "Başka saat seçin ya da Esc’ye basın."
    }`,
  takasOlacak: (ders: Ders, obur: Ders): string =>
    `${uzunAd(ders)} ile ${uzunAd(obur)} yer değiştirecek`,
  takasSor: "Yer değiştirmek için aynı kutuya yeniden dokunun.",
  takasOldu: (ders: Ders, obur: Ders): string =>
    `${uzunAd(ders)} ile ${uzunAd(obur)} yer değiştirdi.`,
  yerlesti: (ders: Ders): string => `${dersAdi(ders)} yerleşti.`,
  geriAlindi: (ders?: Ders): string => `Geri alındı: ${ders ? dersAdi(ders) : "Programı diz"}`,
  gunSecici: "Izgarada görünen günler",
  onceki: { gun: "Önceki gün", yarim: "Önceki günler" },
  sonraki: { gun: "Sonraki gün", yarim: "Sonraki günler" },
  aralik: (ilk: number, son: number): string =>
    ilk === son ? (gunlerKisa[ilk] ?? "") : `${gunlerKisa[ilk]}–${gunlerKisa[son]}`,
  sinif: "Sınıf",
  /** Havuz kartı: "HK Mezun Sayısal A 0/6". */
  havuzAdi: "Bekleyen dersler",
};

const site = {
  davet: "Burada deneyin, hesap gerekmez.",
  kisaltmaVar: "Kısaltmalar aşağıda.",
  notlariGoster: "Kısaltmalar ve notlar",
  orneginAdi: "Deneme örneği",
  bastan: "Baştan başla",
  yonerge: {
    duruk: "Dizilmiş hafta: üç sınıf, altı gün, 90 ders saati; üç kurala da uyuyor.",
    once: "“Programı diz”e basın: üç sınıfın haftası birlikte dizilir.",
    dizili: "Bir dersi başka saate götürün. Dolu saati seçerseniz iki ders yer değiştirir.",
    tutuyor:
      "Yeşil noktalı saat boş, “!” olan saatteki dersle yer değişir. Vazgeçmek için aynı derse yeniden basın.",
  },
  kurallarBaslik: "Uyulan üç kural",
  /** `tur`, kuralın ürettiği engelin adıdır: ret olunca ilgili satır vurgulanır. */
  kurallar: [
    { tur: "kapali", kim: "AU", metin: "Ayşe Uçar salı gelmiyor." },
    { tur: "kapali", kim: "MÜ", metin: "Murat Ünal cumartesi ve pazar gelmiyor." },
    { tur: "gunluk", kim: "", metin: "Bir sınıf aynı dersten günde en çok 2 saat görür." },
  ],
  hepZaman: "Bir öğretmen aynı saatte iki sınıfa konmaz; bu kural hep geçerlidir.",
  kisaltmalar: `Kısaltmalar: ${Object.entries(kisaltmalar)
    .map(([ad, kisa]) => `${kisa} ${ad}`)
    .join(", ")}.`,
  not: "Uygulamanın Program ekranından bir bölüm; yazı ayarı “Çok büyük”. Menüler, durum göstergesi, sabitleme ve öbür sekmeler burada yok. Adlar uydurmadır.",
};

/** Gözün erişilebilir adı; dersin konabileceği yerde sonuna ne olacağı eklenir. */
function gozAdi(yer: Yer, ders?: Ders, isaret?: string): string {
  const ad = ders ? `${ders.ogretmen.ad}, ${ders.ogretmen.brans}` : "Boş";
  const ek = isaret === "olur" ? ", konabilir" : isaret === "takas" ? ", yer değiştirir" : "";
  return `${ad}, ${yerAdi(yer)}${ek}`;
}

const okuyucu = {
  gozAdi,
  dersAdi: ({ ogretmen }: Ders): string => `${ogretmen.ad}, ${ogretmen.brans}`,
  tablo: (ilk: number, son: number): string =>
    `Üç sınıfın haftalık programı; ${gunAdi(ilk)}–${gunAdi(son)} gösteriliyor`,
  klavye:
    "Oklarla gezin, Page Up ve Page Down günü değiştirir. T ile dersi alın, Enter ile bırakın, Esc ile vazgeçin, Ctrl+Z ile geri alın.",
  dizildi: (saat: number): string =>
    `Bütün ${saat} saat yerleşti. Öğretmenin PDF önizlemesi de doldu.`,
  bosaldi: "Hafta boşaltıldı, dersler bekliyor.",
  alindi: (ders: Ders, uygun: number): string =>
    uygun === 0
      ? `${ders.ogretmen.ad} dersi alındı. Bu dersin gidebileceği boş saat yok.`
      : `${ders.ogretmen.ad} dersi alındı, haftada ${uygun} yer uygun.`,
  konamaz: kisaNeden,
  satirDisi: "Bu ders bu satıra konmaz.",
  vazgecildi: "Taşımadan vazgeçildi.",
  guncellendi: "Öğretmenin PDF önizlemesi de güncellendi.",
  sayfa: (ilk: number, son: number): string =>
    ilk === son ? `${gunAdi(ilk)} gösteriliyor.` : `${gunAdi(ilk)}–${gunAdi(son)} gösteriliyor.`,
};

/** Görünmeyen günlerdeki ders sayısı: hafta sayfalandığı için gün seçicinin yanında durur. */
const gizliSayaci = (adlar: string, adet: number): string => `${adlar}: ${adet}\u00a0ders`;

export const demoTr = {
  gunler,
  gunlerKisa,
  yerAdi,
  kisaltma: (brans: string): string => kisaltmalar[brans] ?? brans,
  gizliSayaci,
  oburGunler: (adet: number): string => `Öbür ${adet} gün`,
  uygulama,
  site,
  okuyucu,
  /** Örneğin yanındaki telefon: uygulamanın telefon için hazırladığı PDF'in düzeni (eşitleme değil). */
  telefon: {
    baslik: "Öğretmene göndereceğiniz PDF",
    goster: "PDF önizlemesini göster",
    cerceveAdi: "PDF önizlemesi",
    ad: "Hasan Kaya (HK) · Haftalık ders programı",
    altSatirlar: ["Türkçe", "Örnek Kurs", "Basım: 23.12.2026 09:00"],
    bos: "Bu programda dersiniz yok.",
    saatler: (bas: number): string => saatler[bas] ?? "",
    soz: "ASDers Çizelge PDF’yi hazırlar; WhatsApp ya da e-postayla siz gönderirsiniz. Öğretmen uygulama kurmaz; gönderdiğiniz PDF’yi telefonunda okur.",
  },
};
