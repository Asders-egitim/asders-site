// Ürün sayfalarında erişilebilirlik (axe, WCAG 2.x A/AA): ürün gezintisindeki her sayfa, iki ekran
// genişliğinde. Güvenlik başlıkları ve çerez yokluğu e2e/ortak/erisilebilirlik.spec.ts'tedir.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ETIKETLER = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

// Her sayfa ayrı test: biri yavaşlarsa ya da kırılırsa adıyla görünür, sayfa sayısı artınca tek testin süresi
// uzamaz. Listenin menü ve alt bilgiyle uyumu ilk testte denetlenir.
const YOLLAR = [
  "/tr/",
  "/tr/iletisim/",
  "/tr/kunye/",
  "/tr/gizlilik/",
  "/tr/kvkk/",
  "/tr/cizelge/",
  "/tr/cizelge/ozellikler/",
  "/tr/cizelge/indir/",
  "/tr/cizelge/lisans/",
  "/tr/cizelge/yardim/",
  "/tr/cizelge/yenilikler/",
  "/tr/rehber/",
  "/tr/rehber/program-kagidi-nereye-asilir/",
  "/yok-boyle-bir-sayfa/",
];

test("menüdeki ve alt bilgideki her site içi sayfa listede", async ({ page }) => {
  await page.goto("/tr/cizelge/");
  const baglar = await page
    .locator("header nav a, footer a")
    .evaluateAll((a) => a.map((e) => e.getAttribute("href") ?? ""));
  const yollar = new Set(
    baglar.filter((h) => h.startsWith("/tr/")).map((yol) => yol.split("#")[0] ?? yol),
  );
  expect(yollar.size).toBeGreaterThanOrEqual(8);
  for (const yol of yollar) {
    expect(YOLLAR).toContain(yol);
  }
});

for (const [ekran, boyut] of [
  ["masaüstü", { width: 1280, height: 800 }],
  ["telefon", { width: 390, height: 844 }],
] as const) {
  for (const yol of YOLLAR) {
    test(`${ekran} ${yol}: axe ihlali yok, yana kayma yok`, async ({ page }) => {
      await page.setViewportSize(boyut);
      await page.goto(yol);
      await expect(page.locator("h1")).toHaveCount(1);
      const sonuc = await new AxeBuilder({ page })
        .exclude(".cf-turnstile")
        .withTags(ETIKETLER)
        .analyze();
      expect(sonuc.violations.map((v) => `${v.id} (${v.impact})`)).toEqual([]);
      const tasma = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(tasma, "yana kayıyor").toBeLessThanOrEqual(0);
    });
  }
}
