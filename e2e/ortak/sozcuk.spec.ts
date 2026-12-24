// Sözcük bütçesi (ADR 0016): ASDers ana sayfasında çerçevelerin dışında en çok 170, ilk ekranda (`[data-ilk-ekran]`: tanıtım
// ve ilk ürün kartı; şeridin düğmeleriyle birlikte) en çok 25 sözcük. Ürün sayfalarının bütçesi ADR 0015'tedir; kapalı kutunun içi
// görünen sayılmaz.
import { expect, type Page, test } from "@playwright/test";
import { adres } from "../../src/lib/adres";

const DILLER = ["tr", "en", "de"] as const;

/** Görünen sözcükler; cihazların içi ve yalnız ekran okuyucuya giden sözler sayılmaz. */
const sozcukler = (page: Page, secici: string) =>
  page.locator(secici).evaluate((kok) => {
    const ayir = new Intl.Segmenter(document.documentElement.lang, { granularity: "word" });
    const gezgin = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT);
    let adet = 0;
    for (let d = gezgin.nextNode(); d; d = gezgin.nextNode()) {
      const oge = d.parentElement;
      if (!oge || oge.closest("[data-cerceve], .as-gorunmez, script, style")) continue;
      if (!oge.checkVisibility({ visibilityProperty: true })) continue;
      adet += [...ayir.segment(d.textContent ?? "")].filter((s) => s.isWordLike).length;
    }
    return adet;
  });

for (const [width, dil] of [1366, 390].flatMap((w) =>
  ["tr", "en", "de"].map((d) => [w, d] as const),
)) {
  test(`${width} ${dil}: ana sayfa bütçede; üst ve alt bilgiyle birlikte de`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`/${dil}/`);
    await expect(page.locator("[data-ilk-ekran]")).toHaveCount(2);
    const ilkEkran = ["[data-ilk-ekran]:has(h1)", "[data-ilk-ekran]:has(.sahne)"];
    let ilk = await sozcukler(page, ".as-serit__secici");
    for (const secici of ilkEkran) ilk += await sozcukler(page, secici);
    const [ana, butun] = [await sozcukler(page, "main"), await sozcukler(page, "body")];
    test.info().annotations.push({ type: "sözcük", description: `${ilk}, ${ana}, ${butun}` });
    expect(ilk).toBeLessThanOrEqual(25);
    expect(ana).toBeLessThanOrEqual(170);
    expect(butun).toBeLessThanOrEqual(170);
  });
}

/** Ürün sayfaları, üç dilde aynı bütçe: [yol, görünen sözcük, 1366 px'te boy, 390 px'te boy]. */
const URUN = [
  ["", 260, 4200, 6000],
  ["ozellikler/", 160, 2900, 5500],
  ["indir/", 150, 1700, 2600],
  ["lisans/", 130, 2400, 3200],
  ["yardim/", 150, 1700, 2300],
  ["yenilikler/", 250, 2000, 3100],
] as const;

test.describe("ürün sayfaları", () => {
  test.beforeEach(() => {
    test.skip(test.info().project.name !== "acik", "kapalı hâlde yok");
  });

  for (const [sayfa, sozcuk, genisBoy, darBoy, dil] of DILLER.flatMap((d) =>
    URUN.map((u) => [...u, d] as const),
  )) {
    const yol = adres(dil, `cizelge/${sayfa}`);
    for (const [width, enCok] of [
      [1366, genisBoy],
      [390, darBoy],
    ] as const) {
      test(`${width} ${yol}: en çok ${sozcuk} görünen sözcük, ${enCok} px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(yol);
        await page.evaluate(() => document.fonts.ready);
        const adet = await sozcukler(page, "main");
        const boy = await page.evaluate(() => document.documentElement.scrollHeight);
        test.info().annotations.push({ type: "sözcük, boy", description: `${adet}, ${boy}` });
        expect(adet).toBeLessThanOrEqual(sozcuk);
        expect(boy).toBeLessThanOrEqual(enCok);
      });
    }
  }

  for (const dil of DILLER) {
    test(`${dil}: ürün ana sayfası beş bölüm; bölümlerin sözcük bütçesi`, async ({ page }) => {
      await page.setViewportSize({ width: 1366, height: 800 });
      await page.goto(adres(dil, "cizelge/"));
      await expect(page.locator("main > section")).toHaveCount(5);
      for (const [n, enCok] of [25, 40, 40, 25, 40].entries()) {
        const adet = await sozcukler(page, `main > section:nth-of-type(${n + 1})`);
        expect.soft(adet, `${n + 1}. bölüm`).toBeLessThanOrEqual(enCok);
      }
    });
  }
});
