// Başlık ölçeği (iki hâlde de ASDers sayfalarında): h1 52 px, yalnız /tr/ 68 px; bölüm başlığı (h2) 36 px.
// Kart başlıkları h3'tür.
import { expect, type Page, test } from "@playwright/test";

const boylar = (page: Page, secici: string) =>
  page
    .locator(secici)
    .evaluateAll((o) => [
      ...new Set(o.map((e) => Number.parseFloat(getComputedStyle(e).fontSize))),
    ]);

for (const [yol, h1] of [
  ["/tr/", 68],
  ["/tr/iletisim/", 52],
  ["/tr/kunye/", 52],
  ["/tr/gizlilik/", 52],
  ["/tr/tarz/", 52],
  ["/tr/yok/", 52],
] as const) {
  test(`${yol}: h1 ${h1} px, görünen bölüm başlıkları 36 px`, async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(yol);
    expect(await boylar(page, "main h1")).toEqual([h1]);
    for (const boy of await boylar(page, "main h2:not(.as-gorunmez, .kart-basligi)")) {
      expect(boy).toBe(36);
    }
    // Kart başlığı h2 olsa da kart başlığı boyundadır.
    for (const boy of await boylar(page, "main h2.kart-basligi")) expect(boy).toBe(21);
  });
}
