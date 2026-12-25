// Ürün açıkken ASDers sayfaları: ana sayfanın tek düğmesi ürün sayfasına gider; öbür sayfalarda içerikten
// ürüne giden bağlantılar. Denenen sahne yalnız ASDers ana sayfasındadır.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { ac, ihlaller, sahne } from "../sahne-yollari";

const urunBaglari = (page: Page) =>
  page.locator('main a[href*="/tr/cizelge"], main a[href*="cizelge.asders.net"]');

test("ana sayfadan ürüne iki düğme, slaytta ve sonda; iletişimde yardım; öbür sayfalarda içerikte yok", async ({
  page,
}) => {
  await page.goto("/tr/", { waitUntil: "domcontentloaded" });
  await expect(urunBaglari(page)).toHaveText(["Çizelge’yi tanıyın", "Çizelge’yi tanıyın"]);
  await expect(page.locator("main")).not.toContainText("yayında değil");
  const sonuc = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(sonuc.violations.map((v) => v.id)).toEqual([]);
  await page.goto("/tr/iletisim/", { waitUntil: "domcontentloaded" });
  await expect(page.locator('main a[href="/tr/cizelge/yardim/"]')).toHaveCount(1);
  for (const adres of ["/tr/gizlilik/", "/tr/kunye/"]) {
    await page.goto(adres, { waitUntil: "domcontentloaded" });
    await expect(urunBaglari(page), adres).toHaveCount(0);
  }
  await page.goto("/tr/yok/", { waitUntil: "domcontentloaded" });
  await expect(urunBaglari(page)).toHaveText([
    "ASDers Çizelge’yi arıyorsanız ürün sayfasına gidin.",
  ]);
});

test("ana düğme ürün vurgusunda ve ürün sayfasına gider; orada sahne değil uygulamanın ekranı vardır", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await ac(page);
  const dugme = page.getByRole("link", { name: "Çizelge’yi tanıyın", exact: true }).first();
  await expect(dugme).toHaveCSS("background-color", "rgb(55, 59, 219)");
  await dugme.click();
  await expect(page).toHaveURL("/tr/cizelge/");
  await expect(page.locator("h1")).toHaveText("Kurs, dershane ve okul programını Çizelge dizsin.");
  // Aynı şey ikinci kez gösterilmez.
  await expect(sahne(page)).toHaveCount(0);
  await expect(page.locator('.urun-ilk .ekran[data-sahne="hafta"] img:visible')).toHaveCount(1);
  expect(await ihlaller(page)).toEqual([]);
});

test("gizlilik: lisans formu ve uygulama da anlatılır", async ({ page }) => {
  await page.goto("/tr/gizlilik/");
  const govde = page.locator("main");
  await expect(govde).toContainText("Lisans formunda: kurumunuzun adı");
  await expect(govde).toContainText("cizelge.asders.net");
  await expect(govde).not.toContainText("bugün yalnız bu siteyi");
});
