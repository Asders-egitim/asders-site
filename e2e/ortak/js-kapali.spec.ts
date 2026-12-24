// JavaScript kapalıyken site çalışır: gezinti, yasal sayfalar, kök yönlendirmesi ve 404.
import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });

test("ana sayfa, iletişim, künye, gizlilik ve tarz JS'siz açılır", async ({ page }) => {
  await page.goto("/tr/");
  await expect(page.locator("html")).toHaveAttribute("lang", "tr");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await page.locator('header a[href="/tr/iletisim/"]').click();
  await expect(page).toHaveURL("/tr/iletisim/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  for (const yol of ["/tr/kunye/", "/tr/gizlilik/"]) {
    await page.locator(`footer a[href="${yol}"]`).click();
    await expect(page).toHaveURL(yol);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveCount(1);
  }

  // Tarz sayfasına gezintiden gidilmez; adresiyle açılır ve dizine girmez.
  await page.goto("/tr/tarz/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveCount(1);
});

test("künye ülkeyi yazar; gizlilik saklanan kayıtları ayrı tutar; tarz ilkeleri paketten", async ({
  page,
}) => {
  await page.goto("/tr/kunye/");
  await expect(page.locator("main dt")).toContainText(["Ülke"]);
  await expect(page.locator("main")).not.toContainText("Adres");
  await page.goto("/tr/gizlilik/");
  await expect(page.locator("main")).toContainText("fatura ve lisans kayıtları bunun dışındadır");
  await expect(page.locator("main")).not.toContainText(/6698|11\. madde|KVKK/);
  await page.goto("/tr/tarz/");
  await expect(page.locator("#ilkeler li h3")).toHaveCount(7);
  await expect(page.locator("#gorunum h3")).toHaveText([
    "Açık renk, koyu renk",
    "Aygıt çerçeveleri",
    "Düğme rengi",
  ]);
  await expect(page.locator("main")).toContainText("Ders kutularının renkleri ayrı bir dizidir");
});

test("tarz sayfasına hiçbir bağlantı yoktur", async ({ page }) => {
  await page.goto("/tr/");
  await expect(page.locator('a[href="/tr/tarz/"]')).toHaveCount(0);
});

test("kök adres 301 ile /tr/ sayfasına gider", async ({ page, request }) => {
  const yanit = await request.get("/", { maxRedirects: 0 });
  expect(yanit.status()).toBe(301);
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
