// Önizlemenin renkleri uygulamanın açık ve koyu temasıdır: hesaplanan değerler ölçülen tabloyla karşılaştırılır
// (ADR 0009). Tablo gercek.json'dadır; uygulama değişince önce o yenilenir.
import { readFileSync } from "node:fs";
import { expect, type Page, test } from "@playwright/test";
import { dizilmis, goz, koyu, parca, SALI, sahne } from "./onizleme";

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
  await dizilmis(page);
  expect(await cozulen(page)).toEqual(TABLO.map(([ad, acik]) => `${ad} ${rgb(acik)}`));
  await koyu(page);
  await parca(page, "dugme").click();
  expect(await cozulen(page)).toEqual(TABLO.map(([ad, , k]) => `${ad} ${rgb(k)}`));
});

test("koyu temada çubuk, ızgara ve satır başı koyu; ders renkleri kendi renginde, PDF kâğıt tonunda", async ({
  page,
}) => {
  await dizilmis(page);
  const kart = () => zemin(page, 'td[data-saat="0"] .cz-kart');
  const acikKart = await kart();
  await koyu(page);
  await parca(page, "dugme").click();
  await goz(page, "A", SALI, 0).click();
  expect(await zemin(page, ".cz-cubuk")).toBe(rgb("#123521"));
  await page.keyboard.press("Escape");
  // Üstünde durulan satır vurgu rengindedir.
  await page.mouse.move(1, 1);
  expect(await zemin(page, ".cz-satir-basi")).toBe(rgb("#16191e"));
  expect(await zemin(page, ".cz-serit")).toBe(rgb("#070a0e"));
  expect(await kart()).toBe(acikKart);
  // Saf beyaz koyu sayfada göz alır: paketin kâğıt çerçevesinin tonu; yazı siyah kalır.
  expect(await zemin(page, ".sahne-telefon .as-aygit__ic")).toBe(rgb("#e7eaf0"));
  await expect(page.locator(".telefon-ad")).toHaveCSS("color", "rgb(0, 0, 0)");
});

test("üst bilgideki tema düğmesi önizlemeyi sayfa yenilenmeden uygulamanın koyu temasına döndürür", async ({
  page,
}) => {
  await dizilmis(page);
  const dugme = page.locator("body > header").getByRole("button", { name: "Koyu renk" });
  expect(await zemin(page, ".cz-satir-basi")).toBe(rgb("#ffffff"));
  await dugme.click();
  expect(await zemin(page, ".cz-satir-basi")).toBe(rgb("#16191e"));
  expect(await zemin(page, ".cz-serit")).toBe(rgb("#070a0e"));
  await expect(parca(page, "bastan")).toBeVisible();
});

test("sistem koyu tercih etse de önizleme açık başlar", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await dizilmis(page);
  expect(await zemin(page, ".cz-satir-basi")).toBe(rgb("#ffffff"));
  await goz(page, "A", SALI, 0).click();
  await expect(goz(page, "A", SALI, 0)).toHaveAttribute("data-isaret", "kaynak");
});
