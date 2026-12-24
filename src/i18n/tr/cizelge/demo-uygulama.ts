// Canlı önizlemenin çerçevesinin içindeki sözler: ASDers Çizelge'nin Program ekranında yazdığı gibidir (ADR 0009).
// Beklenen kalıplar e2e/cizelge/gercek.json'dadır, demo.test.ts karşılaştırır.
import type { Birakma } from "../../../demo/cekirdek/birak";
import type { Adim } from "../../../demo/cekirdek/gecmis";
import type { Ders, Engel, Yer } from "../../../demo/cekirdek/tipler";
import type { BosNeden } from "../../../demo/cekirdek/uygun";

/** Okurun derse dokunma yolu: yönergeler buna göre yazılır. */
export type Kip = "fare" | "dokunma" | "klavye";

export type Ret = Extract<Birakma, { tur: "engel" }>;

export const gunler = ["Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
export const gunlerKisa = ["Sal", "Çar", "Per", "Cum", "Cmt", "Pzr"];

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
export const zil = (ilk: number, son: number): string =>
  `${ziller[ilk]?.[0] ?? ""}–${ziller[son]?.[1] ?? ""}`;

export const gunAdi = (gun: number): string => gunler[gun] ?? "";
export const yerAdi = ({ gun, saat }: Yer): string => `${gunAdi(gun)} ${saat + 1}. saat`;
/** İki saatlik dersin yeri: "Salı 1–2. saat". */
export const dersYeri = ({ gun, saat }: Yer): string =>
  `${gunAdi(gun)} ${saat + 1}–${saat + 2}. saat`;

/** Tek ders anılırken öğretmenin kısa adı yazar: "Mezun Sayısal A · HK Türkçe". */
const kodluAd = ({ sinif, ogretmen }: Ders): string =>
  `${sinif.ad} · ${ogretmen.kod} ${ogretmen.brans}`;
/** İki ders birden anılırken öğretmenin adı ve saati: "Mezun Sayısal A · Hasan Kaya (Salı 3. saat)". */
const saatliAd = ({ sinif, ogretmen, yer }: Ders): string =>
  `${sinif.ad} · ${ogretmen.ad}${yer ? ` (${yerAdi(yer)})` : ""}`;

function engelSozu(neden: Engel): string {
  switch (neden.tur) {
    case "ara":
      return `2 saatlik ders ${gunAdi(neden.gun)} uzun teneffüsü bölüyor (4. saatten sonra)`;
    case "sabit":
      return `${neden.ders.sinif.ad} sınıfının ${yerAdi(neden.yer)}indeki ders sabitlenmiş`;
    case "kapali":
      return `${neden.ogretmen.ad}, ${yerAdi(neden.yer)}te kapalı`;
    case "mesgul":
      return `${neden.ogretmen.ad} ${yerAdi(neden.yer)}te ${neden.sinif.ad} sınıfında`;
    case "gunluk":
      return `${neden.ders.sinif.ad} sınıfı ${gunAdi(neden.gun)} günü ${neden.ders.ogretmen.brans} dersinden en çok ${neden.sinir} saat görmeli, burada ${neden.olan} saat olur`;
  }
}

/** Boş görünen saatler neden almıyor. */
function bosSozu({ ogretmen }: Ders, neden: BosNeden | null): string {
  switch (neden) {
    case null:
      return "Bu dersin gidebileceği boş saat yok";
    case "derste":
      return `${ogretmen.ad} boş görünen saatlerde başka sınıfta`;
    case "gelmiyor":
      return `${ogretmen.ad} boş görünen saatlerde gelmiyor`;
    case "sigmaz":
      return "2 saatlik ders güne sığmıyor";
    default:
      return engelSozu(neden);
  }
}

/** Satırdaki sarı işaretler ne demek: "HK, ⇄: yer değişir, sorar". */
const isaretEki = (harfler: readonly string[]): string =>
  harfler.length > 0 ? ` · ${harfler.slice(0, 2).join(", ")}: yer değişir, sorar` : "";

/** En çok üç saat adıyla: "Çar 3, Per 5, Per 6…". */
const saatListesi = (yerler: readonly Yer[]): string =>
  `${yerler
    .slice(0, 3)
    .map(({ gun, saat }) => `${gunlerKisa[gun] ?? ""} ${saat + 1}`)
    .join(", ")}${yerler.length > 3 ? "…" : ""}`;

const sabitAdimi = (saat: number, sabit: boolean): string =>
  sabit ? `${saat} saat sabitlendi` : `${saat} saatin sabitlemesi kaldırıldı`;

/** Geri alınca ne olduğu. */
function geriAlindi(adim: Adim): string {
  if (adim.tur === "dizildi") {
    return `${adim.saat} saat haftadan çıktı`;
  }
  const [ilk, ikinci] = adim.dersler;
  if (adim.tur === "tasindi") {
    return ilk && !ikinci ? `${kodluAd(ilk)} eski yerine döndü` : "Dersler eski yerine döndü";
  }
  return sabitAdimi(adim.dersler.length * 2, adim.tur === "cozuldu");
}

function ileriAlindi(adim: Adim): string {
  if (adim.tur === "dizildi") {
    return `İleri alındı: ${adim.saat} saat dizildi`;
  }
  const [ilk, ikinci] = adim.dersler;
  if (adim.tur === "tasindi") {
    return `İleri alındı: ${ilk && !ikinci ? `${kodluAd(ilk)} taşındı` : "dersler yer değiştirdi"}`;
  }
  return `İleri alındı: ${sabitAdimi(adim.dersler.length * 2, adim.tur === "sabitlendi")}`;
}

const takasOlacak = (ders: Ders, obur: Ders): string =>
  `${saatliAd(ders)} ile ${saatliAd(obur)} yer değiştirecek`;

const KLAVYE_YOLU = "← → saat · Ctrl+← → uygun saat · ↑ ↓ gün · Enter bırakır · Esc vazgeçer";

export const uygulama = {
  dosya: "Dosya",
  programAdi: "2026-2027 kış dönemi",
  geriAl: "Geri al",
  ileriAl: "İleri al",
  ayarlar: "Ayarlar ve yardım",
  sekmeler: ["Program", "Bugün", "Öğretmenler", "Sınıflar", "Yazdır ve gönder", "Okul"],
  ogretmen: "Öğretmen",
  sinif: "Sınıf",
  diz: "Programı diz",
  bastanDiz: "Baştan diz…",
  kurallar: "Kurallar",
  dahaFazla: "Daha fazla",
  dizilmedi: (saat: number): string => `${saat} ders saati dizilmedi`,
  hazir: "Program hazır",
  /** Ders eldeyken şeritteki düğmeler. */
  yerineSabitle: "Yerine sabitle",
  sabitlemeyiKaldir: "Sabitlemeyi kaldır",
  haftadanCikar: "Haftadan çıkar",
  dersiDuzenle: "Dersi düzenle",
  vazgec: "Vazgeç",
  kapat: "Kapat",
  /** Klavyeyle alınca. */
  alindi: (ders: Ders): string =>
    `${kodluAd(ders)}${ders.yer ? ` (${dersYeri(ders.yer)})` : ""} alındı. ${KLAVYE_YOLU}`,
  yesil: (kip: Kip, yerler: readonly Yer[]): string =>
    `Yeşil saate ${kip === "dokunma" ? "dokunun" : "basın"}: ${saatListesi(yerler)}`,
  otekiGunler: (yerler: readonly Yer[]): string => `Uygun: ${saatListesi(yerler)}`,
  yerYok: bosSozu,
  isaretEki,
  sabitlenmis: (ders: Ders): string => `${kodluAd(ders)} sabitlenmiş, yerinden oynamaz.`,
  /** Tıklayarak ve klavyeyle taşırken cevabın başında hangi saat olduğu yazar. */
  yerdeki: (yer: Yer, soz: string): string => `${dersYeri(yer)}: ${soz}`,
  birakilabilir: "Buraya bırakılabilir.",
  satirDisi: (sinif: string): string => `Bu ders yalnız ${sinif} satırına bırakılır.`,
  ret: ({ neden, gecemeyen }: Ret): string =>
    gecemeyen
      ? `Takas olmaz, ${saatliAd(gecemeyen)} eski yerine geçemiyor: ${engelSozu(neden)}`
      : engelSozu(neden),
  /** Dar çubukta: "Takas olmaz: {sebep}". */
  kisaRet: ({ neden, gecemeyen }: Ret): string =>
    `${gecemeyen ? "Takas olmaz: " : ""}${engelSozu(neden)}`,
  /** Yalnız ekran okuyucuya: şeritte nedenin kendisi yazar. */
  retBildirimi: (neden: string): string => `Bırakılamadı, ders hâlâ elinizde: ${neden}.`,
  takasOlacak,
  soru: {
    baslik: "Dersler yer değiştirsin mi?",
    evet: "Yer değiştir",
  },
  takasOldu: (ders: Ders, obur: Ders): string =>
    `${takasOlacak(ders, obur).replace(/ecek$/, "di")}, yerlerinde sabitlendi.`,
  dizildi: (ders: Ders): string =>
    `${kodluAd(ders)} dizildi ve sabitlendi${ders.yer ? `: ${dersYeri(ders.yer)}` : ""}.`,
  dersSabitlendi: "Ders sabitlendi.",
  sabitlemeKalkti: "Sabitleme kaldırıldı.",
  geriAlindi,
  ileriAlindi,
  vazgecildi: "Taşımadan vazgeçildi.",
  gunSecici: "Haftada görünen günler",
  onceki: { gun: "Önceki gün", yarim: "Önceki günler" },
  sonraki: { gun: "Sonraki gün", yarim: "Sonraki günler" },
  aralik: (ilk: number, son: number): string =>
    ilk === son ? (gunlerKisa[ilk] ?? "") : `${gunlerKisa[ilk]}–${gunlerKisa[son]}`,
  /** Satır başına sığmayan ad ortasından kısalır, ayırt eden son harf kalır: "Mezun Say A" (son ikisi bölünmez). */
  kisaSinif: (ad: string): string => ad.replace("Sayısal ", "Say\u00a0"),
  derslik: (ad: string): string => `${ad} dersliği`,
  /** Sütun genişse ders sırasının altında dersin başladığı saat: "10:00". */
  zilBasi: (saat: number): string => ziller[saat]?.[0] ?? "",
  zil: (saat: number): string => zil(saat, saat),
  dizilmeyenler: (saat: number): string => `Dizilmeyen dersler: ${saat} saat`,
  dizilmeyenAdi: "Dizilmeyen dersler",
};
