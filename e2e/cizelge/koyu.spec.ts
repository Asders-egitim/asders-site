// Önizlemenin renkleri uygulamanın açık ve koyu temasıdır: hesaplanan değerler ölçülen tabloyla karşılaştırılır
// (ADR 0009). Tablo gercek.json'dadır; uygulama değişince önce o yenilenir.
import { readFileSync } from "node:fs";
import { expect, type Page, test } from "@playwright/test";
import { ac, goz, SALI, sahne } from "../sahne-yollari";

const URUN = "/tr/cizelge/";
const koyuDugmesi = (page: Page) =>
  page.locator("body > header").getByRole("button", { name: "Koyu renk" });

const { renkler } = JSON.parse(readFileSync("e2e/cizelge/gercek.json", "utf8")) as {
  renkler: Record<string, [acik: string, koyu: string]>;
};
/** [belirteç, açık, koyu] */
const TABLO = Object.entries(renkler).map(
  ([ad, [acik, koyuRenk]]) => [ad, acik, koyuRenk] as const,
);

const rgb = (onalti: string): string => {
  const n = Number.parseInt(onalti.slice(1), 16);
  return `rgb(${n >> 16}, ${(n >> 8) & 255}, ${n & 255})`;
};

/** Belirteçlerin tarayıcıda çözülmüş değerleri. */
const cozulen = (page: Page) =>
  sahne(page)
    .locator(".cz")
    .evaluate(
      (cz, adlar) => {
        const olcek = document.createElement("i");
        cz.appendChild(olcek);
        const sonuc = adlar.map((ad) => {
          olcek.style.setProperty("color", `var(--cz-${ad})`);
          return `${ad} ${getComputedStyle(olcek).color}`;
        });
        olcek.remove();
        return sonuc;
      },
      TABLO.map(([ad]) => ad),
    );

const zemin = (page: Page, secici: string) =>
  sahne(page)
    .locator(secici)
    .first()
    .evaluate((e) => getComputedStyle(e).backgroundColor);

test.use({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });

test("belirteçler iki temada ölçülen tabloya eşit", async ({ page }) => {
  await ac(page, URUN);
  expect(await cozulen(page)).toEqual(TABLO.map(([ad, acik]) => `${ad} ${rgb(acik)}`));
  await koyuDugmesi(page).click();
  expect(await cozulen(page)).toEqual(TABLO.map(([ad, , k]) => `${ad} ${rgb(k)}`));
});

test("tema düğmesi üç cihazı da sayfa yenilenmeden koyuya döndürür; ders renkleri aynı kalır", async ({
  page,
}) => {
  await ac(page, URUN);
  const kart = () => zemin(page, 'td[data-saat="0"] .cz-kart');
  const acikKart = await kart();
  expect(await zemin(page, ".cz-satir-basi")).toBe(rgb("#ffffff"));
  await koyuDugmesi(page).click();
  // Üstünde durulan satır vurgu rengindedir.
  await page.mouse.move(1, 1);
  expect(await zemin(page, ".cz-satir-basi")).toBe(rgb("#16191e"));
  expect(await zemin(page, ".cz-serit")).toBe(rgb("#070a0e"));
  expect(await kart()).toBe(acikKart);
  for (const cihaz of ["tablet", "telefon"]) {
    expect(await zemin(page, `.kucuk--${cihaz} .ayna`)).toBe(rgb("#16191e"));
    expect(await zemin(page, `.kucuk--${cihaz} [data-ayna-goz]`)).toBe(acikKart);
    // Kasa koyu zeminde kaybolmaz: ince açık kenar.
    await expect(page.locator(`.kucuk--${cihaz} .kucuk-kasa`)).toHaveCSS(
      "border-top-color",
      rgb("#6a778f"),
    );
  }
  await goz(page, "A", SALI, 0).click();
  expect(await zemin(page, ".cz-cubuk")).toBe(rgb("#123521"));
});

test("sistem koyu tercih etse de sahne açık başlar", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await ac(page, URUN);
  expect(await zemin(page, ".cz-satir-basi")).toBe(rgb("#ffffff"));
});
