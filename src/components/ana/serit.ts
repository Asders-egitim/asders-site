// Ürün şeridinin betiği (UrunSeridi.astro, ADR 0020). Süreyi CSS tutar: etkin adın altındaki çizgi dolar, dolunca sıradaki
// ürüne geçilir. Fare ya da klavye odağı şeritteyken, ürün adları ekranda değilken ve "durdur"a basılınca çizgi durur.
// Azaltılmış harekette çizgi hiç dolmaz (styles/serit.css), şerit kendiliğinden kaymaz.
import EmblaCarousel, { type EmblaCarouselType } from "embla-carousel";

const hepsi = (kap: HTMLElement, secici: string) => [
  ...kap.querySelectorAll<HTMLButtonElement>(secici),
];

/** Kaymanın bekleme nedenleri; hiçbiri yoksa çizgi dolar. */
function bekletici(serit: HTMLElement) {
  const nedenler = new Set<string>();
  return (neden: string, var_: boolean) => {
    if (var_) nedenler.add(neden);
    else nedenler.delete(neden);
    serit.toggleAttribute("data-kayar", nedenler.size === 0);
  };
}

function durdurDugmesi(serit: HTMLElement, beklet: (neden: string, var_: boolean) => void) {
  const dugme = serit.querySelector<HTMLButtonElement>("[data-serit-dur]");
  let durdu = false;
  const yaz = (yeni: boolean) => {
    durdu = yeni;
    beklet("dugme", durdu);
    serit.toggleAttribute("data-durdu", durdu);
    dugme?.setAttribute("aria-label", dugme.dataset[durdu ? "baslat" : "durdur"] ?? "");
  };
  dugme?.addEventListener("click", () => yaz(!durdu));
  return { durdur: () => yaz(true) };
}

function bekletenler(serit: HTMLElement, beklet: (neden: string, var_: boolean) => void): void {
  serit.addEventListener("pointerenter", (e) => beklet("fare", e.pointerType === "mouse"));
  serit.addEventListener("pointerleave", () => beklet("fare", false));
  // Tıklamanın bıraktığı odak saymaz: fare gidince şerit yine kayar.
  serit.addEventListener("focusin", (e) =>
    beklet("odak", (e.target as HTMLElement).matches(":focus-visible")),
  );
  serit.addEventListener("focusout", () => beklet("odak", false));
  beklet("uzak", true);
  // Adlar görünmüyorsa kaymaz: aşağıda uygulamaya bakanın önünden ürün gitmez.
  const adlar = serit.querySelector("[data-serit-dugmeler]");
  if (!adlar) return;
  new IntersectionObserver(([g]) => beklet("uzak", (g?.intersectionRatio ?? 0) < 0.9), {
    threshold: [0, 0.9, 1],
  }).observe(adlar);
}

/** Görünmeyen slaytlara klavye ve okuyucu girmez; etkin ad işaretlenir. */
function isaretle(embla: EmblaCarouselType, adlar: readonly HTMLButtonElement[]): void {
  const secili = embla.selectedScrollSnap();
  for (const [i, slayt] of embla.slideNodes().entries()) slayt.inert = i !== secili;
  for (const [i, ad] of adlar.entries()) ad.setAttribute("aria-current", String(i === secili));
}

/** Adresteki ürün (`#urun-tahta`) öne gelir ve şerit durur; üst satırdaki liste buraya bağlanır. */
function adrestekiUrun(serit: HTMLElement, git: (sira: number) => void): void {
  const bak = () => {
    const ad = location.hash.slice(1);
    const yer = [...serit.querySelectorAll<HTMLElement>("[data-serit-yer]")].find(
      (y) => y.id === ad,
    );
    if (yer) git(Number(yer.dataset.seritYer));
  };
  window.addEventListener("hashchange", bak);
  bak();
}

export function seridiKur(serit: HTMLElement): void {
  const pencere = serit.querySelector<HTMLElement>("[data-serit-pencere]");
  if (!pencere) return;
  serit.dataset.hazir = "";
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const embla = EmblaCarousel(pencere, {
    loop: true,
    duration: 32,
    // Tahtaya farenin çizdiği çizgi slaytı sürüklemez.
    watchDrag: (_, e) =>
      !(e.target as HTMLElement).closest("[data-cizilir]") || e.type !== "mousedown",
  });
  const adlar = hepsi(serit, "[data-serit-git]");
  const beklet = bekletici(serit);
  const { durdur } = durdurDugmesi(serit, beklet);

  for (const ad of adlar) {
    ad.addEventListener("click", () => embla.scrollTo(Number(ad.dataset.seritGit), azHareket));
    ad.addEventListener("animationend", () => embla.scrollNext());
  }
  for (const ok of hepsi(serit, "[data-serit-ok]")) {
    ok.addEventListener("click", () =>
      Number(ok.dataset.seritOk) > 0 ? embla.scrollNext(azHareket) : embla.scrollPrev(azHareket),
    );
  }
  embla.on("select", () => isaretle(embla, adlar));
  isaretle(embla, adlar);
  bekletenler(serit, beklet);

  adrestekiUrun(serit, (sira) => {
    embla.scrollTo(sira, azHareket);
    durdur();
  });

  // Ziyaretçi uygulamayı kullandıysa ya da parmağıyla kaydırdıysa şerit bir daha kendiliğinden kaymaz.
  serit.addEventListener("cihaz:kullanildi", durdur);
  pencere.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") durdur();
  });
  const ust = serit.querySelector<HTMLElement>("[data-serit-dugmeler]");
  if (ust) ust.hidden = false;
}
