// Ürün açıkken ASDers sayfaları: ana düğme ve karttaki düğme doğrudan ürün sayfasına, ekran çerçevesinde
// durağan hafta ve sayfa içeriğinden ürüne giden bağlantılar.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const urunBaglari = (page: Page) =>
  page.locator('main a[href*="/tr/cizelge"], main a[href*="cizelge.asders.net"]');

test("ilk ekranda ve kartta ürüne; iletişimde yardım ve lisans; öbür sayfalarda içerikte yok", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/tr/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("link", { name: "Örnek haftayı deneyin" })).toHaveAttribute(
    "href",
    "/tr/cizelge/#ornek",
  );
  const dugmeler = page.locator("article.urun a");
  await expect(dugmeler).toHaveText(["ASDers Çizelge’yi deneyin", "Özelliklere bakın"]);
  await expect(dugmeler.nth(0)).toHaveAttribute("href", "/tr/cizelge/");
  await expect(dugmeler.nth(1)).toHaveAttribute("href", "/tr/cizelge/ozellikler/");
  // İlk ekranın iki yolu, kartın iki yolu ve "neyi yapmaz" ilkesi.
  await expect(urunBaglari(page)).toHaveCount(5);
  await expect(page.getByRole("link", { name: "ASDers Çizelge neyi yapmaz" })).toHaveAttribute(
    "href",
    "/tr/cizelge/#neyi-yapmaz",
  );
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
  await dugmeyeGit(page);
});

async function dugmeyeGit(page: Page): Promise<void> {
  await page.goto("/tr/");
  await page.getByRole("link", { name: "ASDers Çizelge’yi deneyin", exact: true }).click();
  await expect(page).toHaveURL("/tr/cizelge/");
  await expect(page.locator("h1")).toContainText("Çizelge");
}

test("ilk ekranda gerçek ekran üçlüsü: görüntüler iner, üçlü ürün sayfasına bağlantıdır", async ({
  page,
}) => {
  for (const genislik of [1920, 1366, 390, 320]) {
    await page.setViewportSize({ width: genislik, height: 844 });
    await page.goto("/tr/");
    const uclu = page.getByRole("link", { name: /ASDers Çizelge sayfasını açın/ });
    await expect(uclu).toHaveAttribute("href", "/tr/cizelge/");
    for (const tur of ["ekran", "kagit", "telefon"]) {
      const gorsel = uclu.locator(`.as-aygit--${tur} img`);
      await expect(gorsel).toBeVisible();
      expect(
        await gorsel.evaluate((g: HTMLImageElement) => g.decode().then(() => g.naturalWidth)),
      ).toBeGreaterThan(0);
    }
    const tasma = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(tasma, String(genislik)).toBeLessThanOrEqual(0);
  }
});

test("ürüne giden birincil düğmeler ürün vurgusunda", async ({ page }) => {
  await page.goto("/tr/");
  for (const ad of ["Örnek haftayı deneyin", "ASDers Çizelge’yi deneyin"]) {
    const dugme = page.getByRole("link", { name: ad, exact: true });
    await expect(dugme).toHaveCSS("background-color", "rgb(55, 59, 219)");
  }
});

test("gizlilik: lisans formu ve uygulama da anlatılır", async ({ page }) => {
  await page.goto("/tr/gizlilik/");
  const govde = page.locator("main");
  await expect(govde).toContainText("Lisans formunda: kurumunuzun adı");
  await expect(govde).toContainText("cizelge.asders.net");
  await expect(govde).not.toContainText("bugün yalnız bu siteyi");
});
