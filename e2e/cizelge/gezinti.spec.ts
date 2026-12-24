// Ürün sayfalarının üst ve alt bilgisi: iki satır (ASDers ve ürün), dar ekran, dokunmatik tablet, betiksiz
// gezinti. Rehber kökte genel sayfadır: ürün satırı yoktur.
import { expect, type Page, test } from "@playwright/test";
import { olc } from "../olcu";

const LISANS = "/tr/cizelge/lisans/";
const URUN_SAYFALARI = ["", "ozellikler/", "indir/", "lisans/", "yardim/", "yenilikler/"].map(
  (y) => `/tr/cizelge/${y}`,
);
const REHBER = ["/tr/rehber/", "/tr/rehber/program-kagidi-nereye-asilir/"];
/** Genişlik başına iki satırlı üst bilginin en büyük yüksekliği (@asders/tarz 0.5.1'in ölçüleri). */
const BOY = { 320: 164, 360: 128, 390: 128, 820: 116, 1366: 116 } as const;

// Ürün sayfaları çivit, ASDers sayfaları ve rehber mürekkep: stil parçalarının sırası vurguyu bozmasın.
test("vurgu rengi ürün sayfalarında çivit, ASDers sayfalarında ve rehberde mürekkep", async ({
  page,
}) => {
  const vurgu = async (yol: string) => {
    await page.goto(yol);
    return page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--as-vurgu").trim(),
    );
  };
  for (const yol of URUN_SAYFALARI) expect(await vurgu(yol), yol).toBe("#373bdb");
  for (const yol of [...REHBER, "/tr/", "/tr/iletisim/", "/tr/gizlilik/", "/tr/kunye/"]) {
    expect(await vurgu(yol), yol).toBe("#131a25");
  }
});

async function satirlariSina(page: Page, boy: number): Promise<void> {
  const satirlar = page.locator("body > header nav");
  await expect(satirlar).toHaveCount(2);
  await expect(satirlar.nth(0).locator("a")).toHaveText(["Ürünler", "Biz kimiz", "İletişim"]);
  await expect(satirlar.nth(1).locator("a")).toHaveText([
    "Özellikler",
    "İndir",
    "Lisans",
    "Yardım",
  ]);
  for (const bag of await page.locator("body > header .as-menu a").all()) {
    await expect(bag).toBeInViewport({ ratio: 1 });
  }
  const olcu = await olc(page);
  expect(olcu.enKucukYazi).toBeGreaterThanOrEqual(18);
  expect(olcu.ustBilgi).toBeLessThanOrEqual(boy);
  expect(olcu.tasma).toBeLessThanOrEqual(0);
}

test.describe("üst bilgi", () => {
  for (const genislik of [320, 360, 390, 1366] as const) {
    test(`${genislik} px: iki satır, bütün bağlantılar görünür, 18 px`, async ({ page }) => {
      await page.setViewportSize({ width: genislik, height: 700 });
      await page.goto(LISANS);
      await satirlariSina(page, BOY[genislik]);
    });
  }

  test.describe("dokunmatik 820 px", () => {
    test.use({ viewport: { width: 820, height: 700 }, hasTouch: true, isMobile: true });

    test("iki satır sığar; düğme Bağlantıyı kendinize gönderin'e döner", async ({ page }) => {
      await page.goto(LISANS);
      await satirlariSina(page, BOY[820]);
      const ust = page.locator("body > header");
      await expect(
        ust.getByRole("button", { name: "Bağlantıyı kendinize gönderin" }),
      ).toBeVisible();
      await expect(ust.getByRole("link", { name: "Tarayıcıda aç" })).toBeHidden();
    });
  });

  test("adlar kendi ana sayfasına gider; etkin sayfa işaretlenir", async ({ page }) => {
    await page.goto(LISANS);
    const adlar = page.locator("body > header .as-ad");
    await expect(adlar).toHaveText(["ASDers", "ASDers Çizelge"]);
    await expect(adlar.nth(0)).toHaveAttribute("href", "/tr/");
    await expect(adlar.nth(1)).toHaveAttribute("href", "/tr/cizelge/");
    const ust = page.locator("body > header");
    await expect(ust.getByRole("link", { name: "Lisans" })).toHaveAttribute("aria-current", "page");
    const urunler = ust.getByRole("link", { name: "Ürünler" });
    await expect(urunler).toHaveAttribute("aria-current", "true");
    await expect(urunler).toHaveAttribute("href", "/tr/#urunler");
    await page.goto("/tr/cizelge/");
    await expect(urunler).toHaveAttribute("aria-current", "true");
    await expect(ust.locator("[aria-current]")).toHaveCount(1);
  });

  test("rehberde ürün satırı yok; yazının sonunda uygulamaya bağlantı durur", async ({ page }) => {
    for (const yol of REHBER) {
      await page.goto(yol);
      await expect(page.locator("body > header nav"), yol).toHaveCount(1);
      await expect(page.locator("body > footer"), yol).not.toContainText("eski adı Mozaik");
    }
    await expect(page.locator('main a[href="https://cizelge.asders.net/"]:visible')).toHaveCount(1);
  });

  test("eski ad notu yalnız ürün sayfalarının alt bilgisinde", async ({ page }) => {
    await page.goto(LISANS);
    await expect(page.locator("body > footer")).toContainText(
      "ASDers Çizelge’nin eski adı Mozaik’ti; inen dosyalarda ve simgede bu adı görürsünüz.",
    );
  });
});

test.describe("betik kapalı", () => {
  test.use({ javaScriptEnabled: false });

  // Betik kapalıyken tarayıcı tembel yüklemeyi de kapatır: her sayfa bütün görselleriyle (1 MB'ı aşar) yüklenir ve
  // yedi sayfa gezen test yavaş koşucuda süresini aşar. Bu testler bağlantıları sınar; görseller istenmez.
  test.beforeEach(async ({ page }) => {
    await page.route("**/_astro/*.{avif,webp,png,jpg}", (yol) => yol.abort());
  });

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

  test("üst bilgideki yedi bağlantı açılır; dil seçici yoktur", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(page.locator("nav.diller")).toHaveCount(0);
    for (const yol of [
      "cizelge/ozellikler/",
      "cizelge/indir/",
      "cizelge/lisans/",
      "cizelge/yardim/",
      "iletisim/",
      "#urunler",
    ]) {
      await page.goto("/tr/cizelge/");
      await page.locator(`header nav a[href="/tr/${yol}"]`).click();
      await expect(page).toHaveURL(`/tr/${yol}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }
    // Ürün sayfasına ürün satırındaki ad götürür.
    await page.goto("/tr/cizelge/lisans/");
    await page.locator('header a.as-ad[href="/tr/cizelge/"]').click();
    await expect(page).toHaveURL("/tr/cizelge/");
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
    await expect(page.locator("main")).toContainText("iletisim@");
  });

  test("üst bilgideki düğme her ürün sayfasında çerçevelidir: dolu olan sayfanın ana eylemi", async ({
    page,
  }) => {
    for (const yol of URUN_SAYFALARI) {
      await page.goto(yol);
      const dugme = page.locator(".as-ustbilgi__eylem");
      await expect(dugme).toHaveAttribute("href", "https://cizelge.asders.net/");
      await expect(dugme, yol).not.toHaveClass(/as-dugme--birincil/);
    }
  });
});
