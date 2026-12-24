// ASDers ana sayfasının tek ızgarası: her bölümün ikinci sütunu aynı çizgiden başlar (açık ve kapalı hâlde).
import { expect, test } from "@playwright/test";

for (const width of [1366, 1440, 1536, 1920]) {
  test(`${width}: ana sayfada bölümlerin ikinci sütunu aynı x'te`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/tr/");
    const sollar = await page
      .locator("main .bes-yedi")
      .evaluateAll((kaplar) =>
        kaplar.map((k) => [
          Math.round((k.children[0] as Element).getBoundingClientRect().left),
          Math.round((k.children[1] as Element).getBoundingClientRect().left),
        ]),
      );
    expect(sollar).toHaveLength(4);
    expect(new Set(sollar.map(String)).size, JSON.stringify(sollar)).toBe(1);
  });
}
