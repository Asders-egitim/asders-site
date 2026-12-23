// Ürün sayfalarının üst ve alt bilgisi: menü, dar ekran, dokunmatik tablet, betiksiz gezinti.
import { expect, test } from "@playwright/test";

const LISANS = "/tr/cizelge/lisans/";

// Ürün sayfaları çivit, ASDers sayfaları mürekkep: stil parçalarının bağlanma sırası vurguyu bozmasın.
test("vurgu rengi her ürün sayfasında çivit, ASDers sayfalarında mürekkep", async ({ page }) => {
  const vurgu = async (yol: string) => {
    await page.goto(yol);
    return page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--as-vurgu").trim(),
    );
  };
  for (const yol of ["", "ozellikler/", "indir/", "lisans/", "yardim/", "yenilikler/"]) {
    expect(await vurgu(`/tr/cizelge/${yol}`), yol).toBe("#373bdb");
  }
  for (const yol of ["/tr/rehber/", "/tr/rehber/program-kagidi-nereye-asilir/"]) {
    expect(await vurgu(yol), yol).toBe("#373bdb");
  }
  for (const yol of ["/tr/", "/tr/iletisim/", "/tr/gizlilik/", "/tr/kunye/"]) {
    expect(await vurgu(yol), yol).toBe("#131a25");
  }
});

test.describe("üst bilgi", () => {
  for (const genislik of [320, 360, 390]) {
    test(`${genislik} px: beş menü ögesi görünür, üst bilgi 140 px'i geçmez`, async ({ page }) => {
      await page.setViewportSize({ width: genislik, height: 700 });
      await page.goto(LISANS);
      await expect(page.locator(".as-menu a")).toHaveCount(5);
      for (const bag of await page.locator(".as-menu a").all()) await expect(bag).toBeInViewport();
      // Beş öğe tek satırda ve adın altında.
      const ustler = await page
        .locator(".as-menu a")
        .evaluateAll((a) => a.map((e) => Math.round(e.getBoundingClientRect().top)));
      expect(new Set(ustler).size).toBe(1);
      const adAlti = await page
        .locator("header .as-ad")
        .evaluate((e) => e.getBoundingClientRect().bottom);
      expect(ustler[0]).toBeGreaterThanOrEqual(Math.floor(adAlti));
      const boy = await page
        .locator("body > header")
        .evaluate((e) => e.getBoundingClientRect().height);
      expect(boy).toBeLessThanOrEqual(140);
    });
  }

  for (const genislik of [820, 844]) {
    test.describe(`dokunmatik ${genislik} px`, () => {
      test.use({ viewport: { width: genislik, height: 700 }, hasTouch: true, isMobile: true });

      test("düğme Bağlantıyı gönder'e döner", async ({ page }) => {
        await page.goto(LISANS);
        const ust = page.locator("body > header");
        await expect(ust.getByRole("link", { name: "Bağlantıyı gönder" })).toBeVisible();
        await expect(ust.getByRole("link", { name: "Tarayıcıda aç" })).toBeHidden();
      });
    });
  }

  test("üst şerit ASDers'e, ürün adı ürün ana sayfasına gider", async ({ page }) => {
    await page.goto(LISANS);
    await expect(page.locator(".as-ustserit a")).toHaveAttribute("href", "/tr/");
    await expect(page.locator("header .as-ad")).toHaveAttribute("href", "/tr/cizelge/");
  });
});

test.describe("betik kapalı", () => {
  test.use({ javaScriptEnabled: false });

  test("alt bilgiden iletişim, künye ve gizlilik gezilir", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(page.locator("html")).toHaveAttribute("lang", "tr");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.locator('footer a[href="/tr/iletisim/"]').click();
    await expect(page).toHaveURL("/tr/iletisim/");
    for (const yol of ["/tr/kunye/", "/tr/gizlilik/"]) {
      await page.goto("/tr/cizelge/");
      await page.locator(`footer a[href="${yol}"]`).click();
      await expect(page).toHaveURL(yol);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    }
  });

  test("menüdeki beş bağlantı açılır; dil seçici yoktur", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(page.locator("nav.diller")).toHaveCount(0);
    for (const yol of [
      "cizelge/ozellikler/",
      "cizelge/indir/",
      "cizelge/lisans/",
      "cizelge/yardim/",
      "iletisim/",
    ]) {
      await page.goto("/tr/cizelge/");
      await page.locator(`header a[href="/tr/${yol}"]`).click();
      await expect(page).toHaveURL(`/tr/${yol}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }
  });

  test("lisans, iletişim, künye ve gizlilik betiksiz okunur; e-posta adresi görünür", async ({
    page,
  }) => {
    for (const yol of [LISANS, "/tr/iletisim/", "/tr/kunye/"]) {
      await page.goto(yol);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator('main a[href^="mailto:iletisim@"]').first()).toBeVisible();
    }
    // ASDers gizlilik sayfası adresi düz yazıyla verir.
    await page.goto("/tr/gizlilik/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("main")).toContainText("iletisim@asders.net");
  });

  test("üst bilgideki düğme kendi birincil düğmesi olan sayfada ikincil, öbürlerinde birincildir", async ({
    page,
  }) => {
    for (const yol of ["/tr/cizelge/", LISANS, "/tr/cizelge/indir/", "/tr/cizelge/yardim/"]) {
      await page.goto(yol);
      await expect(page.locator(".as-ustbilgi__eylem")).not.toHaveClass(/as-dugme--birincil/);
    }
    await page.goto("/tr/cizelge/ozellikler/");
    await expect(page.locator(".as-ustbilgi__eylem")).toHaveClass(/as-dugme--birincil/);
  });
});
