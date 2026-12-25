// Başlık ölçeği (ADR 0019; iki hâlde de ASDers sayfalarında, 1366 px): açılış başlığı 88, iç sayfa başlığı 64, bölüm
// başlığı (h2) 48 px; hazırlanan ürünün adı 68, kapanış çağrısı 64 px. Biz kimiz küçük üst başlıktır: iri olan altındaki cümledir.
// Kart başlıkları h3'tür.
import { expect, type Page, test } from "@playwright/test";

const boylar = (page: Page, secici: string) =>
  page
    .locator(secici)
    .evaluateAll((o) => [
      ...new Set(o.map((e) => Number.parseFloat(getComputedStyle(e).fontSize))),
    ]);

for (const [yol, h1] of [
  ["/tr/", 88],
  ["/tr/iletisim/", 64],
  ["/tr/kunye/", 64],
  ["/tr/gizlilik/", 64],
  ["/tr/tarz/", 64],
  ["/tr/yok/", 64],
] as const) {
  test(`${yol}: h1 ${h1} px, görünen bölüm başlıkları 48 px`, async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(yol);
    expect(await boylar(page, "main h1")).toEqual([h1]);
    for (const boy of await boylar(
      page,
      "main h2:not(.as-gorunmez, .kart-basligi, .hazirlanan h2, .biz h2, .cagri h2)",
    )) {
      expect(boy).toBe(48);
    }
    // Kart başlığı h2 olsa da kart başlığı boyundadır.
    for (const boy of await boylar(page, "main h2.kart-basligi")) expect(boy).toBe(21);
  });
}
