// DOM kenarının ortak durumu: ögeleri bulur, gözleri yerleriyle eşler.
import type { Kip } from "../i18n/tr/cizelge/demo";
import type { Yayin } from "./ayna-cizim";
import { type Gecmis, gecmisKur } from "./cekirdek/gecmis";
import type { Durum, Yer } from "./cekirdek/tipler";
import { ILK_OGRETMEN } from "./cekirdek/veri";

/** Izgaranın bir gözü: bir ders saati. İki saatlik ders ilk saatinin gözündedir, ikincisininkini örter. */
export interface Goz {
  readonly oge: HTMLElement;
  readonly sinif: string;
  readonly yer: Yer;
}

export interface Sahne {
  readonly kok: HTMLElement;
  /** Öndeki cihazın ekranı: tek etkileşimli yüzey. */
  readonly ekran: HTMLElement;
  readonly gozler: readonly Goz[];
  /** Her değişikliği küçük görünüşlere ve öğretmenin haftasına yazar. */
  readonly yayinla: (yayin: Yayin) => void;
  gecmis: Gecmis;
  /** Elde tutulan ders ve üstünde durulan göz. */
  tutulan: string | null;
  hedef: Goz | null;
  /** Yer değiştirme sorusuna "Yer değiştir" denince yapılacak iş; soru kapalıyken null. */
  evetse: (() => void) | null;
  /** İşaretçiyle sürükleme sürüyor. */
  surukleniyor: boolean;
  /** Eldeki ders sürüklenip konamadı: yeni saatine basılması bekleniyor. */
  suruklendi: boolean;
  /** Dersler yerine oturuyor ("Programı diz"den sonraki bir saniye). */
  diziliyor: boolean;
  /** Izgarada görünen ilk gün ve kaç gün göründüğü (telefonda 1, öbürlerinde 3). */
  ilkGun: number;
  gunAdedi: number;
  /** Son dokunulan dersin günü ve öğretmeni: öbür cihazlar onları gösterir. */
  gun: number;
  ogretmen: string;
  /** Okurun son kullandığı yol. */
  kip: Kip;
  /** Şeritte geçici duran sözün süre sayacı. */
  sozSayaci: number;
}

/** Sahnedeki ögelerin veri nitelikleri ("data-…"). */
export type Parca =
  | "aralik"
  | "cubuk"
  | "cubuk-metni"
  | "diz"
  | "durum"
  | "geri"
  | "hayalet"
  | "izgaralar"
  | "onceki"
  | "sonraki"
  | "soru"
  | "soru-evet"
  | "soru-hayir"
  | "soru-metni"
  | "vazgec";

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

export function sahneKur(kok: HTMLElement, durum: Durum, yayinla: (yayin: Yayin) => void): Sahne {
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
    yayinla,
    gecmis: gecmisKur(durum),
    tutulan: null,
    hedef: null,
    evetse: null,
    surukleniyor: false,
    suruklendi: false,
    diziliyor: false,
    ilkGun: 0,
    gunAdedi: 3,
    gun: 0,
    ogretmen: ILK_OGRETMEN,
    kip: window.matchMedia("(pointer: coarse)").matches ? "dokunma" : "fare",
    sozSayaci: 0,
  };
}

export const gunGorunur = ({ ilkGun, gunAdedi }: Sahne, gun: number): boolean =>
  gun >= ilkGun && gun < ilkGun + gunAdedi;

/** İki saatlik dersin ikinci saati: gözü dersin kutusunun altında kalır. */
export const ortulu = ({ oge }: Goz): boolean => oge.hasAttribute("data-ortulu");

export const gozBul = (sahne: Sahne, sinif: string, yer: Yer): Goz | undefined =>
  sahne.gozler.find((g) => g.sinif === sinif && g.yer.gun === yer.gun && g.yer.saat === yer.saat);

/** Izgaranın tek Tab durağı bu göz olur. */
export function durakYap(sahne: Sahne, goz: Goz | undefined): void {
  for (const g of goz ? sahne.gozler : []) {
    g.oge.tabIndex = g === goz ? 0 : -1;
  }
}

export function ogeninGozu(sahne: Sahne, hedef: EventTarget | null): Goz | undefined {
  const oge = (hedef as Element | null)?.closest?.("td[data-saat]");
  return oge ? sahne.gozler.find((g) => g.oge === oge) : undefined;
}
