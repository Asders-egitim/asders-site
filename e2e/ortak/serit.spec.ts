// Ürün şeridi (ADR 0016): iki kart, iki adlı düğme ve kartın kenarında ok; ziyaretçi kaydırır. Sahnede yapılan hiçbir iş (ders sürüklemek,
// ızgaranın üstünden parmak, düğmelerde yan oklar) şeridi oynatmaz. Kenarda kesik harf görünmez.
import { expect, type Page, test } from "@playwright/test";
import { ac, axe, goz, koyuSec, orta, SALI, sahne } from "../sahne-yollari";

const yol = (page: Page) => page.locator("#urunler-yol");
const kayma = (page: Page) => yol(page).evaluate((e) => e.scrollLeft);
const dugme = (page: Page, ad: string) =>
  page.locator("#urunler").getByRole("button", { name: ad, exact: true });

test.use({ reducedMotion: "reduce" });

for (const [width, height] of [
  [1366, 768],
  [820, 1180],
  [390, 844],
] as const) {
  test(`${width}: düğme öbür karta götürür ve döndürür; şeridin kendi okları da`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    await expect(dugme(page, "ASDers Çizelge")).toHaveAttribute("aria-current", "true");
    await dugme(page, "Sıradaki ürünler").click();
    await expect(dugme(page, "Sıradaki ürünler")).toHaveAttribute("aria-current", "true");
    for (const ad of ["Akıllı tahta uygulaması", "Soru üretim atölyesi"]) {
      const baslik = page.getByRole("heading", { name: ad });
      const k = await baslik.boundingBox();
      expect(k?.x ?? -1).toBeGreaterThanOrEqual(0);
      expect((k?.x ?? 0) + (k?.width ?? width)).toBeLessThanOrEqual(width);
    }
    await yol(page).focus();
    await page.keyboard.press("ArrowLeft");
    await expect.poll(() => kayma(page)).toBe(0);
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => kayma(page)).toBeGreaterThan(200);
    await dugme(page, "ASDers Çizelge").click();
    await expect.poll(() => kayma(page)).toBe(0);
  });
}

/** Görünen payın en azı (px): bilgisayarda 96, telefonda 28; 1280 ve tablette dar. */
const PAY = { 1920: 96, 1366: 96, 1280: 64, 1024: 64, 820: 56, 390: 28, 320: 8 } as const;

for (const [width, pay] of Object.entries(PAY).map(([w, p]) => [Number(w), p] as const)) {
  test(`${width}: sıradaki kartın kenarı görünür, yazısı görünmez`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await ac(page);
    const { kenar, yazi } = await yol(page).evaluate((y) => {
      const sag = y.getBoundingClientRect().right;
      const son = y.lastElementChild as HTMLElement;
      return {
        kenar: sag - son.getBoundingClientRect().left,
        yazi:
          Math.min(
            ...[...son.querySelectorAll("h3, p, svg, i")].map(
              (e) => e.getBoundingClientRect().left,
            ),
          ) - sag,
      };
    });
    expect(kenar).toBeGreaterThanOrEqual(pay - 1);
    expect(yazi).toBeGreaterThanOrEqual(0);
  });
}

/** Oklar basılan ya da okunan hiçbir şeyin üstüne binmez. */
const okunOrttugu = (page: Page) =>
  page.evaluate(() => {
    const ok = [...document.querySelectorAll("[data-serit-ok]")].find((o) => o.checkVisibility());
    if (!ok) return ["ok yok"];
    const o = ok.getBoundingClientRect();
    return [
      ...document.querySelectorAll(
        ".sahne :is(td, th, button, a), .on-kasa, .sahne-alt > *, .sahne-eylem > *, .urun-karti h2 > span, .sirada :is(h3, p, svg)",
      ),
    ]
      .filter((e) => e.checkVisibility())
      .filter((e) => {
        const alan = document.createRange();
        alan.selectNodeContents(e);
        const k = (e.matches("h3, p, h2 > span") ? alan : e).getBoundingClientRect();
        return (
          Math.min(k.right, o.right) > Math.max(k.left, o.left) &&
          Math.min(k.bottom, o.bottom) > Math.max(k.top, o.top)
        );
      })
      .map((e) => `${e.tagName} ${e.textContent?.trim().slice(0, 30)}`);
  });

for (const [width, height] of [
  [1920, 1080],
  [1366, 768],
  [1280, 720],
  [1024, 768],
  [820, 1180],
  [704, 900],
  [390, 664],
  [320, 640],
] as const) {
  for (const dil of ["tr", "en", "de"]) {
    test(`${dil} ${width}: ok 48 px, öbür karta götürür ve döndürür, hiçbir şeyi örtmez; odak kaybolmaz`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await ac(page, `/${dil}/`);
      const [sonraki, onceki] = [
        page.locator('[data-serit-ok="1"]'),
        page.locator('[data-serit-ok="0"]'),
      ];
      const ikinci = (await page.locator('[data-serit-git="1"]').textContent())?.trim();
      await expect(sonraki).toHaveAccessibleName(new RegExp(`: ${ikinci}$`));
      await expect(onceki).toBeHidden();
      const k = await sonraki.boundingBox();
      expect([k?.width, k?.height]).toEqual([48, 48]);
      expect(await okunOrttugu(page)).toEqual([]);
      await sonraki.focus();
      await page.keyboard.press("Enter");
      await expect(onceki).toBeFocused();
      await expect(onceki).toHaveAccessibleName(/: ASDers Çizelge$/);
      await expect(sonraki).toBeHidden();
      expect(await okunOrttugu(page)).toEqual([]);
      await onceki.click();
      await expect.poll(() => kayma(page)).toBe(0);
      await expect(sonraki).toBeVisible();
    });
  }
}

for (const [width, height] of [
  [1440, 900],
  [1366, 768],
] as const) {
  test(`${width}×${height}: sıradaki iki alan çizimiyle birlikte kesilmeden ilk ekranda`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    await dugme(page, "Sıradaki ürünler").click();
    const alan = page.locator(".sirada__alan");
    await expect(alan).toHaveCount(2);
    for (const a of await alan.all()) {
      await expect(a).toBeInViewport({ ratio: 1 });
      const [dis, ic] = [await a.boundingBox(), await a.locator("svg").boundingBox()];
      expect((ic?.y ?? 0) + (ic?.height ?? 0)).toBeLessThanOrEqual(
        (dis?.y ?? 0) + (dis?.height ?? 0),
      );
      expect(ic?.height ?? 0).toBeGreaterThanOrEqual(200);
      await expect(a.locator("svg")).toHaveAttribute("aria-hidden", "true");
    }
  });
}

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
  await ac(page);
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
    await ac(page);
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
    await kaydir((await orta(page.locator("#urunler-1 h2"))).y);
    await expect.poll(() => kayma(page)).toBeGreaterThan(100);
  });
});

test.describe("betik kapalı", () => {
  test.use({ javaScriptEnabled: false });

  test("düğmeler gizli, ürünün adı kartta yazar, ikinci kart sayfadadır", async ({ page }) => {
    await page.goto("/tr/");
    await expect(page.locator(".as-serit__secici")).toBeHidden();
    for (const ok of await page.locator("[data-serit-ok]").all()) await expect(ok).toBeHidden();
    const ad = await page.locator("#urunler-1 h2 > .urun-adi").boundingBox();
    expect(ad?.width ?? 0).toBeGreaterThan(80);
    await expect(page.getByRole("heading", { name: "Soru üretim atölyesi" })).toBeVisible();
  });
});

for (const tema of ["açık", "koyu"]) {
  for (const width of [1366, 390]) {
    test(`axe ${width}, ${tema}: ikinci kart önde`, async ({ page }) => {
      if (tema === "koyu") await koyuSec(page);
      await page.setViewportSize({ width, height: 844 });
      await ac(page);
      await dugme(page, "Sıradaki ürünler").click();
      await axe(page, "Sıradaki ürünler");
    });
  }
}
