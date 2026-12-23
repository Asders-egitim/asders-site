// JavaScript kapalıyken site çalışır: gezinti, yasal sayfalar, kök yönlendirmesi ve 404.
import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });

test("ana sayfa, iletişim, künye, gizlilik ve tarz JS'siz gezilir", async ({ page }) => {
  await page.goto("/tr/");
  await expect(page.locator("html")).toHaveAttribute("lang", "tr");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await page.locator('header a[href="/tr/iletisim/"]').click();
  await expect(page).toHaveURL("/tr/iletisim/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  for (const [yol, noindex] of [
    ["/tr/kunye/", true],
    ["/tr/gizlilik/", true],
    ["/tr/tarz/", false],
  ] as const) {
    await page.locator(`footer a[href="${yol}"]`).click();
    await expect(page).toHaveURL(yol);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveCount(noindex ? 1 : 0);
  }
});

test("tarz sayfası menüde yoktur", async ({ page }) => {
  await page.goto("/tr/");
  await expect(page.locator('header a[href="/tr/tarz/"]')).toHaveCount(0);
});

test("kök adres 302 ile /tr/ sayfasına gider", async ({ page, request }) => {
  const yanit = await request.get("/", { maxRedirects: 0 });
  expect(yanit.status()).toBe(302);
  expect(yanit.headers().location).toBe("/tr/");
  await page.goto("/");
  await expect(page).toHaveURL("/tr/");
});

test("404 sayfası başlıkla ve ana sayfa bağlantısıyla döner", async ({ page }) => {
  const yanit = await page.goto("/yok-boyle-bir-sayfa/");
  expect(yanit?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator('main a[href="/tr/"]')).toBeVisible();
});
