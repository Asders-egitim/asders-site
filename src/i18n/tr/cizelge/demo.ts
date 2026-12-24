// Canlı dizmenin bütün sözleri. Sunucu (Demo.astro, Telefon.astro) ve tarayıcı (src/demo/) aynı tabloyu
// okur. `uygulama` altındaki sözler ASDers Çizelge'nin ekranında yazdığı gibidir, değiştirilmez; `site`
// altındakiler çerçevenin dışında sitenin kendi sesidir; `eklenen` çerçevenin içinde uygulamada olmayan birkaç
// sözdür (ADR 0009); `okuyucu` yalnız ekran okuyucuya gider.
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

/** Ders 45, teneffüs 10 dakika; 4. dersten sonra 50 dakika ara. */
const ziller: readonly (readonly [bas: string, son: string])[] = [
  ["10:00", "10:45"],
  ["10:55", "11:40"],
  ["11:50", "12:35"],
  ["12:45", "13:30"],
  ["14:20", "15:05"],
  ["15:15", "16:00"],
  ["16:10", "16:55"],
];
/** İlk saatin başından son saatin sonuna: "10:00–11:40". */
const zil = (ilk: number, son: number): string =>
  `${ziller[ilk]?.[0] ?? ""}–${ziller[son]?.[1] ?? ""}`;

const gunAdi = (gun: number): string => gunler[gun] ?? "";
const yerAdi = ({ gun, saat }: Yer): string => `${gunAdi(gun)} ${saat + 1}. saat`;
/** İki saatlik dersin yeri: "Salı 1–2. saat". */
const dersYeri = ({ gun, saat }: Yer): string => `${gunAdi(gun)} ${saat + 1}–${saat + 2}. saat`;

/** Uygulamadaki iki ad: kartın adı ve yer değiştirme sözündeki uzun ad. */
const dersAdi = ({ sinif, ogretmen }: Ders): string =>
  `${sinif.ad} · ${ogretmen.kod} ${ogretmen.brans}`;
const uzunAd = ({ sinif, ogretmen, yer }: Ders): string =>
  `${sinif.ad} · ${ogretmen.ad}${yer ? ` (${yerAdi(yer)})` : ""}`;

function engelSozu(neden: Engel): string {
  switch (neden.tur) {
    case "ara":
      return `2 saatlik ders ${gunAdi(neden.gun)} uzun teneffüsü bölüyor (4. saatten sonra)`;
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
    case "ara":
      return "Konamaz: iki saatlik ders uzun teneffüsü bölüyor.";
    case "kapali":
      return `Konamaz: ${takilan}${neden.ogretmen.ad} o gün kapalı.`;
    case "mesgul":
      return `Konamaz: ${takilan}${neden.ogretmen.ad} o saatte ${neden.sinif.ad} sınıfında.`;
    case "gunluk":
      return `Konamaz: ${takilan}o gün zaten ${neden.sinir} saat ${neden.ders.ogretmen.brans} var.`;
  }
}

/** Satır başında uzun sınıf adının ilk ve son sözcüğü durur: "Mezun Sayısal A" → "Mezun A". */
function satirBasi(ad: string): string {
  const sozcukler = ad.split(" ");
  return sozcukler.length > 2 ? `${sozcukler[0]} ${sozcukler.at(-1)}` : ad;
}

const YOLLAR: Record<Kip, string> = {
  fare: "Koymak istediğiniz noktalı kutuyu seçin.",
  dokunma: "Koymak istediğiniz noktalı kutuya dokunun.",
  klavye: "← → saat · Ctrl+← → uygun saat · ↑ ↓ gün · Enter bırakır · Esc vazgeçer",
};

const uygulama = {
  ad: "ASDers Çizelge",
  sekmeler: [
    { simge: "program", ad: "Program" },
    { simge: "bugun", ad: "Bugün" },
    { simge: "ogretmenler", ad: "Öğretmenler" },
    { simge: "siniflar", ad: "Sınıflar" },
    { simge: "yazdir", ad: "Yazdır ve gönder" },
    { simge: "okul", ad: "Okul" },
  ] as const,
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
  alindi: (ders: Ders): string =>
    `${dersAdi(ders)}${ders.yer ? ` (${dersYeri(ders.yer)})` : ""} alındı.`,
  nereye: (kip: Kip): string => YOLLAR[kip],
  yerYok: "Bu dersin gidebileceği boş saat yok.",
  /** Tıklayarak ve klavyeyle taşırken cevabın başında hangi saat olduğu yazar. */
  yerdeki: (yer: Yer, soz: string): string => `${dersYeri(yer)}: ${soz}`,
  birakilabilir: "Buraya bırakılabilir.",
  satirDisi: (sinif: string): string => `Bu ders yalnız ${sinif} satırına bırakılır.`,
  ret: retSozu,
  /** Dar çubukta: "Takas olmaz: {sebep}". */
  kisaRet: ({ neden, gecemeyen }: Ret): string =>
    `${gecemeyen ? "Takas olmaz: " : ""}${engelSozu(neden)}`,
  /** Sürükleyip konamayan yere bırakınca ders yerine döner. */
  tasinmadi: (neden: string): string => `Taşınmadı: ${neden}.`,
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
  yerlesti: (ders: Ders): string =>
    `${dersAdi(ders)} yerleşti${ders.yer ? `: ${dersYeri(ders.yer)}` : ""}.`,
  vazgecildi: "Taşımadan vazgeçildi.",
  gunSecici: "Izgarada görünen günler",
  onceki: { gun: "Önceki gün", yarim: "Önceki günler" },
  sonraki: { gun: "Sonraki gün", yarim: "Sonraki günler" },
  aralik: (ilk: number, son: number): string =>
    ilk === son ? (gunlerKisa[ilk] ?? "") : `${gunlerKisa[ilk]}–${gunlerKisa[son]}`,
  sinif: "Sınıf",
  satirBasi,
  /** Saat başlığının altında dersin başladığı saat: "10". */
  zilSaati: (saat: number): string => ziller[saat]?.[0].split(":")[0] ?? "",
  zil: (saat: number): string => zil(saat, saat),
  /** Havuz kartı: "HK Mezun Sayısal A 0/6". */
  havuzAdi: "Bekleyen dersler",
};

/** Uygulamada olmayan, çerçevenin içinde duran sözler: konacak yer görünmeyen gündeyse yolu gösterir. */
const eklenen = {
  noktaYok(
    tekGun: boolean,
    { baskaGunde, takas }: { baskaGunde: boolean; takas: boolean },
  ): string {
    const bas = tekGun ? "Bu günde noktalı kutu yok." : "Bu günlerde noktalı kutu yok.";
    if (!baskaGunde) {
      return takas ? "Boş uygun saat yok; “!” olan dersle yer değiştirin." : uygulama.yerYok;
    }
    return takas
      ? `${bas} Öbür günlere geçin ya da “!” olan dersle yer değiştirin.`
      : `${bas} Öbür günlere geçin.`;
  },
  noktaliKutu: "Noktalı kutu:",
  /** Süs sekmelere basana. */
  sekme: "Bu önizlemede yalnız Program ekranı açık.",
  /** Görünmeyen günlerdeki noktalı kutular: "Cum 3 · Cmt 2". */
  gunler: (adetler: readonly { readonly gun: number; readonly adet: number }[]): string =>
    adetler.map(({ gun, adet }) => `${gunlerKisa[gun] ?? ""}\u00a0${adet}`).join(" · "),
};

const site = {
  davet: "Burada deneyin: hesap gerekmez, bir şey bozulmaz, hiçbir şey kaydedilmez.",
  /** Dar ekranda açık durur: önizleme telefon uygulaması sanılmasın. */
  nerede: "Bilgisayardaki Program ekranından bir bölüm; Çizelge bilgisayar ekranı için yapıldı.",
  kisaltmaVar: "Kısaltmalar aşağıda.",
  notlariGoster: "Kısaltmalar ve notlar",
  notlariGizle: "Kısaltmaları ve notları gizle",
  orneginAdi: "Deneme örneği",
  bastan: "Baştan başla",
  yonerge: {
    duruk: "Dizilmiş hafta: üç sınıf, altı gün, 90 ders saati; üç kurala da uyuyor.",
    once: "“Programı diz”e basın: üç sınıfın haftası birlikte dizilir.",
    dizili: "Taşımak için önce derse, sonra yeni saatine basın; dersi sürükleyebilirsiniz de.",
    tutuyor: "Şimdi yeni saatine basın. Vazgeçmek için aynı derse yeniden basın.",
    klavye: "Klavyeyle: oklar gezer, T dersi alır, Enter bırakır, Esc vazgeçer, Ctrl+Z geri alır.",
  },
  isaretlerBaslik: "Taşırken işaretler",
  /** Izgaranın işaretleri ne demek; `im`, küçük örneğin görünüşüdür. */
  isaretler: [
    { im: "kaynak", metin: "Elinizdeki ders" },
    { im: "olur", metin: "Boş, konabilir" },
    { im: "takas", metin: "İki ders yer değiştirir" },
    { im: "engel", metin: "Konamaz; basınca nedeni yazar" },
  ],
  kurallarBaslik: "Uyulan üç kural",
  /** `tur`, kuralın ürettiği engelin adıdır: ret olunca ilgili satır vurgulanır. */
  kurallar: [
    { tur: "kapali", kim: "AU", metin: "Ayşe Uçar salı gelmiyor." },
    { tur: "kapali", kim: "MÜ", metin: "Murat Ünal cumartesi ve pazar gelmiyor." },
    { tur: "gunluk", kim: "", metin: "Bir sınıf aynı dersten günde en çok 2 saat görür." },
  ],
  hepZaman: "Bir öğretmen aynı saatte iki sınıfa konmaz; bu kural hep geçerlidir.",
  kisaltmalar: `Kartta üstte öğretmenin soyadı, altta dersin kısaltması yazar. Kısaltmalar: ${Object.entries(
    kisaltmalar,
  )
    .map(([ad, kisa]) => `${kisa} ${ad}`)
    .join(", ")}.`,
  notlar: [
    "Bu, uygulamanın Program ekranının sadeleştirilmiş kopyası; yazı ayarı “Çok büyük”. Uygulama daha küçük yazıyla açılır, boyunu siz seçersiniz.",
    "Öbür sekmeler burada çalışmaz. Üstteki menüler, durum göstergesi, Öğretmen görünümü, Kurallar ve bekleyen derslere geri koyma yok.",
    "Uygulamada taşıdığınız ders yerinde sabitlenir, burada sabitlenmez. Uygulama aynı derslerden başka bir hafta dizebilir. Adlar örnektir.",
  ],
};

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
  dersAdi: ({ ogretmen }: Ders): string => `${ogretmen.ad}, ${ogretmen.brans}`,
  tablo: (ilk: number, son: number): string =>
    `Üç sınıfın haftalık programı; ${gunAdi(ilk)}${ilk === son ? "" : `–${gunAdi(son)}`} gösteriliyor`,
  klavye:
    "Oklarla gezin, Page Up ve Page Down günü değiştirir. T ile dersi alın, Enter ile bırakın, Esc ile vazgeçin, Ctrl+Z ile geri alın. Ders elinizdeyken yukarı ve aşağı ok günü, Ctrl ile yan oklar uygun saati değiştirir.",
  dizildi: (saat: number): string =>
    `Bütün ${saat} saat yerleşti. Hasan Kaya’nın PDF önizlemesi de doldu.`,
  bosaldi: "Hafta boşaltıldı, dersler bekliyor.",
  alindi: (ders: Ders, uygun: number): string =>
    uygun === 0
      ? `${ders.ogretmen.ad} dersi alındı. Bu dersin gidebileceği boş saat yok.`
      : `${ders.ogretmen.ad} dersi alındı, haftada ${uygun} yer uygun.`,
  konamaz: kisaNeden,
  yerlesti: (ders: Ders): string =>
    `${okunanDers(ders)}: yerleşti${ders.yer ? `, ${dersYeri(ders.yer)}` : ""}.`,
  yerDegisti: (ders: Ders, obur: Ders): string =>
    `${okunanDers(ders)} ile ${okunanDers(obur)} yer değiştirdi.`,
  geriAlindi: (ders?: Ders): string => `Geri alındı: ${ders ? okunanDers(ders) : "Programı diz"}.`,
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
    altSatirlar: ["Türkçe", "Örnek Kurs", "Basım: 23.12.2026 09:00"],
    bos: "Programı dizince Hasan Kaya’nın dersleri burada görünür.",
    saatler: (bas: number): string => zil(bas, bas + 1),
    derslik: (ad: string): string => `·\u00a0${ad}\u00a0dersliği`,
    soz: "Izgaradaki “Kaya” kartlarının öğretmeni Hasan Kaya’nın haftası. ASDers Çizelge PDF’yi hazırlar; WhatsApp ya da e-postayla siz gönderirsiniz. Öğretmen uygulama kurmaz; gönderdiğiniz PDF’yi telefonunda okur.",
  },
};
