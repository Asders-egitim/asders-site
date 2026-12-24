// Büyütme penceresinin bu sitedeki iki eki (paketin betiği açar ve kapatır): pencere geniş ekranda da
// sığdırılmış açılır ("Büyüt" ikinci adımdır) ve bağlantının dışındaki küçük görsele basmak da açar. Pencere o an
// görünen temanın görüntüsünü açar.

/** Değişmeyen nitelik yeniden yazılmaz: açık temada açılışta hiçbir şeye dokunulmaz. */
function yazAdres(oge: Element | null, ad: "href" | "src", adres: string): void {
  if (oge && oge.getAttribute(ad) !== adres) oge.setAttribute(ad, adres);
}

/** Koyu hâli olan sahnede "Büyüt"ün bağlantısı ve penceredeki görsel temayla değişir; betik yoksa açık tema. */
function temayiIzle(): void {
  const kok = document.documentElement;
  const yaz = (): void => {
    for (const kutu of document.querySelectorAll<HTMLElement>("[data-buyuk-koyu]")) {
      const { buyukAcik, buyukKoyu } = kutu.dataset;
      const adres = (kok.dataset.tema === "koyu" ? buyukKoyu : buyukAcik) ?? "";
      yazAdres(kutu.querySelector("[data-buyut] > a"), "href", adres);
      yazAdres(kutu.querySelector("[data-buyut] dialog img"), "src", adres);
    }
  };
  yaz();
  new MutationObserver(yaz).observe(kok, { attributeFilter: ["data-tema"] });
}

export function pencereyiKur(): void {
  temayiIzle();
  for (const resim of document.querySelectorAll<HTMLElement>(".ekran__resim")) {
    const bag = resim.parentElement?.querySelector<HTMLAnchorElement>("[data-buyut] > a");
    if (!bag) continue;
    resim.dataset.acilir = "";
    resim.addEventListener("click", () => bag.click());
  }
  // Belge düzeyinde dinlenir: paketin bağlantıdaki dinleyicisi (pencereyi açan) önce koşar.
  document.addEventListener("click", (olay) => {
    const bag = (olay.target as Element | null)?.closest("[data-buyut] > a");
    const pencere = bag?.parentElement?.querySelector("dialog");
    if (!pencere?.open || pencere.hasAttribute("data-sigdir")) return;
    pencere.querySelector<HTMLButtonElement>(".as-pencere__boy")?.click();
  });
}
