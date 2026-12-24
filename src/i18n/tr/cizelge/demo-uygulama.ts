// Canlı önizlemenin çerçevesinin içindeki sözler: ASDers Çizelge'nin Program ekranında yazdığı gibidir (ADR 0009).
// Beklenen kalıplar e2e/cizelge/gercek.json'dadır, demo.test.ts karşılaştırır.
import type { Ders, Engel, Yer } from "../../../demo/cekirdek/tipler";
import type { BosNeden } from "../../../demo/cekirdek/uygun";
import {
  gunAraligi,
  type Kip,
  type Ret,
  saatListesi,
  saatliAdlar,
  zil,
  zilBasi,
} from "../../demo-ortak";

export const gunler = ["Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
export const gunlerKisa = ["Sal", "Çar", "Per", "Cum", "Cmt", "Pzr"];

export const gunAdi = (gun: number): string => gunler[gun] ?? "";
export const yerAdi = ({ gun, saat }: Yer): string => `${gunAdi(gun)} ${saat + 1}. saat`;
/** İki saatlik dersin yeri: "Salı 1–2. saat". */
export const dersYeri = ({ gun, saat }: Yer): string =>
  `${gunAdi(gun)} ${saat + 1}–${saat + 2}. saat`;

/** Tek ders anılırken öğretmenin kısa adı yazar: "Mezun Sayısal A · HK Türkçe". */
const kodluAd = ({ sinif, ogretmen }: Ders): string =>
  `${sinif.ad} · ${ogretmen.kod} ${ogretmen.brans}`;
const saatliAd = saatliAdlar(yerAdi);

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
  otekiGunler: (yerler: readonly Yer[]): string => `Uygun: ${saatListesi(gunlerKisa, yerler)}`,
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
  aralik: (ilk: number, son: number): string => gunAraligi(gunlerKisa, ilk, son),
  /** Satır başına sığmayan ad ortasından kısalır, ayırt eden son harf kalır: "Mezun Say A" (son ikisi bölünmez). */
  kisaSinif: (ad: string): string => ad.replace("Sayısal ", "Say\u00a0"),
  derslik: (ad: string): string => `${ad} dersliği`,
  /** Sütun genişse ders sırasının altında dersin başladığı saat: "10:00". */
  zilBasi,
  zil,
};
