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
  await expect(dugmeler).toHaveText(["ASDers Çizelge’yi tanıyın", "Özelliklere bakın"]);
  await expect(dugmeler.nth(0)).toHaveAttribute("href", "/tr/cizelge/");
  await expect(dugmeler.nth(1)).toHaveAttribute("href", "/tr/cizelge/ozellikler/");
  // İlk ekranın düğmesi, kartın iki yolu ve "neyi yapmaz" ilkesi.
  await expect(urunBaglari(page)).toHaveCount(4);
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
  await page.getByRole("link", { name: "ASDers Çizelge’yi tanıyın", exact: true }).click();
  await expect(page).toHaveURL("/tr/cizelge/");
  await expect(page.locator("h1")).toContainText("Çizelge");
}

test("ilk ekranda ekran ve telefon: üst üste binmez, tabanları aynı hizada, Tamamını gör pencereyi açar", async ({
  page,
}) => {
  for (const genislik of [1920, 1536, 1366, 1024, 390, 320]) {
    await page.setViewportSize({ width: genislik, height: 844 });
    await page.goto("/tr/");
    const kutular = [];
    for (const tur of ["ekran", "telefon"]) {
      const gorsel = page.locator(`.uclu .as-aygit--${tur} img:visible`);
      await expect(gorsel).toBeVisible();
      expect(
        await gorsel.evaluate((g: HTMLImageElement) => g.decode().then(() => g.naturalWidth)),
      ).toBeGreaterThan(0);
      const k = await page.locator(`.uclu .as-aygit--${tur} .as-aygit__govde`).boundingBox();
      if (k) kutular.push(k);
    }
    const [ekran, telefon] = kutular;
    if (!ekran || !telefon) throw new Error("aygıt yok");
    const yanyana = telefon.x >= ekran.x + ekran.width;
    expect(yanyana || telefon.y >= ekran.y + ekran.height, String(genislik)).toBe(true);
    if (yanyana) {
      expect(Math.abs(ekran.y + ekran.height - telefon.y - telefon.height)).toBeLessThanOrEqual(2);
    }
    const tasma = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(tasma, String(genislik)).toBeLessThanOrEqual(0);
  }
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.locator(".uclu .as-buyut__soz").click();
  await expect(page.locator(".uclu dialog")).toBeVisible();
});

test("ilk ekran: başlık en çok 52 px ve üç satır; iki düğme ve kimin yaptığı 1366×768'de görünür", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/tr/");
  const ilk = page.locator("main section").first();
  const satir = await ilk.locator("h1").evaluate((h) => {
    const s = getComputedStyle(h);
    return h.getBoundingClientRect().height / Number.parseFloat(s.lineHeight);
  });
  expect(Math.round(satir)).toBeLessThanOrEqual(3);
  await expect(ilk.locator(".as-dugmeler > a")).toHaveCount(2);
  await expect(ilk.getByText("Bir öğretmen ve idareci ile yazılımcı oğlu yapıyor.")).toBeInViewport(
    { ratio: 1 },
  );
  await expect(page.getByText("okullar da kullanabilir")).toHaveCount(1);
});

test("ürüne giden birincil düğme ürün vurgusunda; karttaki ikincildir", async ({ page }) => {
  await page.goto("/tr/");
  const ilk = page.getByRole("link", { name: "Örnek haftayı deneyin", exact: true });
  await expect(ilk).toHaveCSS("background-color", "rgb(55, 59, 219)");
  const kart = page.getByRole("link", { name: "ASDers Çizelge’yi tanıyın", exact: true });
  await expect(kart).not.toHaveClass(/as-dugme--birincil/);
  await expect(kart).toHaveAttribute("href", "/tr/cizelge/");
});

test("gizlilik: lisans formu ve uygulama da anlatılır", async ({ page }) => {
  await page.goto("/tr/gizlilik/");
  const govde = page.locator("main");
  await expect(govde).toContainText("Lisans formunda: kurumunuzun adı");
  await expect(govde).toContainText("cizelge.asders.net");
  await expect(govde).not.toContainText("bugün yalnız bu siteyi");
});
