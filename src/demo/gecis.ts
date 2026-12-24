// Ziyaretçinin yaptığı işin görünür geçişi: dizme, kayan ders, öbür cihazlarda bir kez parlayan ders. Tarayıcının
// kendi canlandırmasıdır (Web Animations; CSP satır içi stil istemez). "Hareketi azalt" açıksa hiçbiri oynamaz.
import { ortulu, type Sahne } from "./sahne";

const YAY = "cubic-bezier(0.2, 0, 0, 1)";
/** Dizmede bir saat sütunu ile sonrakinin arası; üç günün sonu yaklaşık bir saniyede dolar. */
const SUTUN_MS = 38;
const SATIR_MS = 60;
const OTURMA_MS = 200;
const KAYMA_MS = 250;
const PARLAMA_MS = 1400;

export const hareketVar = (): boolean =>
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function oturt(oge: HTMLElement, gecikme: number): void {
  oge.animate(
    [
      { opacity: 0, scale: 0.7 },
      { opacity: 1, scale: 1 },
    ],
    { duration: OTURMA_MS, delay: gecikme, easing: YAY, fill: "backwards" },
  );
}

/** Dersler sırayla yerine oturur; dönen süre (ms) sonunda hepsi yerindedir. */
export function dizilis(sahne: Sahne): number {
  const { siniflar } = sahne.gecmis.simdi;
  const gorunen = sahne.gozler.filter((g) => !g.oge.hidden && !ortulu(g));
  // Tek günde yedi sütun vardır: aynı süreye yayılır.
  const adim = SUTUN_MS * (3 / Math.min(sahne.gunAdedi, 3));
  let son = 0;
  for (const { oge, sinif, yer } of gorunen) {
    const kart = oge.querySelector<HTMLElement>(".cz-kart:not([hidden])");
    if (kart) {
      const sutun = (yer.gun - sahne.ilkGun) * 7 + yer.saat;
      const gecikme = sutun * adim + siniflar.findIndex((s) => s.id === sinif) * SATIR_MS;
      oturt(kart, gecikme);
      son = Math.max(son, gecikme + OTURMA_MS);
    }
  }
  for (const ayna of sahne.kok.querySelectorAll("[data-ayna], [data-hafta]")) {
    const dersler = [...ayna.querySelectorAll<HTMLElement>('[data-ders]:not([data-ders=""])')];
    for (const [i, ders] of dersler.entries()) {
      oturt(ders, (i / dersler.length) * son);
    }
  }
  return son;
}

type Yerler = ReadonlyMap<string, DOMRect>;

const kartlar = (sahne: Sahne): [string, HTMLElement][] =>
  sahne.gozler.flatMap(({ oge }) => {
    const kart = oge.querySelector<HTMLElement>(".cz-kart");
    return kart?.dataset.ders && kart.getClientRects().length > 0
      ? [[kart.dataset.ders, kart] as [string, HTMLElement]]
      : [];
  });

/** Kartların şu anki yerleri; hafta değişmeden önce ölçülür. */
export const yerleriOlc = (sahne: Sahne): Yerler =>
  new Map(kartlar(sahne).map(([id, kart]) => [id, kart.getBoundingClientRect()]));

/** Yeri değişen kart eski yerinden yenisine kayar, öbür cihazlarda aynı ders bir kez parlar. */
export function kaydir(sahne: Sahne, eski: Yerler, idler: readonly string[]): void {
  if (!hareketVar()) {
    return;
  }
  for (const [id, kart] of kartlar(sahne).filter(([ders]) => idler.includes(ders))) {
    const once = eski.get(id);
    const simdi = kart.getBoundingClientRect();
    if (once) {
      const translate = `${once.left - simdi.left}px ${once.top - simdi.top}px`;
      kart.animate(
        [
          { translate, zIndex: 2 },
          { translate: "0 0", zIndex: 2 },
        ],
        {
          duration: KAYMA_MS,
          easing: YAY,
        },
      );
    }
  }
  for (const id of idler) {
    for (const oge of sahne.kok.querySelectorAll(
      `:is([data-ayna], [data-hafta]) [data-ders="${id}"]`,
    )) {
      oge.animate(
        [
          { outline: "0.2em solid var(--cz-accent)", outlineOffset: "0.1em" },
          { outline: "0.2em solid var(--cz-accent)", outlineOffset: "0.1em", offset: 0.6 },
          { outline: "0.2em solid transparent", outlineOffset: "0.1em" },
        ],
        { duration: PARLAMA_MS },
      );
    }
  }
}
