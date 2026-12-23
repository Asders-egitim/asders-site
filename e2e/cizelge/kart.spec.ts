// Ürün açıkken ASDers sayfaları: ana düğme ve karttaki düğme doğrudan ürün sayfasına, ekran çerçevesinde
// durağan hafta ve sayfa içeriğinden ürüne giden bağlantılar.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const urunBaglari = (page: Page) =>
  page.locator('main a[href*="/tr/cizelge"], main a[href*="cizelge.asders.net"]');

test("ilk ekranda ve kartta ürün sayfasına; iletişimde yardım ve lisans; öbür sayfalarda içerikte yok", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/tr/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("link", { name: "ASDers Çizelge’yi deneyin" })).toHaveAttribute(
    "href",
    "/tr/cizelge/",
  );
  const dugmeler = page.locator("article.urun a");
  await expect(dugmeler).toHaveText(["Çizelge’yi deneyin", "Özelliklere bakın"]);
  await expect(dugmeler.nth(0)).toHaveAttribute("href", "/tr/cizelge/");
  await expect(dugmeler.nth(1)).toHaveAttribute("href", "/tr/cizelge/ozellikler/");
  await expect(urunBaglari(page)).toHaveCount(3);
  const sonuc = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(sonuc.violations.map((v) => v.id)).toEqual([]);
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
  await page.getByRole("link", { name: "Çizelge’yi deneyin", exact: true }).click();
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
