// Tek tarz: düğme rengi kuralı, iki formun aynı kartı ve hizası, kartın yalnız basılan ya da ayrı duran nesnede
// kullanılması, köşe ve başlık boyu sayısı, kâğıtta adres.
import { expect, type Page, test } from "@playwright/test";

const CIZELGE = "rgb(55, 59, 219)";
const METIN_SAYFALARI = [
  "/tr/gizlilik/",
  "/tr/kvkk/",
  "/tr/kunye/",
  "/tr/tarz/",
  "/tr/cizelge/yenilikler/",
];

test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (yol) => yol.abort());
  await page.setViewportSize({ width: 1366, height: 900 });
});

const doluDugmeler = (page: Page) =>
  page.locator("main .as-dugme--birincil:visible").evaluateAll((d) =>
    d.map((x) => ({
      renk: getComputedStyle(x).backgroundColor,
      ust: x.getBoundingClientRect().top,
    })),
  );

test("dolu düğme her sayfada markanın çividi (ADR 0019); bir ekranda bir tane", async ({
  page,
}) => {
  for (const yol of [
    "/tr/",
    "/tr/iletisim/",
    "/tr/kunye/",
    "/tr/yok/",
    "/tr/rehber/program-kagidi-nereye-asilir/",
    "/tr/cizelge/lisans/",
    "/tr/cizelge/indir/",
    "/tr/cizelge/yardim/",
    "/tr/cizelge/ozellikler/",
  ] as const) {
    await page.goto(yol);
    const dugmeler = await doluDugmeler(page);
    expect(dugmeler.length, yol).toBeGreaterThan(0);
    for (const d of dugmeler) expect(d.renk, yol).toBe(CIZELGE);
    const ustler = dugmeler.map((d) => d.ust).sort((a, b) => a - b);
    for (const [i, ust] of ustler.entries()) {
      if (i > 0) expect(ust - (ustler[i - 1] ?? 0), yol).toBeGreaterThan(500);
    }
  }
});

test("iki form aynı kartta: en çok 46rem, aynı en ve düğme yeri; yan yana kutular aynı hizada", async ({
  page,
}) => {
  const olc = async (yol: string) => {
    await page.goto(yol);
    return page.locator(".form-karti").evaluate((k) => {
      const kart = k.getBoundingClientRect();
      const dugme = k.querySelector("button[type=submit]")?.getBoundingClientRect();
      const kutular = [...k.querySelectorAll<HTMLElement>("form > .as-alan > input")].map((g) => {
        const r = g.getBoundingClientRect();
        return { ust: Math.round(r.top), en: r.width / kart.width };
      });
      const yanyana = kutular.filter((x) => x.en < 0.5);
      return {
        en: kart.width,
        dugmeSolu: Math.round((dugme?.left ?? 0) - kart.left),
        // İkişerli satırlarda iki kutunun üst kenarı aynıdır.
        kayan: yanyana.filter((x, i) => i % 2 === 1 && x.ust !== yanyana[i - 1]?.ust).length,
        satir: Math.floor(yanyana.length / 2),
      };
    });
  };
  for (const en of [1366, 1920]) {
    await page.setViewportSize({ width: en, height: 900 });
    const [iletisim, lisans] = [await olc("/tr/iletisim/"), await olc("/tr/cizelge/lisans/")];
    expect(iletisim.en).toBeLessThanOrEqual(736);
    expect(Math.abs(iletisim.en - lisans.en)).toBeLessThanOrEqual(1);
    expect(iletisim.dugmeSolu).toBe(lisans.dugmeSolu);
    expect(iletisim).toMatchObject({ kayan: 0, satir: 1 });
    expect(lisans).toMatchObject({ kayan: 0, satir: 1 });
  }
});

test("metin sayfalarında kart yok; kartlar basılan, form ya da çağrıdır", async ({ page }) => {
  for (const yol of METIN_SAYFALARI) {
    await page.goto(yol);
    await expect(page.locator("main .as-kagit"), yol).toHaveCount(0);
  }
  for (const yol of ["/tr/yok/", "/tr/rehber/", "/tr/iletisim/", "/tr/cizelge/lisans/"]) {
    await page.goto(yol);
    await expect(page.locator("main .as-kagit:not(.kart-tam, .form-karti)"), yol).toHaveCount(0);
  }
});

test("kâğıtta sayfanın sonunda adres ve e-posta; ekranda görünmez", async ({ page }) => {
  await page.goto("/tr/cizelge/lisans/");
  const satir = page.locator(".as-baski-kunye");
  await expect(satir).toBeHidden();
  await page.emulateMedia({ media: "print" });
  await expect(satir).toBeVisible();
  const adres = await page.locator('footer a[href^="mailto:"]').textContent();
  await expect(satir.locator("span")).toHaveText(["asders.net/tr/cizelge/lisans/", `${adres}`]);
});

test("alt bilgide e-posta bölünmez (büyütülmüş ekranda da); ürün bağlantıları tek sütun", async ({
  page,
}) => {
  await page.goto("/tr/kunye/");
  for (const width of [1920, 1366, 877, 780, 439, 360, 320, 256]) {
    await page.setViewportSize({ width, height: 700 });
    const adres = page.locator('footer a[href^="mailto:"]');
    expect(await adres.evaluate((a) => a.getClientRects().length), `${width}`).toBe(1);
    const boy = await adres.evaluate((a) => {
      const alan = document.createRange();
      alan.selectNodeContents(a);
      return alan.getClientRects().length;
    });
    expect(boy, `${width}`).toBe(1);
    const sollar = await page
      .locator('footer a[href*="/cizelge/"]')
      .evaluateAll((a) => a.map((x) => Math.round(x.getBoundingClientRect().left)));
    expect(new Set(sollar).size, `${width}`).toBe(1);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    ).toBeLessThanOrEqual(0);
  }
});
