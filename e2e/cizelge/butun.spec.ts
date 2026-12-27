// Sayfalar arası sözler: ürün adı bölünmez; kapalı kutular çapayla ve aramayla açılır, yazdırmada hepsi basılır.
import { expect, type Page, test } from "@playwright/test";
import { YABANCI_URUN } from "../diller";

const SAYFALAR = [
  "/tr/",
  "/tr/cizelge/",
  "/tr/cizelge/ozellikler/",
  "/tr/cizelge/indir/",
  "/tr/cizelge/lisans/",
  "/tr/cizelge/yardim/",
  "/tr/cizelge/yenilikler/",
  "/tr/rehber/",
  "/tr/rehber/ogretmenden-gelemedigi-saatleri-isteme/",
  "/tr/iletisim/",
  "/tr/gizlilik/",
  "/tr/kvkk/",
  "/tr/kunye/",
  "/tr/yok/",
  ...YABANCI_URUN,
];

test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (yol) => yol.abort());
});

/** Görünen yazılarda iki satıra bölünen "ASDers Çizelge"ler. */
const bolunenAdlar = (page: Page) =>
  page.evaluate(() => {
    const bolunen: string[] = [];
    const gezgin = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const alan = document.createRange();
    for (let d = gezgin.nextNode(); d; d = gezgin.nextNode()) {
      for (const e of (d.textContent ?? "").matchAll(/ASDers\sÇizelge/g)) {
        alan.setStart(d, e.index);
        alan.setEnd(d, e.index + e[0].length);
        const satirlar = new Set(
          [...alan.getClientRects()].filter((k) => k.width > 0).map((k) => Math.round(k.top)),
        );
        if (satirlar.size > 1) bolunen.push((d.textContent ?? "").slice(0, 60));
      }
    }
    return bolunen;
  });

for (const width of [390, 360]) {
  test(`${width} px: "ASDers Çizelge" hiçbir sayfada iki satıra bölünmez`, async ({ page }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width, height: 800 });
    for (const yol of SAYFALAR) {
      await page.goto(yol);
      await page.evaluate(() => document.fonts.ready);
      await page.locator("main details").evaluateAll((d) => {
        for (const e of d) e.setAttribute("open", "");
      });
      expect(await bolunenAdlar(page), yol).toEqual([]);
    }
  });
}

test("kapalı kutular: Özellikler'de yedi Ayrıntılar, Daha fazlası ve on konusu; hepsi kapalı gelir, yazdırırken açılır ve geri kapanır", async ({
  page,
}) => {
  await page.goto("/tr/cizelge/ozellikler/");
  const kutular = page.locator("main details");
  const kapali = page.locator("main details:not([open])");
  await expect(kutular).toHaveCount(18);
  await expect(kapali).toHaveCount(18);
  // Metin DOM'dadır: sayfa içi arama bulur.
  await expect(page.locator("#kurallar details")).toContainText("her zaman uyduğu sekiz kural");
  await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
  await expect(kapali).toHaveCount(0);
  await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
  await expect(kapali).toHaveCount(18);
  await page.locator("#kurallar summary").click();
  await expect(
    page.locator("#kurallar").getByText("Bir öğretmen aynı saatte iki sınıfta olmaz."),
  ).toBeVisible();
});

test("çapa kapalı konuyu ve onu saran bölümü açar: Özellikler, İndir, Lisans, Yardım, Yenilikler", async ({
  page,
}) => {
  for (const adres of [
    "ozellikler/#excel",
    "indir/#yedek",
    "lisans/#subeler",
    "yardim/#uyar-mi",
    "yenilikler/#5-0",
  ]) {
    await page.goto(`/tr/cizelge/${adres}`);
    const konu = page.locator(`[id="${adres.split("#")[1]}"]`);
    await expect(konu, adres).toBeVisible();
    await expect(
      page.locator("main details[open]:has(> :target) > summary"),
      adres,
    ).toBeInViewport();
  }
});

test("Yardım yazdırılınca bütün yanıtlar açıktır; PDF betiksiz hâlin iki katından uzundur", async ({
  page,
}) => {
  const sayfaSayisi = async () =>
    ((await page.pdf({ format: "A4" })).toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? [])
      .length;
  await page.goto("/tr/cizelge/yardim/");
  const kapali = page.locator("main details:not([open])");
  const once = await kapali.count();
  expect(once).toBeGreaterThan(40);
  await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
  await expect(kapali).toHaveCount(0);
  await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
  await expect(kapali).toHaveCount(once);
  const hepsi = await sayfaSayisi();
  await page.route("**/_astro/AltBilgi*.js", (yol) => yol.abort());
  await page.reload();
  expect(hepsi).toBeGreaterThan(2 * (await sayfaSayisi()));
});
