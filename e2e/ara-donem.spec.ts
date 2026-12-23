// Ara dönem ayarı tarayıcıda: ayardaki hâl sunucudan, öbür hâl ayrıca derlenip aynı adreslere konur.
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { derle, distAcik } from "../tests/obur-hal";

/** Tek işçi: öbür hâl bir kez derlenir. */
test.describe.configure({ mode: "serial" });

let obur = "";
test.beforeAll(() => {
  obur = derle(!distAcik, ".wrangler/obur-hal-e2e");
});

/** Sayfaları `obur` klasöründen verir (Worker başlıkları olmadan; onlar ayrı sınanır). */
async function oburHal(page: Page): Promise<void> {
  await page.route("**/*", (yol) => {
    const { hostname, pathname } = new URL(yol.request().url());
    if (hostname !== "127.0.0.1") return yol.abort();
    let dosya = join(obur, pathname);
    if (existsSync(dosya) && statSync(dosya).isDirectory()) dosya = join(dosya, "index.html");
    return existsSync(dosya) ? yol.fulfill({ path: dosya }) : yol.fulfill({ status: 404 });
  });
}

async function ac(page: Page, acik: boolean, adres: string): Promise<void> {
  await page.route("https://challenges.cloudflare.com/**", (yol) => yol.abort());
  if (acik !== distAcik) await oburHal(page);
  await page.goto(adres, { waitUntil: "domcontentloaded" });
}

const urunBaglari = (page: Page) =>
  page.locator('a[href*="/tr/cizelge"], a[href*="cizelge.asders.net"]');
const SAYFALAR = ["/tr/", "/tr/iletisim/", "/tr/gizlilik/", "/tr/kunye/", "/tr/yok/"];

async function axe(page: Page): Promise<void> {
  const sonuc = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(sonuc.violations.map((v) => v.id)).toEqual([]);
}

test("kapalı: kartta düğme yerine durum ve iletişim; hiçbir sayfada ürün bağlantısı yok", async ({
  page,
}) => {
  await ac(page, false, "/tr/");
  const kart = page.locator("article.urun");
  await expect(kart).toContainText("ASDers Çizelge henüz yayımlanmadı");
  await expect(kart).toContainText("Açıldığında 7 gün deneyebilirsiniz");
  await expect(kart.locator("a")).toHaveCount(1);
  await expect(kart.getByRole("link", { name: "Bize yazın" })).toHaveAttribute(
    "href",
    "/tr/iletisim/",
  );
  await expect(page.locator('footer a[href="/tr/#urunler"]')).toContainText("ASDers Çizelge");
  await axe(page);
  for (const adres of SAYFALAR) {
    await page.goto(adres, { waitUntil: "domcontentloaded" });
    await expect(urunBaglari(page), adres).toHaveCount(0);
  }
});

test("kapalı: iletişimde ürün soruları için de bu sayfadaki form", async ({ page }) => {
  await ac(page, false, "/tr/iletisim/");
  await expect(page.locator("main")).toContainText(
    "ASDers Çizelge hakkında da buradan yazabilirsiniz.",
  );
  await expect(page.locator(".as-formkabugu form")).toBeVisible();
  await axe(page);
});

test("kapalı: 404'teki Ürünler sözü ana sayfadaki bölüme götürür", async ({ page }) => {
  await ac(page, false, "/tr/yok/");
  await axe(page);
  await page.getByRole("link", { name: /Ürünler bölümüne bakın/ }).click();
  await expect(page).toHaveURL(/\/tr\/#urunler$/);
  await expect(page.locator("#urunler h2")).toBeInViewport();
});

test("açık: kartta iki düğme (dar ekranda uygulama gizli), başka sayfada ürün bağlantısı yok", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await ac(page, true, "/tr/");
  const dugmeler = page.locator("article.urun a");
  await expect(dugmeler).toHaveText(["ASDers Çizelge’yi inceleyin", "Tarayıcıda aç"]);
  await expect(dugmeler.nth(0)).toHaveAttribute("href", "/tr/cizelge/");
  await expect(dugmeler.nth(1)).toHaveAttribute("href", "https://cizelge.asders.net/");
  await expect(dugmeler.nth(1)).toBeVisible();
  await expect(urunBaglari(page)).toHaveCount(2);
  await axe(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(dugmeler.nth(1)).toBeHidden();
  for (const adres of SAYFALAR.slice(1)) {
    await page.goto(adres, { waitUntil: "domcontentloaded" });
    await expect(urunBaglari(page), adres).toHaveCount(0);
  }
});
