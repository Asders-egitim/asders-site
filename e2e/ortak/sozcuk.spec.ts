// Sözcük bütçesi (ADR 0019), ASDers ana sayfasında, çerçevelerin ve çizimlerin dışında, üç dilde: açılışta kaydırmadan
// görünen en çok 45; sayfa üst ve alt bilgiyle en çok 230 sözcük.
// Çizelge sayfasının bütçesi ADR 0020'de, öbür ürün sayfalarınınki ADR 0015'tedir; kapalı kutunun içi görünen sayılmaz.
// "Sırada ne var?" bölümünün kendi bütçesi vardır (ADR 0026): sayfanın eski bütçesi o bölüm sayılmadan ölçülür.
import { expect, type Page, test } from "@playwright/test";
import { adres } from "../../src/lib/adres";

const DILLER = ["tr", "en", "de"] as const;

/** Görünen sözcükler; cihazların ve çizimlerin içi ve yalnız ekran okuyucuya giden sözler sayılmaz. `ekranda`: yalnız pencerenin
 * içinde kalanlar (bir pikseli görünen sözcük de sayılır). */
const sozcukler = (page: Page, secici: string, ekranda = false) =>
  page.locator(secici).evaluate((kok, yalnizEkran) => {
    const ayir = new Intl.Segmenter(document.documentElement.lang, { granularity: "word" });
    const gezgin = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT);
    const gorunur = (dugum: Node, bas: number, son: number): boolean => {
      const alan = document.createRange();
      alan.setStart(dugum, bas);
      alan.setEnd(dugum, son);
      const k = alan.getBoundingClientRect();
      const serit = dugum.parentElement?.closest(".serit__pencere")?.getBoundingClientRect();
      const sag = Math.min(innerWidth, serit?.right ?? innerWidth);
      return k.top < innerHeight && k.bottom > 0 && k.left < sag && k.right > (serit?.left ?? 0);
    };
    let adet = 0;
    for (let d = gezgin.nextNode(); d; d = gezgin.nextNode()) {
      const [dugum, oge] = [d, d.parentElement];
      if (
        !oge ||
        oge.closest(
          ".cihazlar__alan, .ilke__ornek, [data-kisi], [aria-hidden=true], .as-gorunmez, script, style",
        )
      )
        continue;
      if (!oge.checkVisibility({ visibilityProperty: true })) continue;
      adet += [...ayir.segment(d.textContent ?? "")]
        .filter((s) => s.isWordLike)
        .filter((s) => !yalnizEkran || gorunur(dugum, s.index, s.index + s.segment.length)).length;
    }
    return adet;
  }, ekranda);

for (const [width, height, enCok] of [
  [1440, 900, 45],
  [1366, 768, 45],
  [390, 844, 45],
] as const) {
  for (const dil of DILLER) {
    test(`${width}×${height} ${dil}: açılışta kaydırmadan en çok ${enCok} sözcük görünür`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto(`/${dil}/`);
      await expect(page.locator("[data-serit]")).toHaveAttribute("data-hazir", "");
      await page.evaluate(() => document.fonts.ready);
      const adet = await sozcukler(page, "main", true);
      test.info().annotations.push({ type: "sözcük", description: `${adet}` });
      expect(adet).toBeLessThanOrEqual(enCok);
    });
  }
}

for (const [width, dil] of [1366, 390].flatMap((w) => DILLER.map((d) => [w, d] as const))) {
  test(`${width} ${dil}: sayfa üst ve alt bilgiyle en çok 230 sözcük`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`/${dil}/`);
    const butun = await sozcukler(page, "body");
    test.info().annotations.push({ type: "sözcük", description: `${butun}` });
    expect(butun).toBeLessThanOrEqual(230);
  });
}

/** "Sırada ne var?" bölümü (ADR 0026): altı adım, bir satır ve üç söz, en çok 175 sözcük; ölçüden önce konan sınırlar. */
const SIRADA = "main > section.sirada";
const SIRADA_BUTCE = { sozcuk: 175, boy: { 1366: 760, 390: 1545 } } as const;

/** Sayfada o bölüm varsa sözcüğü ve boyu, yoksa sıfır. */
async function siradaPayi(page: Page): Promise<{ sozcuk: number; boy: number }> {
  if ((await page.locator(SIRADA).count()) === 0) return { sozcuk: 0, boy: 0 };
  const boy = await page.locator(SIRADA).evaluate((b) => (b as HTMLElement).offsetHeight);
  return { sozcuk: await sozcukler(page, SIRADA), boy };
}

// Kapalı hâlde de (bugün canlıdaki) ölçülür: bölüm iki hâlde de aynıdır.
for (const [width, dil] of ([1366, 390] as const).flatMap((w) =>
  DILLER.map((d) => [w, d] as const),
)) {
  test(`${width} ${dil}: “Sırada ne var?” en çok ${SIRADA_BUTCE.sozcuk} sözcük, ${SIRADA_BUTCE.boy[width]} px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(adres(dil, "cizelge/"));
    await page.evaluate(() => document.fonts.ready);
    const pay = await siradaPayi(page);
    test.info().annotations.push({ type: "sözcük, boy", description: `${pay.sozcuk}, ${pay.boy}` });
    expect(pay.sozcuk).toBeGreaterThan(0);
    expect(pay.sozcuk).toBeLessThanOrEqual(SIRADA_BUTCE.sozcuk);
    expect(pay.boy).toBeLessThanOrEqual(SIRADA_BUTCE.boy[width]);
  });
}

/** Ürün sayfaları, üç dilde aynı bütçe: [yol, görünen sözcük, 1366 px'te boy, 390 px'te boy]. */
const URUN = [
  // Telefonda 400 px pay: dosyalar yayımlanınca iki indirme düğmesi ve sürüm satırları eklendi (7.0.0).
  ["", 460, 9000, 12200],
  ["ozellikler/", 160, 2900, 5500],
  ["indir/", 150, 1700, 2600],
  ["lisans/", 130, 2400, 3200],
  ["yardim/", 150, 1700, 2300],
  ["yenilikler/", 250, 2000, 3100],
] as const;

test.describe("ürün sayfaları", () => {
  test.beforeEach(() => {
    test.skip(test.info().project.name !== "acik", "kapalı hâlde yok");
  });

  for (const [sayfa, sozcuk, genisBoy, darBoy, dil] of DILLER.flatMap((d) =>
    URUN.map((u) => [...u, d] as const),
  )) {
    const yol = adres(dil, `cizelge/${sayfa}`);
    for (const [width, enCok] of [
      [1366, genisBoy],
      [390, darBoy],
    ] as const) {
      test(`${width} ${yol}: en çok ${sozcuk} görünen sözcük, ${enCok} px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(yol);
        await page.evaluate(() => document.fonts.ready);
        const sirada = await siradaPayi(page);
        const adet = (await sozcukler(page, "main")) - sirada.sozcuk;
        const boy = (await page.evaluate(() => document.documentElement.scrollHeight)) - sirada.boy;
        test.info().annotations.push({ type: "sözcük, boy", description: `${adet}, ${boy}` });
        expect(adet).toBeLessThanOrEqual(sozcuk);
        expect(boy).toBeLessThanOrEqual(enCok);
      });
    }
  }

  for (const dil of DILLER) {
    test(`${dil}: ürün ana sayfası dokuz bölüm; bölümlerin sözcük bütçesi`, async ({ page }) => {
      await page.setViewportSize({ width: 1366, height: 800 });
      await page.goto(adres(dil, "cizelge/"));
      await expect(page.locator("main > section")).toHaveCount(9);
      await expect(page.locator("main > section").nth(5)).toHaveClass(/sirada/);
      for (const [n, enCok] of [55, 45, 190, 25, 95, SIRADA_BUTCE.sozcuk, 75, 35, 15].entries()) {
        const adet = await sozcukler(page, `main > section:nth-of-type(${n + 1})`);
        expect.soft(adet, `${n + 1}. bölüm`).toBeLessThanOrEqual(enCok);
      }
    });
  }
});
