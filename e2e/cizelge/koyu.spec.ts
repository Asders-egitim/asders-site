// Önizlemenin renkleri uygulamanın açık ve koyu temasıdır: hesaplanan değerler ölçülen tabloyla karşılaştırılır
// (ADR 0009). Uygulama değişince önce tablo yenilenir, sonra src/demo/cz-belirtec.css.
import { expect, type Page, test } from "@playwright/test";
import { dizilmis, goz, koyu, parca, SALI, sahne } from "./onizleme";

/** [belirteç, açık, koyu] */
const TABLO = [
  ["bg", "#cfd8e4", "#010204"],
  ["chrome", "#f3f6fb", "#0c1015"],
  ["chrome-2", "#ecf0f6", "#070a0e"],
  ["chrome-lit", "#fcfdff", "#151a20"],
  ["paper", "#ffffff", "#16191e"],
  ["paper-sunk", "#f1f5fa", "#0b0e12"],
  ["raised", "#ffffff", "#1d2127"],
  ["band", "#f8fafd", "#1a1e23"],
  ["hairline", "#e0e4eb", "#242930"],
  ["line", "#c6cdd7", "#39404a"],
  ["line-dark", "#8a93a0", "#78818f"],
  ["border-strong", "#6d7784", "#717a88"],
  ["day-edge", "#5b6572", "#a3adbb"],
  ["text", "#131a25", "#e8edf5"],
  ["muted", "#464d58", "#b6bec9"],
  ["accent", "#373bdb", "#8eb2ff"],
  ["accent-bg", "#e1ecff", "#1b2857"],
  ["on-accent", "#ffffff", "#070d25"],
  ["ok", "#177431", "#74e79f"],
  ["ok-bg", "#d5f0dc", "#123521"],
  ["ok-ink", "#0e5422", "#74e79f"],
  ["warn", "#8a6100", "#f3cf6d"],
  ["warn-bg", "#fdf0cf", "#3b2d07"],
  ["warn-ink", "#654600", "#f3cf6d"],
  ["bad", "#b0201c", "#ff9089"],
  ["bad-bg", "#fbdcda", "#401614"],
  ["bad-ink", "#8d1814", "#ff9089"],
  ["drop-ok", "#a8e6bd", "#1d5c39"],
  ["drop-warn", "#fbe09a", "#634c0c"],
  ["drop-bad", "#f7bcb7", "#6b2622"],
  ["can-ok", "#d0f2db", "#224233"],
  ["can-warn", "#fdeec9", "#443a23"],
  ["can-no", "#fde4e2", "#3f2728"],
  ["on-color", "#1b1f24", "#1b1f24"],
] as const;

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
  expect(await zemin(page, ".cz-cubuk-ic")).toBe(rgb("#123521"));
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
  expect(await zemin(page, ".cz-havuz")).toBe(rgb("#070a0e"));
  await expect(parca(page, "bastan")).toBeVisible();
});

test("sistem koyu tercih etse de önizleme açık başlar", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await dizilmis(page);
  expect(await zemin(page, ".cz-satir-basi")).toBe(rgb("#ffffff"));
  await goz(page, "A", SALI, 0).click();
  await expect(goz(page, "A", SALI, 0)).toHaveAttribute("data-isaret", "kaynak");
});
