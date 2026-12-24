// Sözcük bütçesi (ADR 0016), ASDers ana sayfasında, çerçevelerin dışında, üç dilde: açılışta kaydırmadan görünen en çok
// 25 (1440×900'de kartın tamamı görünür: orada kart sınırı, 34); tanıtım, şeridin düğmeleri ve ilk ürün kartının tamamı (`[data-ilk-ekran]`) en çok 34; sayfa en çok 170 sözcük.
// Ürün sayfalarının bütçesi ADR 0015'tedir; kapalı kutunun içi görünen sayılmaz.
import { expect, type Page, test } from "@playwright/test";
import { adres } from "../../src/lib/adres";

const DILLER = ["tr", "en", "de"] as const;

/** Görünen sözcükler; cihazların içi ve yalnız ekran okuyucuya giden sözler sayılmaz. `ekranda`: yalnız pencerenin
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
      const serit = dugum.parentElement?.closest(".as-serit__yol")?.getBoundingClientRect();
      const sag = Math.min(innerWidth, serit?.right ?? innerWidth);
      return k.top < innerHeight && k.bottom > 0 && k.left < sag && k.right > (serit?.left ?? 0);
    };
    let adet = 0;
    for (let d = gezgin.nextNode(); d; d = gezgin.nextNode()) {
      const [dugum, oge] = [d, d.parentElement];
      if (!oge || oge.closest("[data-cerceve], .as-gorunmez, script, style")) continue;
      if (!oge.checkVisibility({ visibilityProperty: true })) continue;
      adet += [...ayir.segment(d.textContent ?? "")]
        .filter((s) => s.isWordLike)
        .filter((s) => !yalnizEkran || gorunur(dugum, s.index, s.index + s.segment.length)).length;
    }
    return adet;
  }, ekranda);

for (const [width, height, enCok] of [
  [1440, 900, 34],
  [1366, 768, 25],
  [390, 844, 25],
] as const) {
  for (const dil of DILLER) {
    test(`${width}×${height} ${dil}: açılışta kaydırmadan en çok ${enCok} sözcük görünür`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto(`/${dil}/`);
      await expect(page.locator("[data-demo]")).toHaveAttribute("data-hazir", "");
      await page.evaluate(() => document.fonts.ready);
      const adet = await sozcukler(page, "main", true);
      test.info().annotations.push({ type: "sözcük", description: `${adet}` });
      expect(adet).toBeLessThanOrEqual(enCok);
    });
  }
}

for (const [width, dil] of [1366, 390].flatMap((w) => DILLER.map((d) => [w, d] as const))) {
  test(`${width} ${dil}: tanıtım ve ilk kart en çok 34, sayfa üst ve alt bilgiyle en çok 170 sözcük`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`/${dil}/`);
    await expect(page.locator("[data-ilk-ekran]")).toHaveCount(2);
    let kart = await sozcukler(page, ".as-serit__secici");
    for (const secici of ["[data-ilk-ekran]:has(h1)", "[data-ilk-ekran]:has(.sahne)"]) {
      kart += await sozcukler(page, secici);
    }
    const [ana, butun] = [await sozcukler(page, "main"), await sozcukler(page, "body")];
    test.info().annotations.push({ type: "sözcük", description: `${kart}, ${ana}, ${butun}` });
    expect(kart).toBeLessThanOrEqual(34);
    expect(ana).toBeLessThanOrEqual(170);
    expect(butun).toBeLessThanOrEqual(170);
  });
}

/** Ürün sayfaları, üç dilde aynı bütçe: [yol, görünen sözcük, 1366 px'te boy, 390 px'te boy]. */
const URUN = [
  ["", 260, 4200, 6000],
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
        const adet = await sozcukler(page, "main");
        const boy = await page.evaluate(() => document.documentElement.scrollHeight);
        test.info().annotations.push({ type: "sözcük, boy", description: `${adet}, ${boy}` });
        expect(adet).toBeLessThanOrEqual(sozcuk);
        expect(boy).toBeLessThanOrEqual(enCok);
      });
    }
  }

  for (const dil of DILLER) {
    test(`${dil}: ürün ana sayfası beş bölüm; bölümlerin sözcük bütçesi`, async ({ page }) => {
      await page.setViewportSize({ width: 1366, height: 800 });
      await page.goto(adres(dil, "cizelge/"));
      await expect(page.locator("main > section")).toHaveCount(5);
      for (const [n, enCok] of [25, 40, 40, 25, 40].entries()) {
        const adet = await sozcukler(page, `main > section:nth-of-type(${n + 1})`);
        expect.soft(adet, `${n + 1}. bölüm`).toBeLessThanOrEqual(enCok);
      }
    });
  }
});
