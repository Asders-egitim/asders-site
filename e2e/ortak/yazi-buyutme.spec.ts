// Yalnız yazı büyütme (WCAG 1.4.4, 1.4.10), %150 ve %200, iki yoldan: tarayıcının yazı boyu ayarı ve sayfanın kök yazı
// boyu (`html { font-size }`: metin büyüten eklentiler ve stiller). Sayfa yana kaymaz, hiçbir yazı kutusundan taşmaz ya
// da kesilmez. Kaynak: düzenin eşikleri kap sorgusudur (styles/genel.css).
import { expect, type Page, test } from "@playwright/test";
import { YABANCI_URUN } from "../diller";

test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (yol) => yol.abort());
});

const SAYFALAR = ["/tr/", "/tr/cizelge/", "/tr/iletisim/"];
/** En uzun sözler: Almanca; ürün kapalıyken bir kez ölçülür. */
const YABANCI = ["/en/", "/de/", "/de/cizelge/", "/de/kontakt/", "/de/impressum/"];
const URUN = ["ozellikler/", "yardim/", "lisans/", "indir/"].map((y) => `/tr/cizelge/${y}`);

/** Yazısı, onu kesen (ya da kutu gibi çizilen) en yakın atasından taşan ögeler. Kendi içinde kayan kap ve
 * şeridin sırası gelmemiş (`inert`) slaytı sayılmaz. */
const kesilenler = (page: Page) =>
  page.evaluate(() => {
    const KUTU = "button, .as-dugme, .as-kagit";
    /** Bu kap yazıyı kesiyor ya da yazı ondan taşıyor mu. */
    const tasar = (kap: Element, yazi: DOMRect): boolean => {
      const { overflowX, overflowY } = getComputedStyle(kap);
      const kutu = kap.getBoundingClientRect();
      const yanda = yazi.right > kutu.right + 2 || yazi.left < kutu.left - 2;
      const altta = overflowY !== "visible" && yazi.bottom > kutu.bottom + 4;
      return (overflowX !== "visible" || kap.matches(KUTU)) && (yanda || altta);
    };
    const sinir = (oge: Element, yazi: DOMRect): Element | undefined => {
      for (let k: Element | null = oge; k && k !== document.body; k = k.parentElement) {
        if (/auto|scroll/.test(getComputedStyle(k).overflowX)) return undefined;
        if (tasar(k, yazi)) return k;
      }
      return undefined;
    };
    return [...document.querySelectorAll("header *, main *, footer *")]
      .filter((e) => e.checkVisibility({ visibilityProperty: true }))
      .filter((e) => !e.closest(".as-gorunmez, .as-tema__uzun, [data-devam], dialog, [inert]"))
      .flatMap((e) =>
        [...e.childNodes]
          .filter((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim())
          .flatMap((n) => {
            const alan = document.createRange();
            alan.selectNodeContents(n);
            const kap = sinir(e, alan.getBoundingClientRect());
            return kap ? [`${n.textContent?.trim().slice(0, 30)} (${kap.className})`] : [];
          }),
      );
  });

async function olc(page: Page, ad: string): Promise<void> {
  expect(await kesilenler(page), ad).toEqual([]);
  const tasma = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(tasma, ad).toBeLessThanOrEqual(0);
}

for (const [width, height] of [
  [1366, 768],
  [390, 844],
  [360, 740],
  [320, 640],
] as const) {
  for (const px of [24, 32]) {
    for (const yol of ["tarayıcının ayarı", "kök yazı boyu"] as const) {
      test(`${width}, %${(px / 16) * 100}, ${yol}: yana taşma ve kesilen yazı yok`, async ({
        page,
      }) => {
        test.setTimeout(90_000);
        await page.setViewportSize({ width, height });
        if (yol === "tarayıcının ayarı") {
          const oturum = await page.context().newCDPSession(page);
          await oturum.send("Page.enable");
          await oturum.send("Page.setFontSizes", { fontSizes: { standard: px, fixed: px } });
        }
        const sayfalar =
          test.info().project.name === "acik"
            ? [...SAYFALAR, ...URUN, ...YABANCI_URUN]
            : [...SAYFALAR, ...YABANCI];
        for (const adres of sayfalar) {
          await page.goto(adres);
          if (yol === "kök yazı boyu") {
            await page.evaluate((b) => {
              document.documentElement.style.setProperty("font-size", `${b}px`);
            }, px);
          }
          await page.evaluate(() => document.fonts.ready);
          await olc(page, adres);
        }
        // Şeridin öbür ürünlerinde de.
        await page.goto("/tr/");
        if (yol === "kök yazı boyu") {
          await page.evaluate((b) => {
            document.documentElement.style.setProperty("font-size", `${b}px`);
          }, px);
        }
        for (const sira of [1, 2]) {
          await page.locator(`[data-serit-git="${sira}"]`).click();
          await expect(page.locator(".slayt").nth(sira)).not.toHaveAttribute("inert");
          await page.waitForTimeout(700);
          await olc(page, `${sira}. ürün`);
        }
      });
    }
  }
}
