// İletişim formu: alanlar, alanın altında hata, betiksiz dönüş ve betikli gönderimde metnin korunması.
import { expect, type Page, test } from "@playwright/test";

const YOL = "/tr/iletisim/";
const MESAJ = "Uzunca yazılmış bir soru.";

test.beforeEach(async ({ page }) => {
  // Turnstile ağa bağlıdır; testler uca giden isteği kendileri yanıtlar.
  await page.route("https://challenges.cloudflare.com/**", (yol) => yol.abort());
});

const doldur = async (page: Page) => {
  await page.goto(YOL, { waitUntil: "domcontentloaded" });
  await page.locator("#iletisim-ad").fill("Deneme");
  await page.locator("#iletisim-adres").fill("deneme@example.com");
  await page.locator("#iletisim-mesaj").fill(MESAJ);
  await page.locator('button[type="submit"]').click();
};

test("alanlar görünür; honeypot ve durum iletileri görünmez", async ({ page }) => {
  await page.goto(YOL, { waitUntil: "domcontentloaded" });
  for (const ad of ["ad", "kurum", "adres", "mesaj"]) {
    await expect(page.locator(`#iletisim-${ad}`)).toBeVisible();
  }
  await expect(page.locator('button[type="submit"]')).toBeVisible();
  await expect(page.locator("#iletisim-web")).toBeHidden();
  await expect(page.locator("#gonderildi")).toBeHidden();
  await expect(page.locator(`main a[href^="mailto:iletisim@"]`)).toHaveCount(2);
});

test("boş gönderilmez; hatalar alanların altında yazar, odak ilk hatalı alanda", async ({
  page,
}) => {
  await page.goto(YOL, { waitUntil: "domcontentloaded" });
  await page.locator('button[type="submit"]').click();
  for (const ad of ["ad", "adres", "mesaj"]) {
    await expect(page.locator(`#iletisim-${ad}-hata`)).toBeVisible();
  }
  await expect(page.locator("#iletisim-ad")).toBeFocused();
  await expect(page).toHaveURL(YOL);
});

// Ekran klavyesi açık telefon: görünüm alanı 400 px. İlk hatalı alan hata cümlesiyle birlikte görünür.
for (const [ad, doluAlanlar, hatali] of [
  ["her şey boş", [], "ad"],
  ["yalnız mesaj boş", ["ad", "adres"], "mesaj"],
  ["yalnız adres boş", ["ad", "mesaj"], "adres"],
] as const) {
  test(`klavye açıkken (${ad}): odak ilk hatalı alanda, hata cümlesi ekranda`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 400 });
    await page.goto(YOL, { waitUntil: "domcontentloaded" });
    await page.waitForLoadState("load");
    for (const alan of doluAlanlar)
      await page.locator(`#iletisim-${alan}`).fill("deneme@example.com");
    await page.locator('button[type="submit"]').click();
    await expect(page.locator(`#iletisim-${hatali}`)).toBeFocused();
    for (const oge of [`#iletisim-${hatali}`, `#iletisim-${hatali}-hata`]) {
      await expect(page.locator(oge)).toBeInViewport({ ratio: 1 });
    }
  });
}

test("robot denetimi engelliyse uyarı gönderimden önce çıkar", async ({ page }) => {
  await page.goto(YOL);
  await expect(page.locator("[data-robot-yok]")).toBeVisible();
  await expect(page.locator("[data-robot-yok]")).toContainText("Robot denetimi açılamadı");
});

for (const [ad, yanit] of [
  ["sunucu hatası", { status: 502, json: { durum: "hata" } }],
  ["yapılandırma hatası", { status: 503, json: { hata: "yapilandirilmamis" } }],
  ["JSON olmayan yanıt", { status: 500, body: "bozuk" }],
] as const) {
  test(`${ad}: yazılan metin kaybolmaz, ileti e-posta yolunu söyler`, async ({ page }) => {
    await page.route("**/api/iletisim", (yol) => yol.fulfill(yanit));
    await doldur(page);
    await expect(page.locator("#hata")).toBeFocused();
    await expect(page.locator("#hata")).toContainText("adresine yazın");
    await expect(page.locator("#iletisim-mesaj")).toHaveValue(MESAJ);
    await expect(page.locator('button[type="submit"]')).toBeEnabled();
  });
}

test("robot denetimi açılamadıysa 'yeniden basın' denmez, e-posta söylenir", async ({ page }) => {
  await page.route("**/api/iletisim", (yol) =>
    yol.fulfill({ status: 403, json: { durum: "dogrulama-hatasi" } }),
  );
  await doldur(page);
  await expect(page.locator("#dogrulama-hatasi")).toContainText("Robot denetimi açılamadı");
  await expect(page.locator("#iletisim-mesaj")).toHaveValue(MESAJ);
});

test("başarılı gönderim JSON gider, form boşalır", async ({ page }) => {
  let govde: unknown;
  await page.route("**/api/iletisim", (yol) => {
    govde = yol.request().postDataJSON();
    return yol.fulfill({ status: 200, json: { durum: "gonderildi" } });
  });
  await doldur(page);
  await expect(page.locator("#gonderildi")).toBeFocused();
  await expect(page.locator("#iletisim-mesaj")).toHaveValue("");
  expect(govde).toMatchObject({ dil: "tr", ad: "Deneme" });
});

test.describe("JS kapalı gönderim", () => {
  test.use({ javaScriptEnabled: false });

  test("sırlar yokken de ham JSON değil, sayfadaki ileti görünür", async ({ page }) => {
    await page.goto(YOL);
    await page.locator("#iletisim-ad").fill("Deneme");
    await page.locator("#iletisim-adres").fill("0532 000 00 00");
    await page.locator("#iletisim-mesaj").fill("Bu bir deneme mesajıdır, gönderilmemeli.");
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/tr\/iletisim\/#(hata|dogrulama-hatasi)$/);
    await expect(page.locator(".as-durum:target")).toBeVisible();
  });
});
