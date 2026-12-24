// DOM kenarının ortak durumu: ögeleri bulur, gözleri yerleriyle eşler.
import type { Kip } from "../i18n/tr/cizelge/demo";
import { type Gecmis, gecmisKur } from "./cekirdek/gecmis";
import type { Durum, Yer } from "./cekirdek/tipler";
import type { HaftaIzleyici } from "./telefon";

/** Izgaranın bir gözü: bir ders saati. İki saatlik ders ilk saatinin gözündedir, ikincisininkini örter. */
export interface Goz {
  readonly oge: HTMLElement;
  readonly sinif: string;
  readonly yer: Yer;
}

export interface Sahne {
  readonly kok: HTMLElement;
  /** Uygulama ekranının kökü (çerçevenin içi). */
  readonly ekran: HTMLElement;
  readonly gozler: readonly Goz[];
  /** Görünen hafta değiştikçe haber alır (telefon önizlemesi). */
  readonly izle: HaftaIzleyici;
  gecmis: Gecmis;
  /** Elde tutulan ders ve üstünde durulan göz. */
  tutulan: string | null;
  hedef: Goz | null;
  /** Dokunmada yer değiştirmesi sorulan göz: ikinci dokunuş değiştirir. */
  soruldu: Goz | null;
  /** Dersin alındığı andaki ilk görünen gün: vazgeçince oraya dönülür. */
  tutulanGun: number;
  /** İşaretçiyle sürükleme sürüyor. */
  surukleniyor: boolean;
  /** Dizmenin sonucu çubukta duruyor ("Tamam" denene ya da hafta değişene dek). */
  sonucta: boolean;
  /** Izgarada görünen ilk gün ve kaç gün göründüğü (haftada 6, yarım haftada 3, "Gün"de 1). */
  ilkGun: number;
  gunAdedi: number;
  /** Okurun son kullandığı yol. */
  kip: Kip;
  /** Bildirimin ve reddin süre sayaçları. */
  bildirimSayaci: number;
  retSayaci: number;
}

/** Sahnedeki ögelerin veri nitelikleri ("data-…"). */
export type Parca =
  | "bastan"
  | "bekleyen"
  | "bildirim"
  | "bildirim-geri"
  | "bildirim-kapat"
  | "bildirim-metni"
  | "bitti"
  | "cubuk"
  | "cubuk-geri"
  | "cubuk-metni"
  | "aralik"
  | "dugme"
  | "durum"
  | "geri"
  | "havuz"
  | "havuz-basi"
  | "hayalet"
  | "izgaralar"
  | "onceki"
  | "sekmeler"
  | "sonraki"
  | "tamam"
  | "uygun"
  | "uygun-gunler"
  | "vazgec"
  | "yonerge";

export function parca({ kok }: { readonly kok: HTMLElement }, ad: Parca): HTMLElement {
  const bulunan = kok.querySelector<HTMLElement>(`[data-${ad}]`);
  if (!bulunan) {
    throw new Error(`örnek ögesi yok: ${ad}`);
  }
  return bulunan;
}

/** Aynı söz yeniden yazılmaz: ekran okuyucu bir daha okurdu. */
export function yaz(oge: Element, metin: string): void {
  if (oge.textContent !== metin) {
    oge.textContent = metin;
  }
}

function gozOku(oge: HTMLElement): Goz {
  const { sinif = "", gun, saat } = oge.dataset;
  return { oge, sinif, yer: { gun: Number(gun), saat: Number(saat) } };
}

export function sahneKur(kok: HTMLElement, durum: Durum, izle: HaftaIzleyici): Sahne {
  const ekran = kok.querySelector<HTMLElement>(".cz");
  if (!ekran) {
    throw new Error("örneğin ekranı yok");
  }
  // Satır satır: sınıfın bütün haftası art arda durur.
  const gozler = [...ekran.querySelectorAll<HTMLElement>("td[data-saat]")].map(gozOku);
  const sira = (g: Goz): number =>
    durum.siniflar.findIndex((s) => s.id === g.sinif) * 100 + g.yer.gun * 10 + g.yer.saat;
  return {
    kok,
    ekran,
    gozler: gozler.sort((a, b) => sira(a) - sira(b)),
    izle,
    gecmis: gecmisKur(durum),
    tutulan: null,
    hedef: null,
    soruldu: null,
    tutulanGun: 0,
    surukleniyor: false,
    sonucta: false,
    ilkGun: 0,
    gunAdedi: 3,
    kip: window.matchMedia("(pointer: coarse)").matches ? "dokunma" : "fare",
    bildirimSayaci: 0,
    retSayaci: 0,
  };
}

export const dizildiMi = (sahne: Sahne): boolean =>
  sahne.gecmis.simdi.dersler.some((d) => d.yer !== null);

export const gunGorunur = ({ ilkGun, gunAdedi }: Sahne, gun: number): boolean =>
  gun >= ilkGun && gun < ilkGun + gunAdedi;

/** İki saatlik dersin ikinci saati: gözü dersin kutusunun altında kalır. */
export const ortulu = ({ oge }: Goz): boolean => oge.hasAttribute("data-ortulu");

/** Çerçeve telefondaki kadar dar mı: uzun söz sığmaz, uygulamanın kısa sözü yazılır (piksel). */
const DAR = 416;
export const darMi = ({ ekran }: Sahne): boolean => ekran.clientWidth < DAR;

export const gozBul = (sahne: Sahne, sinif: string, yer: Yer): Goz | undefined =>
  sahne.gozler.find((g) => g.sinif === sinif && g.yer.gun === yer.gun && g.yer.saat === yer.saat);

export function ogeninGozu(sahne: Sahne, hedef: EventTarget | null): Goz | undefined {
  const oge = (hedef as Element | null)?.closest?.("td[data-saat]");
  return oge ? sahne.gozler.find((g) => g.oge === oge) : undefined;
}
