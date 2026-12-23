// Ürün açıkken ASDers sayfaları: kartta iki düğme (dar ekranda uygulama gizli) ve ürüne giden bağlantılar.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const urunBaglari = (page: Page) =>
  page.locator('a[href*="/tr/cizelge"], a[href*="cizelge.asders.net"]');

test("kartta iki düğme; iletişimde yardım ve lisans; künye, gizlilik, 404'te ürün bağlantısı yok", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/tr/", { waitUntil: "domcontentloaded" });
  const dugmeler = page.locator("article.urun a");
  await expect(dugmeler).toHaveText(["ASDers Çizelge’yi inceleyin", "Tarayıcıda aç"]);
  await expect(dugmeler.nth(0)).toHaveAttribute("href", "/tr/cizelge/");
  await expect(dugmeler.nth(1)).toHaveAttribute("href", "https://cizelge.asders.net/");
  await expect(dugmeler.nth(1)).toBeVisible();
  await expect(urunBaglari(page)).toHaveCount(2);
  const sonuc = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(sonuc.violations.map((v) => v.id)).toEqual([]);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(dugmeler.nth(1)).toBeHidden();
  await page.goto("/tr/iletisim/", { waitUntil: "domcontentloaded" });
  await expect(page.locator('main a[href="/tr/cizelge/yardim/"]')).toHaveCount(1);
  for (const adres of ["/tr/gizlilik/", "/tr/kunye/", "/tr/yok/"]) {
    await page.goto(adres, { waitUntil: "domcontentloaded" });
    await expect(urunBaglari(page), adres).toHaveCount(0);
  }
  await dugmeyeGit(page);
});

async function dugmeyeGit(page: Page): Promise<void> {
  await page.goto("/tr/");
  await page.getByRole("link", { name: "ASDers Çizelge’yi inceleyin" }).click();
  await expect(page).toHaveURL("/tr/cizelge/");
  await expect(page.locator("h1")).toContainText("Çizelge");
}

test("gizlilik: lisans formu ve uygulama da anlatılır", async ({ page }) => {
  await page.goto("/tr/gizlilik/");
  const govde = page.locator("main");
  await expect(govde).toContainText("Lisans formunda: kurumunuzun adı");
  await expect(govde).toContainText("cizelge.asders.net");
  await expect(govde).not.toContainText("bugün yalnız bu siteyi");
});
