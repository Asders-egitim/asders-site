// "Nelere dikkat ediyoruz" örneklerinin betiği (Ilkeler.astro): dolan hafta, nedenini yazan saatler, taşınıp geri alınan ders.
// Düğmeler betikle görünür; hareketler styles/ilkeler.css'tedir ve azaltılmış harekette yoktur.

/** Canlandırmayı baştan başlatır: öznitelik kalkar, yerleşim okunur, yeniden yazılır. */
function yeniden(oge: HTMLElement, ad: string, deger: string): void {
  delete oge.dataset[ad];
  void oge.offsetWidth;
  oge.dataset[ad] = deger;
}

function haftayiKur(ornek: HTMLElement): void {
  const diz = ornek.querySelector<HTMLButtonElement>("[data-diz]");
  if (!diz) return;
  diz.hidden = false;
  ornek.dataset.dizilir = "bos";
  diz.addEventListener("click", () => {
    yeniden(ornek, "dizilir", "dolu");
    diz.textContent = diz.dataset.sonra ?? "";
  });
}

function nedenleriKur(ornek: HTMLElement): void {
  const sonuc = ornek.querySelector<HTMLElement>(".ilke__sonuc");
  const yerler = [...ornek.querySelectorAll<HTMLButtonElement>("[data-sonuc]")];
  for (const yer of yerler) {
    yer.addEventListener("click", () => {
      for (const y of yerler) y.setAttribute("aria-pressed", String(y === yer));
      if (!sonuc) return;
      sonuc.textContent = yer.dataset.sonuc ?? "";
      yeniden(sonuc, "olur", yer.dataset.olur ?? "");
    });
  }
}

/** Ders dört gözden birine sürüklenir; düğme sürüklemeden de taşır ve her zaman son adımı geri alır. */
function geriAlmayiKur(ornek: HTMLElement): void {
  const dugme = ornek.querySelector<HTMLButtonElement>("[data-tasi]");
  const ders = ornek.querySelector<HTMLElement>(".ilke__gun b");
  const gozler = [...ornek.querySelectorAll<HTMLElement>(".ilke__gun i")];
  if (!dugme || !ders) return;
  let goz = 0;
  const koy = (yeni: number) => {
    goz = yeni;
    ders.dataset.goz = String(goz);
    dugme.textContent = (goz === 0 ? dugme.dataset.tasi : dugme.dataset.al) ?? "";
  };
  const altindaki = (e: PointerEvent) =>
    gozler.findIndex((g) => {
      const k = g.getBoundingClientRect();
      return (
        e.clientX >= k.left && e.clientX < k.right && e.clientY >= k.top && e.clientY < k.bottom
      );
    });
  const birak = () => {
    delete ornek.dataset.surukleniyor;
    ders.style.removeProperty("translate");
    for (const g of gozler) delete g.dataset.ustunde;
  };
  let tutulan: { x: number; y: number } | undefined;

  dugme.hidden = false;
  dugme.addEventListener("click", () => koy(goz === 0 ? gozler.length - 1 : 0));
  ders.addEventListener("pointerdown", (e) => {
    const k = ders.getBoundingClientRect();
    const ilk = gozler[0]?.getBoundingClientRect();
    if (!ilk) return;
    tutulan = { x: e.clientX - k.left + ilk.left, y: e.clientY - k.top + ilk.top };
    ders.setPointerCapture(e.pointerId);
    ornek.dataset.surukleniyor = "";
  });
  ders.addEventListener("pointermove", (e) => {
    if (!tutulan) return;
    ders.style.translate = `${e.clientX - tutulan.x}px ${e.clientY - tutulan.y}px`;
    const hedef = altindaki(e);
    for (const [i, g] of gozler.entries()) g.toggleAttribute("data-ustunde", i === hedef);
  });
  ders.addEventListener("pointerup", (e) => {
    if (!tutulan) return;
    tutulan = undefined;
    const hedef = altindaki(e);
    birak();
    if (hedef >= 0) koy(hedef);
  });
  ders.addEventListener("pointercancel", () => {
    tutulan = undefined;
    birak();
  });
}

export function ilkeleriKur(bolum: HTMLElement): void {
  const kur = (secici: string, is: (ornek: HTMLElement) => void) => {
    const ornek = bolum.querySelector<HTMLElement>(secici);
    if (ornek) is(ornek);
  };
  kur("[data-dizilir]", haftayiKur);
  kur("[data-neden]", nedenleriKur);
  kur("[data-geri]", geriAlmayiKur);
}
