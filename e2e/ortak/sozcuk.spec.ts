// Sözcük bütçesi (.arac/sade planı): ASDers ana sayfasında çerçevelerin dışında en çok 170, ilk ekranda (başlık, cümle,
// sahnenin altındaki tek satır, eylem) en çok 25 sözcük. Ürün ana sayfasının ilk ekranı da 25'i geçmez.
import { expect, type Page, test } from "@playwright/test";

/** Görünen sözcükler; cihazların içi ve yalnız ekran okuyucuya giden sözler sayılmaz. */
const sozcukler = (page: Page, secici: string) =>
  page.locator(secici).evaluate((kok) => {
    const ayir = new Intl.Segmenter("tr", { granularity: "word" });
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

for (const width of [1366, 390]) {
  test(`${width}: ana sayfa bütçede; üst ve alt bilgiyle birlikte de`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/tr/");
    const [ilk, ana, butun] = [
      await sozcukler(page, "main .ilk"),
      await sozcukler(page, "main"),
      await sozcukler(page, "body"),
    ];
    test.info().annotations.push({ type: "sözcük", description: `${ilk}, ${ana}, ${butun}` });
    expect(ilk).toBeLessThanOrEqual(25);
    expect(ana).toBeLessThanOrEqual(170);
    expect(butun).toBeLessThanOrEqual(170);
  });
}

test("ürün ana sayfasının ilk ekranı en çok 25 sözcük", async ({ page }) => {
  test.skip(test.info().project.name !== "acik", "ürün sayfaları kapalı hâlde yok");
  await page.goto("/tr/cizelge/");
  expect(await sozcukler(page, "main .ilk")).toBeLessThanOrEqual(25);
});
