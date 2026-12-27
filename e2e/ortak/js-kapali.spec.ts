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
  // Kanun maddeleri ayrı sayfadadır (ADR 0025); gizlilik sayfası sade kalır, yalnız bağlantısını verir.
  await expect(page.locator("main")).not.toContainText(/6698|11\. madde/);
  await page.locator('main a[href="/tr/kvkk/"]').click();
  await expect(page.locator("h1")).toHaveText("KVKK aydınlatma metni");
  await expect(page.locator("main")).toContainText(
    /6698\ssayılı.*veri\ssorumlusu.*11\.\smaddesine\sgöre/s,
  );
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

test("kök adres tarayıcının diline 302 ile gider; Türkçe listede varsa hep Türkçe", async ({
  browser,
  request,
}) => {
  for (const [baslik, hedef] of [
    ["tr-TR,tr;q=0.9", "/tr/"],
    ["en-GB,en;q=0.9,tr;q=0.3", "/tr/"],
    ["de-DE,de;q=0.9,en;q=0.8", "/de/"],
    ["fr-FR", "/en/"],
  ] as const) {
    const yanit = await request.get("/", {
      maxRedirects: 0,
      headers: { "accept-language": baslik },
    });
    expect(yanit.status()).toBe(302);
    expect(yanit.headers().location, baslik).toBe(hedef);
    expect(yanit.headers().vary).toContain("Accept-Language");
  }
  const baglam = await browser.newContext({ locale: "de-AT" });
  const sayfa = await baglam.newPage();
  await sayfa.goto(test.info().project.use.baseURL ?? "");
  await expect(sayfa).toHaveURL(/\/de\/$/);
  await baglam.close();
});

test("404 sayfası başlıkla ve ana sayfa bağlantısıyla döner", async ({ page }) => {
  const yanit = await page.goto("/yok-boyle-bir-sayfa/");
  expect(yanit?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator('main a[href="/tr/"]')).toBeVisible();
});
