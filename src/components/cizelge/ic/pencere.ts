// Büyütme penceresinin bu sitedeki iki eki (paketin betiği açar ve kapatır): pencere geniş ekranda da
// sığdırılmış açılır ("Büyüt" ikinci adımdır) ve bağlantının dışındaki küçük görsele basmak da açar.
export function pencereyiKur(): void {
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
