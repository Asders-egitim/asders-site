// Genel satır (iki hâlde de her ASDers sayfasında): üç bağlantı, hiçbiri kaydırmanın arkasında değil, yazı en
// az 18 px, yana kayma yok, ürün satırı yok. İlk bağlantı iki hâlde de "Ürünler" (ana sayfadaki bölüm).
import { expect, test } from "@playwright/test";
import { olc } from "../olcu";

/** Genişlik başına tek satırlı üst bilginin en büyük yüksekliği (@asders/tarz 0.5.1: telefonda görünüm düğmesi
 * adın yanında, menü alt satırda). */
const BOY = { 320: 89, 360: 89, 390: 89, 820: 61, 1366: 61 } as const;

for (const [genislik, boy] of Object.entries(BOY)) {
  test(`${genislik} px: tek satırlı üst bilgi, üç bağlantı, 18 px, taşma yok`, async ({ page }) => {
    await page.setViewportSize({ width: Number(genislik), height: 700 });
    await page.goto("/tr/iletisim/");
    const baglar = page.locator("body > header .as-menu a");
    await expect(baglar).toHaveText(["Ürünler", "Biz kimiz", "İletişim"]);
    for (const bag of await baglar.all()) await expect(bag).toBeInViewport({ ratio: 1 });
    await expect(page.locator("body > header nav")).toHaveCount(1);
    const olcu = await olc(page);
    expect(olcu.enKucukYazi).toBeGreaterThanOrEqual(18);
    expect(olcu.ustBilgi).toBeLessThanOrEqual(boy);
    expect(olcu.tasma).toBeLessThanOrEqual(0);
  });
}

test("etkin sayfa işaretlenir; ad ana sayfaya, Biz kimiz bölüme gider", async ({ page }) => {
  await page.goto("/tr/iletisim/");
  const ust = page.locator("body > header");
  await expect(ust.getByRole("link", { name: "İletişim" })).toHaveAttribute("aria-current", "page");
  await expect(ust.locator("[aria-current]")).toHaveCount(1);
  await expect(ust.locator(".as-ad")).toHaveAttribute("href", "/tr/");
  await ust.getByRole("link", { name: "Biz kimiz" }).click();
  await expect(page).toHaveURL(/\/tr\/#biz$/);
  await expect(page.locator("#biz h2")).toBeInViewport();
});
