// Canlı önizlemenin çerçevesinin içindeki sözler: ASDers Çizelge'nin Program ekranında yazdığı gibidir (ADR 0009).
// Beklenen kalıplar e2e/cizelge/gercek.json'dadır, demo.test.ts karşılaştırır.
import type { Birakma } from "../../../demo/cekirdek/birak";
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
const zil = (ilk: number, son: number): string =>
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

/** En çok üç saat adıyla: "Çar 3, Per 5, Per 6…". */
const saatListesi = (yerler: readonly Yer[]): string =>
  `${yerler
    .slice(0, 3)
    .map(({ gun, saat }) => `${gunlerKisa[gun] ?? ""} ${saat + 1}`)
    .join(", ")}${yerler.length > 3 ? "…" : ""}`;

const takasOlacak = (ders: Ders, obur: Ders): string =>
  `${saatliAd(ders)} ile ${saatliAd(obur)} yer değiştirecek`;

const KLAVYE_YOLU = "← → saat · Ctrl+← → uygun saat · ↑ ↓ gün · Enter bırakır · Esc vazgeçer";

export const uygulama = {
  programAdi: "2026-2027 kış dönemi",
  geriAl: "Geri al",
  sekmeler: ["Program", "Bugün", "Öğretmenler", "Sınıflar", "Yazdır ve gönder", "Okul"],
  sinif: "Sınıf",
  diz: "Programı diz",
  diziliyor: "Diziliyor…",
  hazir: "Program hazır",
  bastanDizildi: "Hafta baştan dizildi.",
  vazgec: "Vazgeç",
  /** Klavyeyle alınca. */
  alindi: (ders: Ders): string =>
    `${kodluAd(ders)}${ders.yer ? ` (${dersYeri(ders.yer)})` : ""} alındı. ${KLAVYE_YOLU}`,
  /** Uygulama saatleri sayar ve sarı işaretleri baş harfle açıklar; sahne yalnız ne yapılacağını söyler ve saati renginden
   * başka noktasıyla da tarif eder (ADR 0009; WCAG 1.3.3). */
  yesil: (kip: Kip): string => `Yeşil, noktalı saate ${kip === "dokunma" ? "dokunun" : "basın"}`,
  otekiGunler: (yerler: readonly Yer[]): string => `Uygun: ${saatListesi(yerler)}`,
  yerYok: bosSozu,
  /** Görünen günlerde yer değiştirecek ders varsa. */
  takasEki: "⇄ işaretli dersle yer değişir.",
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
};
