// Sayfalar arası sözler: ürün adı bölünmez, telefonda kapanan bölümler açılır ve adları "gizle"ye döner,
// yazdırmada bütün yanıtlar basılır.
import { expect, type Page, test } from "@playwright/test";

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
  "/tr/kunye/",
  "/tr/yok/",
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

test.describe("telefonda kapanan bölümler", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("üçü de kapalı gelir; açılınca adı 'gizle' olur", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    for (const [kimlik, ac, kapa] of [
      ["saat-ekrani", "Saat girme ekranını göster", "Saat girme ekranını gizle"],
      ["gelmedi-yolu", "Gelmeyen öğretmen için ne yapılır?", "Gelmeyen öğretmen yanıtını gizle"],
      ["yapmaz-diger", "Yapmadığı öbür işler", "Öbür işleri gizle"],
    ] as const) {
      const govde = page.locator(`#${kimlik}`);
      await expect(govde, kimlik).toHaveAttribute("hidden", "until-found");
      await page.getByRole("button", { name: ac, exact: true }).tap();
      await expect(govde, kimlik).not.toHaveAttribute("hidden");
      const gizle = page.getByRole("button", { name: kapa, exact: true });
      await expect(gizle, kimlik).toHaveAttribute("aria-expanded", "true");
      await gizle.tap();
      await expect(govde, kimlik).toHaveAttribute("hidden", "until-found");
    }
  });

  test("çapa bağlantısı bölümü açar", async ({ page }) => {
    await page.goto("/tr/cizelge/#yapmaz-diger");
    await expect(page.locator("#yapmaz-diger")).not.toHaveAttribute("hidden");
  });

  test("yazdırmada kapalı bölümler açılır, sonra eski hâline döner", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(page.locator("main [hidden='until-found']")).toHaveCount(3);
    await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
    await expect(page.locator("main [hidden='until-found']")).toHaveCount(0);
    await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
    await expect(page.locator("main [hidden='until-found']")).toHaveCount(3);
  });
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
