// Üst satır (iki hâlde de her sayfada tek): ürün listesi ve iki bağlantı, hiçbiri kaydırmanın arkasında değil, yazı en az 18 px, yana
// kayma yok. Kapalıyken Ürünler, Biz kimiz, İletişim; ürün açıkken Ürünler, Yardım, İletişim (ADR 0023).
import { expect, test } from "@playwright/test";
import { olc } from "../olcu";

/** Genişlik başına tek satırlı üst bilginin en büyük yüksekliği (@asders/tarz 0.5.1: telefonda görünüm düğmesi
 * adın yanında, menü alt satırda). */
const BOY = { 320: 89, 360: 89, 390: 89, 820: 61, 1366: 61 } as const;

const menu = () =>
  test.info().project.name === "acik"
    ? ["Ürünler", "Yardım", "İletişim"]
    : ["Ürünler", "Biz kimiz", "İletişim"];

for (const [genislik, boy] of Object.entries(BOY)) {
  test(`${genislik} px: tek satırlı üst bilgi, üç söz, 18 px, taşma yok`, async ({ page }) => {
    await page.setViewportSize({ width: Number(genislik), height: 700 });
    await page.goto("/tr/iletisim/");
    const baglar = page.locator("body > header .as-menu :is(summary, a):visible");
    await expect(baglar).toHaveText(menu());
    for (const bag of await baglar.all()) await expect(bag).toBeInViewport({ ratio: 1 });
    await expect(page.locator("body > header nav")).toHaveCount(2);
    // Dil bağlantıları görünüm düğmesinin yanındadır (ADR 0017).
    await expect(page.locator("body > header .as-diller a")).toHaveCount(3);
    const olcu = await olc(page);
    expect(olcu.enKucukYazi).toBeGreaterThanOrEqual(18);
    expect(olcu.ustBilgi).toBeLessThanOrEqual(boy);
    expect(olcu.tasma).toBeLessThanOrEqual(0);
  });
}

test("etkin sayfa işaretlenir; ad ana sayfaya, Biz kimiz (açıkken alt bilgide) bölüme gider", async ({
  page,
}) => {
  await page.goto("/tr/iletisim/");
  const ust = page.locator("body > header");
  await expect(ust.getByRole("link", { name: "İletişim" })).toHaveAttribute("aria-current", "page");
  await expect(ust.locator(".as-menu [aria-current]")).toHaveCount(1);
  await expect(ust.locator(".as-ad")).toHaveAttribute("href", "/tr/");
  const acik = test.info().project.name === "acik";
  const biz = (acik ? page.locator("body > footer") : ust).getByRole("link", { name: "Biz kimiz" });
  await biz.click();
  await expect(page).toHaveURL(/\/tr\/#biz$/);
  await expect(page.locator("#biz h2")).toBeInViewport();
});

for (const width of [320, 390, 1366]) {
  test(`${width}: Ürünler listesi açılır, ekrana sığar, seçilen ürüne gider; Esc ve dışarısı kapatır`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/tr/iletisim/");
    const soz = page.locator(".urun-menu summary");
    const liste = page.locator(".urun-menu ul");
    await expect(liste).toBeHidden();
    await soz.click();
    await expect(liste.locator("b")).toHaveText([
      "ASDers Çizelge",
      "Akıllı tahta uygulaması",
      "Soru üretim atölyesi",
    ]);
    const k = await liste.boundingBox();
    expect(k?.x ?? -1).toBeGreaterThanOrEqual(0);
    expect((k?.x ?? 0) + (k?.width ?? 9999)).toBeLessThanOrEqual(width);
    await page.keyboard.press("Escape");
    await expect(liste).toBeHidden();
    await expect(soz).toBeFocused();
    await soz.click();
    await page.mouse.click(width / 2, 780);
    await expect(liste).toBeHidden();
    await soz.click();
    await liste.getByRole("link", { name: /Soru üretim/ }).click();
    await expect(page).toHaveURL(/\/tr\/#urun-soru$/);
    await expect(page.locator('[data-serit-git="2"]')).toHaveAttribute("aria-current", "true");
    await expect(page.locator("#urunler")).toBeInViewport();
    // Aynı sayfadayken de seçilir.
    await soz.click();
    await liste.getByRole("link", { name: /Akıllı tahta/ }).click();
    await expect(page.locator('[data-serit-git="1"]')).toHaveAttribute("aria-current", "true");
  });
}
