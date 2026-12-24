// Ortak ölçüler. Üst bilgininki: yükseklik, görünen en küçük yazı ve sayfanın yana taşması.
import type { Page } from "@playwright/test";

export interface Olcu {
  ustBilgi: number;
  enKucukYazi: number;
  tasma: number;
}

export function olc(page: Page): Promise<Olcu> {
  return page.evaluate(() => {
    const ust = document.querySelector("body > header") as HTMLElement;
    const yazilar = [...ust.querySelectorAll<HTMLElement>("*")]
      .filter((o) => o.getClientRects().length > 0 && o.getBoundingClientRect().width > 1)
      .filter((o) =>
        [...o.childNodes].some((c) => c.nodeType === 3 && (c.textContent ?? "").trim() !== ""),
      )
      .map((o) => Number.parseFloat(getComputedStyle(o).fontSize));
    return {
      ustBilgi: Math.round(ust.getBoundingClientRect().height),
      enKucukYazi: Math.min(...yazilar),
      tasma: document.documentElement.scrollWidth - window.innerWidth,
    };
  });
}

/** Sayfadaki bütün kapalı kutuları açar ve açılma geçişinin bitmesini bekler. */
export async function kutulariAc(page: Page): Promise<void> {
  await page.evaluate(async () => {
    for (const d of document.querySelectorAll("main details")) d.setAttribute("open", "");
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    await Promise.allSettled(document.getAnimations().map((a) => a.finished));
  });
}
