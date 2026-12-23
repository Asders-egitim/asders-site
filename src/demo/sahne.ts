// DOM kenarının ortak durumu: ögeleri bulur, gözleri yerleriyle eşler.
import type { Kip } from "../i18n/tr/cizelge/demo";
import { type Gecmis, gecmisKur } from "./cekirdek/gecmis";
import type { Durum, Yer } from "./cekirdek/tipler";
import type { HaftaIzleyici } from "./telefon";

/** Izgaranın bir gözü: iki saatlik yer ya da günün tek kalan son saati. */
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
  /** İşaretçiyle sürükleme sürüyor. */
  surukleniyor: boolean;
  /** Dizmenin sonucu çubukta duruyor ("Tamam" denene ya da hafta değişene dek). */
  sonucta: boolean;
  /** Izgarada görünen ilk gün ve kaç gün göründüğü (yarım haftada 3, "Gün"de 1). */
  ilkGun: number;
  gunAdedi: number;
  /** Okurun son kullandığı yol. */
  kip: Kip;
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
  | "cubuk-metni"
  | "aralik"
  | "dugme"
  | "durum"
  | "geri"
  | "gizli-sayi"
  | "havuz-basi"
  | "hayalet"
  | "izgaralar"
  | "onceki"
  | "sonraki"
  | "tamam"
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
  // Satır satır: sınıfın bütün haftası art arda durur (iki tablo olsa da).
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
    surukleniyor: false,
    sonucta: false,
    ilkGun: 0,
    gunAdedi: 3,
    kip: window.matchMedia("(pointer: coarse)").matches ? "dokunma" : "fare",
  };
}

export const dizildiMi = (sahne: Sahne): boolean =>
  sahne.gecmis.simdi.dersler.some((d) => d.yer !== null);

export const gozBul = (sahne: Sahne, sinif: string, yer: Yer): Goz | undefined =>
  sahne.gozler.find((g) => g.sinif === sinif && g.yer.gun === yer.gun && g.yer.saat === yer.saat);

export function ogeninGozu(sahne: Sahne, hedef: EventTarget | null): Goz | undefined {
  const oge = (hedef as Element | null)?.closest?.("td[data-saat]");
  return oge ? sahne.gozler.find((g) => g.oge === oge) : undefined;
}
