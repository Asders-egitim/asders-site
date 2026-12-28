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

/** 44 px'ten küçük dokunma hedefleri. `cumleIciHaric`: yanında yazı olan `<p>` içindeki bağlantı sayılmaz (WCAG 2.5.5 ayrığı). */
export const kucukHedefler = (page: Page, cumleIciHaric = false) =>
  page.locator("a:not(.as-atla), button, input:not([type=hidden]), textarea").evaluateAll(
    (o, haric) =>
      o
        .filter((e) => {
          if (!haric) return true;
          const p = e.matches("a") && e.parentElement?.matches("p") ? e.parentElement : null;
          return !p || ![...p.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim());
        })
        .map((e) => ({ ad: e.textContent?.trim() || e.id, k: e.getBoundingClientRect() }))
        .filter(({ k }) => k.width > 0 && (k.height < 43.5 || k.width < 43.5))
        .map(({ ad, k }) => `${ad} ${Math.round(k.width)}x${Math.round(k.height)}`),
    cumleIciHaric,
  );

/** Ortasından bölünen sözcükler; tire ve eğik çizgiden bölünmek olağandır, boşluksuz uzun adres, dosya yolu ve dosya özeti de öyle. */
export const bolunenSozcukler = (page: Page) =>
  page.evaluate(() => {
    const sonuc: string[] = [];
    const gezgin = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let d = gezgin.nextNode(); d; d = gezgin.nextNode()) {
      if (d.parentElement?.closest("script, style, .as-gorunmez, .kucuk")) continue;
      const yazi = (d.textContent ?? "").replace(/\S*[/\\]\S*|[0-9a-f]{64}/g, (y) =>
        y.length > 25 ? " ".repeat(y.length) : y,
      );
      for (const m of yazi.matchAll(/[\p{L}\p{N}’]+/gu)) {
        const alan = document.createRange();
        alan.setStart(d, m.index);
        alan.setEnd(d, m.index + m[0].length);
        const satirlar = new Set(
          [...alan.getClientRects()].filter((k) => k.width > 0.5).map((k) => Math.round(k.top / 4)),
        );
        if (satirlar.size > 1) sonuc.push(m[0]);
      }
    }
    return sonuc;
  });
