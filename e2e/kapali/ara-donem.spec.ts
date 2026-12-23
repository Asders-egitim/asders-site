// Ara dönem (ürün sayfaları kapalı, bugünkü canlı hâl): kartta durum, ürüne hiçbir bağlantı yok, ürün ve
// rehber adresleri ana sayfadaki Ürünler bölümüne geçici yönlenir, lisans isteği kabul edilmez.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (yol) => yol.abort());
});

const urunBaglari = (page: Page) =>
  page.locator('a[href*="/tr/cizelge"], a[href*="/tr/rehber"], a[href*="cizelge.asders.net"]');
const SAYFALAR = ["/tr/", "/tr/iletisim/", "/tr/gizlilik/", "/tr/kunye/", "/tr/yok/"];

async function axe(page: Page): Promise<void> {
  const sonuc = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(sonuc.violations.map((v) => v.id)).toEqual([]);
}

test("kartta düğme yerine durum ve iletişim; hiçbir sayfada ürün bağlantısı yok", async ({
  page,
}) => {
  await page.goto("/tr/", { waitUntil: "domcontentloaded" });
  const kart = page.locator("article.urun");
  await expect(kart).toContainText("ASDers Çizelge henüz yayımlanmadı");
  await expect(kart).toContainText("Açıldığında 7 gün deneyebilirsiniz");
  await expect(kart.locator("a")).toHaveCount(1);
  await expect(kart.getByRole("link", { name: "Bize yazın" })).toHaveAttribute(
    "href",
    "/tr/iletisim/",
  );
  // Alt bilgideki ürün sözü bağlantı değildir.
  const altBilgi = page.locator("body > footer");
  await expect(altBilgi).toContainText("ASDers Çizelge: haftalık ders programı");
  await expect(altBilgi.getByRole("link", { name: /Çizelge/ })).toHaveCount(0);
  await expect(altBilgi).not.toContainText("Rehber");
  await axe(page);
  for (const adres of SAYFALAR) {
    await page.goto(adres, { waitUntil: "domcontentloaded" });
    await expect(urunBaglari(page), adres).toHaveCount(0);
  }
});

test("iletişimde ürün soruları için de bu sayfadaki form", async ({ page }) => {
  await page.goto("/tr/iletisim/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("main")).toContainText(
    "ASDers Çizelge hakkında da buradan yazabilirsiniz.",
  );
  await expect(page.locator(".as-formkabugu form")).toBeVisible();
  await axe(page);
});

test("404'teki Ürünler sözü ana sayfadaki bölüme götürür", async ({ page }) => {
  await page.goto("/tr/yok/", { waitUntil: "domcontentloaded" });
  await axe(page);
  await page.getByRole("link", { name: /Ürünler bölümüne bakın/ }).click();
  await expect(page).toHaveURL(/\/tr\/#urunler$/);
  await expect(page.locator("#urunler h2")).toBeInViewport();
});

test("ürün ve rehber adresleri 404 yerine Ürünler bölümüne geçici gider", async ({
  page,
  request,
}) => {
  for (const adres of ["/tr/cizelge/", "/tr/cizelge/lisans/", "/tr/rehber/"]) {
    const yanit = await request.get(adres, { maxRedirects: 0 });
    expect(yanit.status(), adres).toBe(302);
    expect(yanit.headers().location).toBe("/tr/#urunler");
  }
  await page.goto("/tr/cizelge/lisans/");
  await expect(page).toHaveURL(/\/tr\/#urunler$/);
});

test("lisans isteği kabul edilmez: JSON 404, form Ürünler bölümüne döner", async ({ request }) => {
  const alanlar = { tur: "lisans", dil: "tr", ad: "Deneme", kurum: "Örnek", eposta: "a@b.example" };
  const json = await request.post("/api/iletisim", { data: alanlar });
  expect(json.status()).toBe(404);
  const form = await request.post("/api/iletisim", { form: alanlar, maxRedirects: 0 });
  expect(form.status()).toBe(303);
  expect(form.headers().location).toBe("/tr/#urunler");
});

test("ana sayfa: ilk düğme Ürünler'e, kartta ekran çerçevesinde okunur hafta", async ({ page }) => {
  for (const genislik of [1366, 390, 320]) {
    await page.setViewportSize({ width: genislik, height: 844 });
    // "load": stil dosyaları gelmeden ölçülen genişlik yanıltır.
    await page.goto("/tr/");
    const kart = page.locator("article.urun");
    await expect(kart.locator(".as-aygit--ekran table caption")).toHaveText("Mezun Sayısal A");
    await expect(kart.locator(".as-aygit__ad")).toContainText("uydurmadır");
    const tasma = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(tasma, String(genislik)).toBeLessThanOrEqual(0);
  }
  await page.getByRole("link", { name: "Ürünlere bakın" }).click();
  await expect(page).toHaveURL(/\/tr\/#urunler$/);
});
