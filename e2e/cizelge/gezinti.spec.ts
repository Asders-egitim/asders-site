// Ürün açıkken üst ve alt bilgi (ADR 0015): her sayfada tek satırda ürün listesi ve iki bağlantı (ADR 0023), alt sayfada nerede olunduğu, dar ekran,
// betiksiz gezinti.
import { expect, type Page, test } from "@playwright/test";
import { olc } from "../olcu";

const LISANS = "/tr/cizelge/lisans/";
const URUN_SAYFALARI = ["", "ozellikler/", "indir/", "lisans/", "yardim/", "yenilikler/"].map(
  (y) => `/tr/cizelge/${y}`,
);
const REHBER = ["/tr/rehber/", "/tr/rehber/program-kagidi-nereye-asilir/"];
const HEPSI = [...URUN_SAYFALARI, ...REHBER, "/tr/", "/tr/iletisim/", "/tr/gizlilik/", "/tr/yok/"];
/** Genişlik başına üst bilginin en büyük yüksekliği; 390'da menü ikinci sıradadır, üçüncüsü olmaz. */
const BOY = { 320: 89, 360: 89, 390: 89, 820: 61, 1366: 61 } as const;

// Vurgu tektir (ADR 0019): stil parçalarının sırası onu bozmasın.
test("vurgu rengi bütün sayfalarda çivit", async ({ page }) => {
  const vurgu = async (yol: string) => {
    await page.goto(yol);
    return page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--as-vurgu").trim(),
    );
  };
  for (const yol of [...HEPSI, "/tr/kunye/"]) {
    expect(await vurgu(yol), yol).toBe("#373bdb");
  }
});

async function satiriSina(page: Page, boy: number): Promise<void> {
  const satir = page.locator("body > header nav:has(.as-menu)");
  await expect(satir).toHaveCount(1);
  const sozler = satir.locator(":is(summary, a):visible");
  await expect(sozler).toHaveText(["Ürünler", "Yardım", "İletişim"]);
  for (const bag of await sozler.all()) await expect(bag).toBeInViewport({ ratio: 1 });
  // Bağlantılar tek sıradadır.
  const ustler = await sozler.evaluateAll((a) =>
    a.map((x) => {
      const k = x.getBoundingClientRect();
      return Math.round(k.top + k.height / 2);
    }),
  );
  expect(new Set(ustler).size).toBe(1);
  const olcu = await olc(page);
  expect(olcu.enKucukYazi).toBeGreaterThanOrEqual(18);
  expect(olcu.ustBilgi).toBeLessThanOrEqual(boy);
  expect(olcu.tasma).toBeLessThanOrEqual(0);
}

test.describe("üst bilgi", () => {
  for (const genislik of [320, 360, 390, 820, 1366] as const) {
    test(`${genislik} px: her sayfada tek gezinti satırı, üç söz, 18 px`, async ({ page }) => {
      await page.setViewportSize({ width: genislik, height: 700 });
      for (const yol of HEPSI) {
        await page.goto(yol);
        await satiriSina(page, BOY[genislik]);
      }
    });
  }

  test("etkin öge: ürünün alt sayfasında Çizelge, Yardım'da Yardım; başlığın üstünde Çizelge › Lisans", async ({
    page,
  }) => {
    const ust = page.locator("body > header");
    for (const [yol, ad, deger] of [
      ["/tr/cizelge/", "ASDers Çizelge", "page"],
      ["/tr/cizelge/ozellikler/", "ASDers Çizelge", "true"],
      ["/tr/cizelge/indir/", "ASDers Çizelge", "true"],
      [LISANS, "ASDers Çizelge", "true"],
      ["/tr/cizelge/yenilikler/", "ASDers Çizelge", "true"],
      ["/tr/cizelge/yardim/", "Yardım", "page"],
      ["/tr/iletisim/", "İletişim", "page"],
    ] as const) {
      await page.goto(yol);
      await expect(ust.locator(".as-menu [aria-current]"), yol).toHaveCount(1);
      await expect(ust.locator(".as-menu a", { hasText: ad }), yol).toHaveAttribute(
        "aria-current",
        deger,
      );
      const yer = page.getByRole("navigation", { name: "Neredesiniz" });
      await expect(yer, yol).toHaveCount(deger === "true" ? 1 : 0);
    }
    await page.goto(LISANS);
    const yer = page.getByRole("navigation", { name: "Neredesiniz" });
    await expect(yer.locator("li")).toHaveText(["Çizelge", "Lisans"]);
    await yer.getByRole("link", { name: "Çizelge" }).click();
    await expect(page).toHaveURL("/tr/cizelge/");
  });

  test("menüde olmayan sayfalar ürün ana sayfasının ilk ekranında ve alt bilgide", async ({
    page,
  }) => {
    await page.goto("/tr/cizelge/");
    const dort = ["Özellikler", "İndir", "Lisans", "Yenilikler"];
    await expect(page.locator("main .urun-ilk nav a")).toHaveText([...dort.slice(0, 3), "Yardım"]);
    await expect(page.locator("body > footer nav > div").first().locator("a")).toHaveText([
      ...dort,
      "Yardım",
    ]);
  });

  test("yazının sonunda uygulamaya bağlantı durur", async ({ page }) => {
    await page.goto(REHBER[1] ?? "");
    await expect(page.locator('main a[href="https://cizelge.asders.net/"]:visible')).toHaveCount(1);
  });

  test("eski ad notu yalnız ürün sayfalarının alt bilgisinde", async ({ page }) => {
    await page.goto(LISANS);
    await expect(page.locator("body > footer")).toContainText(
      "ASDers Çizelge’nin eski adı Mozaik’ti; inen dosyalarda ve simgede bu adı görürsünüz.",
    );
    for (const yol of REHBER) {
      await page.goto(yol);
      await expect(page.locator("body > footer"), yol).not.toContainText("eski adı Mozaik");
    }
  });
});

test.describe("betik kapalı", () => {
  test.use({ javaScriptEnabled: false });

  // Betik kapalıyken tarayıcı tembel yüklemeyi de kapatır: her sayfa bütün görselleriyle (1 MB'ı aşar) yüklenir ve
  // yedi sayfa gezen test yavaş koşucuda süresini aşar. Bu testler bağlantıları sınar; görseller istenmez.
  test.beforeEach(async ({ page }) => {
    await page.route("**/_astro/*.{avif,webp,png,jpg}", (yol) => yol.abort());
  });

  test("üst satırdan iletişim, alt bilgiden künye ve gizlilik gezilir", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(page.locator("html")).toHaveAttribute("lang", "tr");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.locator('header a[href="/tr/iletisim/"]').click();
    await expect(page).toHaveURL("/tr/iletisim/");
    for (const yol of ["/tr/kunye/", "/tr/gizlilik/"]) {
      await page.goto("/tr/cizelge/");
      await page.locator(`footer a[href="${yol}"]`).click();
      await expect(page).toHaveURL(yol);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    }
  });

  test("üst ve alt bilgideki ürün bağlantıları açılır; dil seçici yoktur", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(page.locator("nav.diller")).toHaveCount(0);
    for (const [yer, yol] of [
      ["header", "cizelge/yardim/"],
      ["header", "iletisim/"],
      ["footer", "cizelge/ozellikler/"],
      ["footer", "cizelge/indir/"],
      ["footer", "cizelge/lisans/"],
      ["footer", "cizelge/yenilikler/"],
      ["footer", "rehber/"],
      ["footer", "#biz"],
    ] as const) {
      await page.goto("/tr/cizelge/");
      await page.locator(`${yer} nav a[href="/tr/${yol}"]`).click();
      await expect(page).toHaveURL(`/tr/${yol}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }
    await page.goto("/tr/cizelge/lisans/");
    // Liste betiksiz de açılır.
    await page.locator(".urun-menu summary").click();
    await page.locator('header nav a[href="/tr/cizelge/"]').click();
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
});
