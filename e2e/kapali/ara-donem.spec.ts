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
  await expect(kart).toContainText("ASDers Çizelge henüz yayında değil.");
  await expect(page.locator("#urunler")).toContainText("Üç yazılım hazırlıyoruz");
  await expect(page.locator("main")).not.toContainText(/\d\.\d sürüm/);
  await expect(kart).toContainText("Açıldığında 7 gün deneyebilirsiniz");
  await expect(kart.locator("a")).toHaveCount(1);
  await expect(kart.getByRole("link", { name: "Açılınca haber isterseniz yazın" })).toHaveAttribute(
    "href",
    "/tr/iletisim/?konu=haber",
  );
  // "Henüz yayında değil" sayfada bir kez, ürün kartında.
  expect((await page.locator("main").innerText()).match(/henüz yayında değil/gi)).toHaveLength(1);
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

test("açılınca haber bağlantısı: konu seçili gelir ve gönderimde taşınır", async ({ page }) => {
  await page.goto("/tr/iletisim/");
  await expect(page.locator("[data-haber]")).toBeHidden();
  await expect(page.locator("#haber-konu")).toBeDisabled();
  await page.goto("/tr/iletisim/?konu=haber");
  await expect(page.locator("[data-haber]")).toHaveText("Konu: ASDers Çizelge’nin açılışı");
  await expect(page.locator("#haber-konu")).toBeEnabled();
  await expect(page.locator("#haber-konu")).toHaveValue("haber");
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

test("ana sayfa: asıl düğme Bize yazın; ilk ekranda kâğıtta örnek program, uygulama penceresi ve görüntü yok", async ({
  page,
}) => {
  for (const genislik of [1366, 390, 320]) {
    await page.setViewportSize({ width: genislik, height: 844 });
    // "load": stil dosyaları gelmeden ölçülen genişlik yanıltır.
    await page.goto("/tr/");
    const ilk = page.locator("main section").first();
    await expect(ilk.locator(".as-aygit--kagit table caption")).toHaveText("Mezun Sayısal A");
    await expect(ilk.locator(".as-aygit--ekran, .as-aygit__baslik")).toHaveCount(0);
    await expect(ilk.locator(".as-aygit__ad")).toContainText("Örnek bir haftalık program");
    await expect(ilk).toContainText("haftalık ders programını dizer.");
    await expect(
      ilk.getByRole("link", { name: "Açılınca haber isterseniz yazın" }),
    ).toHaveAttribute("href", "/tr/iletisim/?konu=haber");
    await expect(page.locator("main img")).toHaveCount(0);
    const tasma = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(tasma, String(genislik)).toBeLessThanOrEqual(0);
  }
  const asil = page.locator("main section").first().locator(".as-dugme--birincil");
  await expect(asil).toHaveText("Bize yazın");
  await expect(asil).toHaveAttribute("href", "/tr/iletisim/");
  await page.getByRole("link", { name: "Ürünlere bakın" }).click();
  await expect(page).toHaveURL(/\/tr\/#urunler$/);
});
