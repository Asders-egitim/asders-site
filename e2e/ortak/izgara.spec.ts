// Tek ızgara (styles/izgara.css): bütün sayfalarda ve alt bilgide ikinci sütun aynı çizgiden, on iki sütunun 6.
// sütunundan başlar (1 px sapma). Sayfanın enine yakın her çok sütunlu kap ölçülür; ana sayfanın ve
// Çizelge sayfasının gövdesi (ortalanmış bölümler, ADR 0019 ve 0020) ve tarz sayfası dışarıdadır. Üç eş parçanın (`uc-es`, 4 | 4 | 4) ikinci sütunu 5.,
// iki eş kartınki (`ozellikler`, 6 | 6) 7. sütundan başlar.
import { expect, type Page, test } from "@playwright/test";
import { YABANCI_SAYFALAR, YABANCI_URUN } from "../diller";

const ORTAK = ["/tr/iletisim/", "/tr/kunye/", "/tr/gizlilik/", "/yok/"];
const ACIK = [
  "/tr/rehber/",
  "/tr/rehber/ogretmenden-gelemedigi-saatleri-isteme/",
  "/tr/cizelge/",
  "/tr/cizelge/ozellikler/",
  "/tr/cizelge/indir/",
  "/tr/cizelge/lisans/",
  "/tr/cizelge/yardim/",
  "/tr/cizelge/yenilikler/",
];
const ARALIK = 48;

/** Sayfanın 6. sütununun x'i ve sayfa enine yakın kapların ikinci sütunlarının bundan sapanları. */
const olc = (page: Page) =>
  page.evaluate((aralik) => {
    const sayfa = document.querySelector("body > footer .as-sayfa") as HTMLElement;
    const stil = getComputedStyle(sayfa);
    const sol = sayfa.getBoundingClientRect().left + Number.parseFloat(stil.paddingLeft);
    const en =
      sayfa.getBoundingClientRect().width -
      Number.parseFloat(stil.paddingLeft) -
      Number.parseFloat(stil.paddingRight);
    const cizgisi = (sutun: number) => sol + sutun * ((en - 11 * aralik) / 12 + aralik);

    /** Kabın ikinci sütununun x'i (madde imi payı düşülür); kap ölçüye girmiyorsa ya da tek sütunsa yok. */
    const ikinci = (kap: HTMLElement): number | undefined => {
      if (!/grid|flex/.test(getComputedStyle(kap).display)) return undefined;
      if (
        kap.closest("body:has(.acilis, .urun-ilk) main, .as-aygit, .ozellik, form, table, dialog")
      )
        return undefined;
      if (
        kap.matches(
          ".as-icindekiler ul, .as-menu, .as-diller ul, .as-mozaik, .satirlar, .as-altbilgi__ic",
        )
      )
        return undefined;
      const kutu = kap.getBoundingClientRect();
      if (kutu.width < en * 0.85 || kutu.height < 20) return undefined;
      // Alt bilgide imzanın kutusu yoktur (display: contents), iki parçası ızgaraya kendileri yerleşir.
      const soller = [...kap.children]
        .flatMap((c) => (getComputedStyle(c).display === "contents" ? [...c.children] : [c]))
        .filter((c) => getComputedStyle(c).position !== "absolute")
        .filter(
          (c) => c.getBoundingClientRect().width > 40 && c.getBoundingClientRect().height > 10,
        )
        .map(
          (c) => c.getBoundingClientRect().left - Number.parseFloat(getComputedStyle(c).marginLeft),
        )
        .sort((a, b) => a - b);
      return soller.find((x) => x - (soller[0] ?? x) > 40);
    };

    const olculen = [...document.querySelectorAll<HTMLElement>("main *, body > footer *")].flatMap(
      (kap) => {
        const x = ikinci(kap);
        const cizgi = cizgisi(kap.matches(".uc-es") ? 4 : kap.matches(".ozellikler") ? 6 : 5);
        return x === undefined
          ? []
          : [{ ad: `${kap.tagName}.${kap.className} ${kap.id}`, x, cizgi }];
      },
    );
    const sapan = olculen
      .filter(({ x, cizgi }) => Math.abs(x - cizgi) > 1)
      .map(({ ad, x, cizgi }) => `${ad}: ${Math.round(x)} (çizgi ${Math.round(cizgi)})`);
    return { sapan, sayi: olculen.length };
  }, ARALIK);

for (const width of [1366, 1536, 1920]) {
  test(`${width}: bütün sayfalarda ve alt bilgide ikinci sütun aynı x'te`, async ({ page }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width, height: 900 });
    const yollar =
      test.info().project.name === "acik"
        ? [...ORTAK, ...ACIK, ...YABANCI_URUN]
        : [...ORTAK, ...YABANCI_SAYFALAR];
    for (const yol of yollar) {
      await page.goto(yol);
      await page.evaluate(() => document.fonts.ready);
      const { sapan, sayi } = await olc(page);
      expect(sapan, yol).toEqual([]);
      // Alt bilgi ve en az bir içerik kabı ölçülmüş olmalı; ana sayfada yalnız alt bilgi ölçülür.
      const anaSayfa = /^\/(tr|en|de)\/(cizelge\/)?$/.test(yol);
      expect(sayi, yol).toBeGreaterThanOrEqual(anaSayfa ? 1 : 2);
    }
  });
}
