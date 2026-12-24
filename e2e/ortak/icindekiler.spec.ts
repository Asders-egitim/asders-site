// "Bu sayfada" kullanan bütün sayfalarda işaretli başlık yanlış olmaz (lib/icindekiler.ts): sayfanın başında
// hiçbiri; ortada ve sonda işaretlenen bölüm görünür ve yanında aynı hizada başka bölüm yoktur.
import { expect, type Page, test } from "@playwright/test";

const ORTAK = ["/tr/gizlilik/"];
const ACIK = [
  "/tr/cizelge/ozellikler/",
  "/tr/cizelge/indir/",
  "/tr/cizelge/lisans/",
  "/tr/cizelge/yardim/",
  "/tr/rehber/dershane-ders-programi-hazirlama/",
  "/tr/rehber/ogretmenden-gelemedigi-saatleri-isteme/",
  "/tr/rehber/ogretmen-degisince-ders-programi/",
  "/tr/rehber/program-kagidi-nereye-asilir/",
];
const EKRANLAR = [
  [1366, 768],
  [1536, 864],
  [1920, 1080],
] as const;

const bekle = (page: Page) =>
  page.evaluate(
    () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(null)))),
  );

/** İşaretli bölümlerin kusurları: görünmüyor ya da yanında başka bölüm duruyor. */
const kusurlar = (page: Page) =>
  page.evaluate(() => {
    const baglar = [...document.querySelectorAll<HTMLAnchorElement>(".as-icindekiler a")];
    const kutu = (b: HTMLAnchorElement) =>
      document.getElementById(b.hash.slice(1))?.getBoundingClientRect();
    const secili = baglar.filter((b) => b.hasAttribute("aria-current"));
    if (secili.length > 1) return ["birden çok işaret"];
    const k = secili[0] ? kutu(secili[0]) : undefined;
    if (!k) return [];
    const yanda = baglar.filter((b) => {
      const o = kutu(b);
      if (b === secili[0] || !o || o.height === 0) return false;
      const ayriSutun = o.left >= k.right - 1 || k.left >= o.right - 1;
      return ayriSutun && Math.min(o.bottom, k.bottom) - Math.max(o.top, k.top) > 1;
    });
    const ad = secili[0]?.textContent ?? "";
    return [
      ...(k.top >= innerHeight || k.bottom <= 0 ? [`görünmeyen işaretli: ${ad}`] : []),
      ...(yanda.length > 0 ? [`yan yana bölümde işaret: ${ad}`] : []),
    ];
  });

test("Bu sayfada: sayfa başında işaret yok; ortada ve sonda yanlış işaret yok", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const yollar = test.info().project.name === "acik" ? [...ORTAK, ...ACIK] : ORTAK;
  for (const yol of yollar) {
    for (const [width, height] of EKRANLAR) {
      await page.setViewportSize({ width, height });
      await page.goto(yol);
      await page.evaluate(() => document.fonts.ready);
      await bekle(page);
      const yer = `${width} ${yol}`;
      await expect(page.locator(".as-icindekiler a[aria-current]"), `${yer} başta`).toHaveCount(0);
      for (const oran of [0.25, 0.5, 0.75, 1]) {
        await page.evaluate((o) => {
          const son = document.documentElement.scrollHeight - innerHeight;
          scrollTo({ top: son * o, behavior: "instant" });
        }, oran);
        await bekle(page);
        expect(await kusurlar(page), `${yer} %${oran * 100}`).toEqual([]);
      }
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await bekle(page);
      await expect(page.locator(".as-icindekiler a[aria-current]"), `${yer} dönüşte`).toHaveCount(
        0,
      );
    }
  }
});

test("Bu sayfada: alt alta bölümlerde okunan başlık işaretlenir; basılan bağlantı işaretlenir", async ({
  page,
}) => {
  test.skip(test.info().project.name !== "acik", "uzun sayfalar ürünle gelir");
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/tr/rehber/dershane-ders-programi-hazirlama/");
  const baglar = page.locator(".as-icindekiler a");
  const ikinci = (await baglar.nth(1).getAttribute("href")) ?? "";
  await page.evaluate((h) => {
    const k = document.getElementById(h.slice(1))?.getBoundingClientRect();
    scrollTo({ top: (k?.top ?? 0) + scrollY - 100, behavior: "instant" });
  }, ikinci);
  await bekle(page);
  await expect(baglar.nth(1)).toHaveAttribute("aria-current", "location");
  await baglar.last().click();
  await expect(baglar.last()).toHaveAttribute("aria-current", "location");
});
