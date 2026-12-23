// Ekranla ilgili işler: dizme başlarken ızgarayı görünüme almak ve ızgaranın üstü ekrandan çıkınca
// durum satırının tek satırlık kopyasını üstte göstermek.
import type { Sahne } from "./sahne";

/** Ekranın kenarında bırakılan boşluk (CSS pikseli). */
const PAY = 8;
/** Izgaradan bundan azı görünüyorsa üstte satır gösterilmez. */
const EN_AZ_IZGARA = 128;

const sayfaUstu = (oge: Element): number => oge.getBoundingClientRect().top + window.scrollY;
const sayfaAlti = (oge: Element): number => oge.getBoundingClientRect().bottom + window.scrollY;

/**
 * Gerektiği kadar kaydırır: durum kutusu (ve sığıyorsa üstündeki kurallar) ekrandan çıkmadan ızgaranın
 * tamamı, o da sığıyorsa altındaki çağrı görünür. Hareketi azaltta anında.
 */
export function gorunumeAl({ kok, serit, izgara }: Sahne): void {
  const kurallar = kok.querySelector(".demo-kurallar") ?? serit;
  const cagrilar = [...kok.querySelectorAll<HTMLElement>(".demo-sonra .as-dugme")];
  const cagri = cagrilar.find((c) => c.offsetParent !== null) ?? izgara;
  const yuva = serit.parentElement ?? serit;
  const enCok = sayfaUstu(yuva) - PAY;
  const kuralli = Math.min(enCok, sayfaUstu(kurallar) - PAY);
  const altinaGore = (oge: Element) => sayfaAlti(oge) + PAY - window.innerHeight;
  const cagriya = altinaGore(cagri);
  const istenen = cagriya <= kuralli ? cagriya : altinaGore(izgara);
  const hedef = Math.round(Math.min(Math.max(window.scrollY, istenen), enCok));
  if (hedef !== Math.round(window.scrollY)) {
    const azalt = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: hedef, behavior: azalt ? "instant" : "smooth" });
  }
}

/** Üstte yapışık duran satırın ve gün adlarının alt kenarı (ekran koordinatı). */
export function ustSinir({ izgara, yapiskan }: Sahne): number {
  const basliklar = izgara.querySelector("thead th")?.getBoundingClientRect();
  const satir = yapiskan.getBoundingClientRect();
  const gorunur = getComputedStyle(yapiskan).visibility === "visible" && satir.height > 0;
  const tasan = izgara.getBoundingClientRect().top < 0;
  return Math.max(gorunur ? satir.bottom : 0, tasan ? (basliklar?.bottom ?? 0) : 0);
}

/**
 * Ret anında neden ve ✕ görünsün, odak yerinde kalsın. İleti kutusunun yalnız başı kesikse sayfa o kadar
 * geri gelir. Kutu tümüyle çıktıysa nedeni üstte yapışan satır söyler; o satırın örttüğü göz altından
 * çıkarılır.
 */
export function rettiGoster(sahne: Sahne, goz: HTMLElement): void {
  const izgara = sahne.izgara.getBoundingClientRect();
  let fark = goz.getBoundingClientRect().top - ustSinir(sahne) - PAY;
  if (izgara.top >= 0) {
    fark = sahne.serit.getBoundingClientRect().top - PAY;
  } else if (izgara.bottom <= EN_AZ_IZGARA) {
    fark = izgara.bottom - EN_AZ_IZGARA - PAY;
  }
  if (fark < 0) {
    window.scrollBy({ top: fark, behavior: "instant" });
  }
}

/** `data-yapis`: ızgaranın üstü ekrandan çıktı ama ızgara hâlâ görünüyor (gösterimi CSS belirler). */
export function yapiskaniBagla({ kok, izgara }: Sahne): void {
  const bak = () => {
    const r = izgara.getBoundingClientRect();
    kok.toggleAttribute("data-yapis", r.top < 0 && r.bottom > EN_AZ_IZGARA);
  };
  window.addEventListener("scroll", bak, { passive: true });
  window.addEventListener("resize", bak);
  bak();
}
