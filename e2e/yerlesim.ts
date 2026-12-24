// Yerleşim testinin ortak gövdesi: sayfa başına bir test, yedi genişlik, açılır kutular önce kapalı sonra açık.
// Ölçü yerlesim-olcu.ts'tedir. Her hâlin sayfa listesi kendi dosyasındadır.
import { expect, type Page, test } from "@playwright/test";
import { SAYFA_BETIGI } from "./yerlesim-olcu";

const GENISLIKLER = [360, 390, 820, 1024, 1366, 1536, 1920];

const kusurlar = (page: Page) =>
  page.evaluate(() =>
    (window as unknown as { yerlesimKusurlari: () => string[] }).yerlesimKusurlari(),
  );

async function hepsi(page: Page, hal: string): Promise<string[]> {
  const bulunan: string[] = [];
  for (const width of GENISLIKLER) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => r(null))));
    bulunan.push(...(await kusurlar(page)).map((k) => `${width}${hal}: ${k}`));
  }
  return bulunan;
}

/** `isaretli`: başka kolun düzelteceği sayfalar; kusurları giderilince listeden çıkar. */
export function yerlesimTestleri(
  yollar: readonly string[],
  isaretli: readonly string[] = [],
): void {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  for (const yol of yollar) {
    test(`yerleşim ${yol}: başlık binmez ve bölünmez, üstü altından geniş, kutular çakışmaz, satır en çok 80 harf`, async ({
      page,
    }) => {
      test.fixme(isaretli.includes(yol), "başka kol düzeltiyor (tur 6)");
      await page.route("https://challenges.cloudflare.com/**", (y) => y.abort());
      await page.addInitScript({ content: SAYFA_BETIGI });
      await page.goto(yol);
      await page.evaluate(() => document.fonts.ready);
      const kapali = await hepsi(page, "");
      await page.locator("main details").evaluateAll((d) => {
        for (const e of d) e.setAttribute("open", "");
      });
      expect([...kapali, ...(await hepsi(page, " açık"))]).toEqual([]);
    });
  }
}
