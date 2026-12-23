// Ürün sayfalarında erişilebilirlik (axe, WCAG 2.x A/AA): ürün gezintisindeki her sayfa, iki ekran
// genişliğinde. Güvenlik başlıkları ve çerez yokluğu e2e/ortak/erisilebilirlik.spec.ts'tedir.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ETIKETLER = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

// Menüde olmayan sayfalar da taranır (yazı, iletişim, 404).
const EK_YOLLAR = [
  "/tr/iletisim/",
  "/tr/rehber/program-kagidi-nereye-asilir/",
  "/yok-boyle-bir-sayfa/",
];

for (const [ekran, boyut] of [
  ["masaüstü", { width: 1280, height: 800 }],
  ["telefon", { width: 390, height: 844 }],
] as const) {
  test(`${ekran}: her sayfada axe ihlali yok, yana kayma yok`, async ({ page }) => {
    await page.setViewportSize(boyut);
    await page.goto("/tr/cizelge/");
    const baglar = await page
      .locator("header nav a, footer a")
      .evaluateAll((a) => a.map((e) => e.getAttribute("href") ?? ""));
    const yollar = [
      ...new Set(["/tr/cizelge/", ...EK_YOLLAR, ...baglar.filter((h) => h.startsWith("/tr/"))]),
    ].map((yol) => yol.split("#")[0] ?? yol);
    expect(yollar.length).toBeGreaterThanOrEqual(10);
    for (const yol of new Set(yollar)) {
      await page.goto(yol, { waitUntil: "domcontentloaded" });
      await expect(page.locator("h1")).toHaveCount(1);
      const sonuc = await new AxeBuilder({ page })
        .exclude(".cf-turnstile")
        .withTags(ETIKETLER)
        .analyze();
      expect(sonuc.violations.map((v) => `${yol}: ${v.id} (${v.impact})`)).toEqual([]);
      const tasma = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(tasma, `${yol} yana kayıyor`).toBeLessThanOrEqual(0);
    }
  });
}
