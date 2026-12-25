// Linux aynı yazıyı %3-4 geniş dizer. Ürün sayfalarının tek satırlık yazıları (menü, kırıntı, adım adları, kapanış,
// düğmeler, telefonda konu satırları) %5 geniş yazıyla da aynı satır sayısında kalır, hiçbir şey taşmaz. Yazı ya da ölçü
// değişince LINUX_PAYI yerelde 0,045em (%9) ile de denenmeli.
import { expect, type Page, test } from "@playwright/test";
import { urunSayfalari } from "../diller";

/** Harf arasına 0,025em eklenir. Büyük başlıkların kendi aralığı -0,025em'dir (styles/yuz.css): eklenince 0 olur;
 * Çizelge sayfasınınki -0,04em'dir. Ortalanmış bölüm başlıkları satır artırabilir, ölçülmez. */
const LINUX_PAYI =
  "body * { letter-spacing: 0.025em !important; } body :is(h1, h2) { letter-spacing: 0 !important; } body .urun-ilk h1 { letter-spacing: -0.015em !important; }";
/** Boyu değişmemesi gerekenler. */
const TEK_SATIR = ["body > header", ".kirinti", "main h1", ".kapanis h2", "main a.as-dugme"];

const boylar = (page: Page, seciciler: string[]) =>
  page
    .locator(seciciler.join(", "))
    .evaluateAll((o) =>
      o
        .filter((e) => e.checkVisibility() && !e.closest("dialog"))
        .map(
          (e) =>
            `${e.textContent?.trim().slice(0, 40)}: ${Math.round(e.getBoundingClientRect().height)}`,
        ),
    );

const PENCERELER = [
  [1920, 1080],
  [1366, 768],
  [1280, 720],
  [820, 1180],
  [390, 844],
  [360, 740],
] as const;

for (const [width, height, dil] of PENCERELER.flatMap(([w, h]) =>
  (["tr", "en", "de"] as const).map((d) => [w, h, d] as const),
)) {
  test(`${width} ${dil}: yazı %5 geniş dizilse de satır artmaz, taşma olmaz`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    // 360 px'te uzun konu adı ikinci satıra inebilir; öbür genişliklerde inmez.
    const seciciler = width === 360 ? TEK_SATIR : [...TEK_SATIR, ".konular > details > summary"];
    for (const yol of urunSayfalari(dil)) {
      await page.goto(yol);
      await page.evaluate(() => document.fonts.ready);
      const dar = await boylar(page, seciciler);
      await page.evaluate((css) => {
        const stil = new CSSStyleSheet();
        stil.replaceSync(css);
        document.adoptedStyleSheets.push(stil);
      }, LINUX_PAYI);
      expect(await boylar(page, seciciler), yol).toEqual(dar);
      const { tasma, kesik } = await page.evaluate(() => ({
        tasma: document.documentElement.scrollWidth - innerWidth,
        kesik: [...document.querySelectorAll<HTMLElement>("main .as-dugme, main summary, header a")]
          .filter((e) => e.checkVisibility() && !e.closest("dialog"))
          .filter((e) => {
            const alan = document.createRange();
            alan.selectNodeContents(e.querySelector(".as-gorunmez")?.previousSibling ?? e);
            return alan.getBoundingClientRect().right > e.getBoundingClientRect().right + 1;
          })
          .map((e) => e.textContent),
      }));
      expect(tasma, yol).toBeLessThanOrEqual(0);
      expect(kesik, yol).toEqual([]);
    }
  });
}
