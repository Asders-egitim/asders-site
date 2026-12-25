// Ürün şeridi (ADR 0019): üç tam slayt, üç adlı düğme ve iki ok; ziyaretçi kaydırır. Sahnede yapılan hiçbir iş (ders
// sürüklemek, ızgaranın üstünden parmak, düğmelerde yan oklar) şeridi oynatmaz. Öbür slayt kenardan görünmez.
import { expect, type Page, test } from "@playwright/test";
import { ac, axe, goz, koyuSec, orta, SALI, sahne, sahneyiAc } from "../sahne-yollari";

const yol = (page: Page) => page.locator("#urunler-yol");
const kayma = (page: Page) => yol(page).evaluate((e) => e.scrollLeft);
const dugme = (page: Page, ad: string) =>
  page.locator("#urunler").getByRole("button", { name: ad, exact: true });

test.use({ reducedMotion: "reduce" });

const TAHTA = "Akıllı tahta";
const SORU = "Soru atölyesi";

for (const [width, height] of [
  [1366, 768],
  [820, 1180],
  [390, 844],
  [320, 640],
] as const) {
  test(`${width}: düğme ürüne götürür ve döndürür; şeridin kendi okları da; öbür slayt görünmez`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    await expect(dugme(page, "Çizelge")).toHaveAttribute("aria-current", "true");
    /** Slaytların görünen eni (px): yalnız biri görünür. */
    const gorunen = () =>
      yol(page).evaluate((y) => {
        const { left, right } = y.getBoundingClientRect();
        return [...y.children].map((s) => {
          const k = s.getBoundingClientRect();
          return Math.round(Math.max(0, Math.min(k.right, right) - Math.max(k.left, left)));
        });
      });
    const en = await yol(page).evaluate((y) => Math.round(y.getBoundingClientRect().width));
    await expect.poll(gorunen).toEqual([en, 0, 0]);
    await dugme(page, SORU).click();
    await expect(dugme(page, SORU)).toHaveAttribute("aria-current", "true");
    await expect.poll(gorunen).toEqual([0, 0, en]);
    await dugme(page, TAHTA).click();
    await expect.poll(gorunen).toEqual([0, en, 0]);
    const k = await page.getByRole("heading", { name: "Akıllı tahta uygulaması" }).boundingBox();
    expect(k?.x ?? -1).toBeGreaterThanOrEqual(0);
    expect((k?.x ?? 0) + (k?.width ?? width)).toBeLessThanOrEqual(width);
    await yol(page).focus();
    await page.keyboard.press("ArrowLeft");
    await expect.poll(() => kayma(page)).toBe(0);
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => kayma(page)).toBeGreaterThan(200);
    await dugme(page, "Çizelge").click();
    await expect.poll(() => kayma(page)).toBe(0);
  });
}

for (const [width, height] of [
  [1920, 1080],
  [1366, 768],
  [1280, 720],
  [1024, 768],
] as const) {
  for (const dil of ["tr", "en", "de"]) {
    test(`${dil} ${width}: oklar 48 px, yanındaki ürüne götürür, uçta kapanır; adlara binmez, odak kaybolmaz`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await ac(page, `/${dil}/`);
      const [onceki, sonraki] = [
        page.locator('[data-serit-ok="-1"]'),
        page.locator('[data-serit-ok="1"]'),
      ];
      await expect(onceki).toHaveAttribute("aria-disabled", "true");
      const k = await sonraki.boundingBox();
      expect([k?.width, k?.height]).toEqual([48, 48]);
      const adlar = await page.locator(".as-serit__secici").boundingBox();
      const o = await onceki.boundingBox();
      expect(o?.x ?? 0).toBeGreaterThan((adlar?.x ?? 0) + (adlar?.width ?? 0));
      await sonraki.focus();
      for (const n of [1, 2]) {
        await page.keyboard.press("Enter");
        await expect(page.locator(`[data-serit-git="${n}"]`)).toHaveAttribute(
          "aria-current",
          "true",
        );
      }
      await expect(sonraki).toBeFocused();
      await expect(sonraki).toHaveAttribute("aria-disabled", "true");
      for (let n = 0; n < 2; n++) await onceki.click();
      await expect.poll(() => kayma(page)).toBe(0);
    });
  }
}

test("hazırlanan ürünün çizimi kesilmez ve ekran okuyucuya kapalıdır", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await ac(page);
  for (const ad of [TAHTA, SORU]) await expect(dugme(page, ad)).toBeVisible();
  const alan = page.locator(".hazirlanan");
  await expect(alan).toHaveCount(2);
  for (const a of await alan.all()) {
    const [dis, ic] = [await a.boundingBox(), await a.locator("svg").boundingBox()];
    expect((ic?.y ?? 0) + (ic?.height ?? 0)).toBeLessThanOrEqual(
      (dis?.y ?? 0) + (dis?.height ?? 0),
    );
    expect(ic?.height ?? 0).toBeGreaterThanOrEqual(200);
    await expect(a.locator("svg")).toHaveAttribute("aria-hidden", "true");
  }
});

test("ilk karttaki her düğmede ve ızgarada yan oklar şeridi oynatmaz", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await ac(page);
  const ogeler = page.locator("#urunler-1").locator('button:visible, a:visible, td[tabindex="0"]');
  const adet = await ogeler.count();
  expect(adet).toBeGreaterThanOrEqual(8);
  for (let i = 0; i < adet; i++) {
    await ogeler.nth(i).focus();
    for (const tus of ["ArrowRight", "ArrowRight", "ArrowLeft"]) {
      await page.keyboard.press(tus);
      expect(await kayma(page), `${i}. öge, ${tus}`).toBe(0);
    }
  }
});

test("dersi kenara sürüklemek şeridi oynatmaz", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await sahneyiAc(page);
  const a = await orta(goz(page, "A", SALI, 0));
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  for (const x of [600, 1000, 1290, 1364]) {
    await page.mouse.move(x, a.y, { steps: 6 });
    expect(await kayma(page)).toBe(0);
  }
  await page.mouse.up();
  await expect(sahne(page)).not.toHaveAttribute("data-tutuyor");
});

test.describe("dokunma", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("ızgaranın üstünden yana kaydırmak şeridi oynatmaz, boş yerinden kaydırmak oynatır", async ({
    page,
  }) => {
    await sahneyiAc(page);
    const oturum = await page.context().newCDPSession(page);
    /** Parmağı sağdan sola gezdirir. */
    const kaydir = async (y: number) => {
      const dokun = (type: "touchStart" | "touchMove" | "touchEnd", x?: number) =>
        oturum.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: x === undefined ? [] : [{ x, y }],
        });
      await dokun("touchStart", 320);
      for (let x = 310; x >= 60; x -= 10) await dokun("touchMove", x);
      await dokun("touchEnd");
    };
    await kaydir((await orta(goz(page, "A", SALI, 5))).y);
    expect(await kayma(page)).toBe(0);
    await page.locator("#urunler-1 h2").scrollIntoViewIfNeeded();
    await kaydir((await orta(page.locator("#urunler-1 h2"))).y);
    await expect.poll(() => kayma(page)).toBeGreaterThan(100);
  });
});

test.describe("betik kapalı", () => {
  test.use({ javaScriptEnabled: false });

  test("düğmeler gizli, ürünün adı slaytta yazar, öbür ürünler sayfadadır", async ({ page }) => {
    await page.goto("/tr/");
    await expect(page.locator(".as-serit__secici")).toBeHidden();
    for (const ok of await page.locator("[data-serit-ok]").all()) await expect(ok).toBeHidden();
    await expect(page.locator("#urunler-1 h2")).toContainText("Çizelge");
    await expect(page.getByRole("heading", { name: "Soru üretim atölyesi" })).toBeVisible();
  });
});

for (const tema of ["açık", "koyu"]) {
  for (const width of [1366, 390]) {
    test(`axe ${width}, ${tema}: ikinci ürün önde`, async ({ page }) => {
      if (tema === "koyu") await koyuSec(page);
      await page.setViewportSize({ width, height: 844 });
      await ac(page);
      await dugme(page, TAHTA).click();
      await axe(page, TAHTA);
    });
  }
}
