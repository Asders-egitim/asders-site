// Açılış günü provası (ürün açık, sürüm bilgisi dolu; tests/prova/surum.json): indirme düğmeleri ve bağlantıları,
// "ile gelecek" sözlerinin kalkması, erişilebilirlik ve yana kayma.
import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { urunSayfalari } from "../diller";

const prova = JSON.parse(readFileSync("tests/prova/surum.json", "utf8")) as {
  surum: string;
  tarih: string;
  dosyalar: { ad: string }[];
};
const SAYFALAR = [
  "/tr/",
  "/tr/cizelge/",
  "/tr/cizelge/indir/",
  "/tr/cizelge/ozellikler/",
  "/tr/cizelge/yardim/",
  "/tr/cizelge/yenilikler/",
  "/tr/cizelge/lisans/",
  "/tr/rehber/",
  "/tr/gizlilik/",
  "/tr/kvkk/",
  ...urunSayfalari("en"),
  ...urunSayfalari("de"),
];

/** "4 Ocak 2027" biçiminde; beklenti deneme verisinden türer. */
const provaGunu = new Intl.DateTimeFormat("tr-TR", { dateStyle: "long", timeZone: "UTC" }).format(
  new Date(prova.tarih),
);

test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (yol) => yol.abort());
});

test("İndir: her dosyanın bağlantısı sabit sürüme gider ve sürüm satırı görünür", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/tr/cizelge/indir/");
  const baglar = page.locator('main a[href*="/releases/download/"]');
  await expect(baglar).toHaveCount(prova.dosyalar.length);
  for (const d of prova.dosyalar) {
    await expect(page.locator(`main a[href$="/v${prova.surum}/${d.ad}"]`)).toHaveCount(1);
  }
  await expect(page.locator("main")).toContainText(`Sürüm ${prova.surum}, ${provaGunu}, 17 MB`);
});

for (const yol of SAYFALAR) {
  test(`${yol}: "ile gelecek" kalmaz, axe ihlali yok, yana kaymaz`, async ({ page }) => {
    for (const genislik of [1366, 390]) {
      await page.setViewportSize({ width: genislik, height: 844 });
      await page.goto(yol);
      await expect(page.locator("main")).not.toContainText(
        /ile gelecek|henüz yayımlanmadı|from version 7|not (released|available) yet|ab Version 7|erscheint mit Version 7|noch nicht (veröffentlicht|verfügbar)/,
      );
      const sonuc = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(sonuc.violations.map((v) => v.id)).toEqual([]);
      const tasma = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(tasma, String(genislik)).toBeLessThanOrEqual(0);
    }
  });
}
