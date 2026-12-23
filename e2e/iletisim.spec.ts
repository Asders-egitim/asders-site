// İletişim formu PUBLIC_ILETISIM_FORMU=acik ile derlenince çizilir; kapalı derlemede form yoktur.
// Formu denemek için: PUBLIC_ILETISIM_FORMU=acik npm run e2e
import { expect, test } from "@playwright/test";

const acik = process.env.PUBLIC_ILETISIM_FORMU === "acik";

test("form kapalıyken çizilmez", async ({ page }) => {
  test.skip(acik, "form açık derlendi");
  await page.goto("/tr/iletisim/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("form")).toHaveCount(0);
});

test.describe("form açık", () => {
  test.skip(!acik, "form kapalı derlendi");

  test("alanlar görünür; honeypot ve durum iletileri görünmez", async ({ page }) => {
    await page.goto("/tr/iletisim/");
    for (const ad of ["ad", "kurum", "adres", "mesaj"]) {
      await expect(page.locator(`#iletisim-${ad}`)).toBeVisible();
    }
    await expect(page.locator('button[type="submit"]')).toBeVisible();
    await expect(page.locator("#iletisim-web")).toBeHidden();
    await expect(page.locator("#gonderildi")).toBeHidden();
  });

  test.describe("JS kapalı gönderim", () => {
    test.use({ javaScriptEnabled: false });

    test("sırlar yokken de ham JSON değil, sayfadaki ileti görünür", async ({ page }) => {
      await page.goto("/tr/iletisim/");
      await page.locator("#iletisim-ad").fill("Deneme");
      await page.locator("#iletisim-adres").fill("0532 000 00 00");
      await page.locator("#iletisim-mesaj").fill("Bu bir deneme mesajıdır, gönderilmemeli.");
      await page.locator('button[type="submit"]').click();
      await expect(page).toHaveURL(/\/tr\/iletisim\/#(hata|dogrulama-hatasi)$/);
      await expect(page.locator(`#${new URL(page.url()).hash.slice(1)}`)).toBeVisible();
    });
  });
});
